// Authentication Module
class AuthManager {
    constructor() {
        this.currentUser = null;
        this.users = this.loadUsersFromStorage();
        this.ADMIN_EMAIL = 'admin@campus.com';
        this.ADMIN_PASSWORD = 'admin123';
        
        this.ensureAdminAccount();
        this.setupAuthEventListeners();
    }

    setupAuthEventListeners() {
        document.getElementById('showSignup').addEventListener('click', (e) => {
            e.preventDefault();
            this.showSignupForm();
        });

        document.getElementById('showLogin').addEventListener('click', (e) => {
            e.preventDefault();
            this.showLoginForm();
        });

        document.getElementById('loginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        document.getElementById('signupForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSignup();
        });

        document.getElementById('logoutBtn').addEventListener('click', () => {
            this.handleLogout();
        });
    }

    showSignupForm() {
        document.getElementById('login-form').classList.remove('active');
        document.getElementById('signup-form').classList.add('active');
    }

    showLoginForm() {
        document.getElementById('signup-form').classList.remove('active');
        document.getElementById('login-form').classList.add('active');
    }

    async handleLogin() {
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;
        const userType = document.getElementById('loginUserType').value;

        if (!email || !password) {
            this.showNotification('Please fill all fields', 'error');
            return;
        }

        try {
            // Call PHP API for authentication
            const response = await fetch(`${window.API_BASE}/auth.php?action=login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            
            const data = await response.json();
            
            if (!response.ok) {
                throw new Error(data.message || 'Login failed');
            }
            
            // Store the token
            localStorage.setItem('authToken', data.token);
            
            // Set current user
            this.currentUser = {
                ...data.user,
                userType: data.user.user_type // Convert user_type to userType
            };
            
            // Show appropriate dashboard
            this.showDashboard();
            
            this.showNotification(`Welcome, ${data.user.name}!`, 'success');
            document.getElementById('loginForm').reset();
            await this.logUserActivity(email, `User logged in as ${userType}`, 'login');
            
        } catch (error) {
            this.showNotification(error.message || 'Invalid email or password', 'error');
        }
    }

    async handleSignup() {
        const name = document.getElementById('signupName').value.trim();
        const email = document.getElementById('signupEmail').value.trim();
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('signupConfirmPassword').value;

        if (!name || !email || !password || !confirmPassword) {
            this.showNotification('Please fill all fields', 'error');
            return;
        }

        if (password !== confirmPassword) {
            this.showNotification('Passwords do not match', 'error');
            return;
        }

        if (password.length < 6) {
            this.showNotification('Password must be at least 6 characters', 'error');
            return;
        }

        try {
            // Call PHP API for signup
            const response = await fetch(`${window.API_BASE}/auth.php?action=signup`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password, user_type: 'user' })
            });
            
            const data = await response.json();
            
            if (!response.ok) {
                throw new Error(data.message || 'Signup failed');
            }
            
            // Store the token
            localStorage.setItem('authToken', data.token);
            
            // Set current user
            this.currentUser = {
                ...data.user,
                userType: data.user.user_type // Convert user_type to userType
            };
            
            this.showDashboard();
            this.showNotification(`Welcome, ${name}! Your account has been created successfully.`, 'success');
            
            if (window.voiceManager && window.voiceManager.voiceAssistanceEnabled) {
                setTimeout(() => {
                    window.voiceManager.speakResponse(`Welcome to IIT Madras Campus Navigator, ${name}! You can now use voice commands to explore the campus.`);
                }, 1000);
            }
            
            document.getElementById('signupForm').reset();
            
            // Log activity to backend
            await this.logUserActivity(email, 'New user signup completed successfully', 'signup');
            
        } catch (error) {
            this.showNotification(error.message || 'Signup failed', 'error');
        }
    }

    handleLogout() {
        const userName = this.currentUser.name;
        this.currentUser = null;
        localStorage.removeItem('authToken');
        this.showAuthContainer();
        this.showNotification(`Goodbye, ${userName}!`, 'info');
    }

    showAuthContainer() {
        document.getElementById('auth-container').classList.remove('hidden');
        document.getElementById('dashboard-container').classList.add('hidden');
        this.showLoginForm();
    }

    showDashboard() {
        document.getElementById('auth-container').classList.add('hidden');
        document.getElementById('dashboard-container').classList.remove('hidden');
        
        document.getElementById('userName').textContent = this.currentUser.name;
        document.getElementById('userType').textContent = this.currentUser.userType.toUpperCase();
        
        // Show/hide admin sections based on user type
        if (this.currentUser.userType === 'admin') {
            if (window.adminManager) {
                window.adminManager.showAdminSections();
                window.adminManager.initializeAdminDashboard();
            }
        } else {
            if (window.adminManager) {
                window.adminManager.hideAdminSections();
            }
        }
        
        // Initialize other modules
        if (window.mapManager) {
            window.mapManager.renderCampusMap();
            window.mapManager.populateLocationDropdowns();
            window.mapManager.renderBuildingList();
        }
    }

    ensureAdminAccount() {
        // Admin is seeded in backend; keep local no-op for compatibility
    }

    isGmailAddress(email) {
        return /^[a-z0-9._%+-]+@gmail\.com$/i.test(email.trim());
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        
        const icon = type === 'success' ? 'check-circle' : 
                    type === 'error' ? 'exclamation-circle' : 'info-circle';
        
        notification.innerHTML = `
            <i class="fas fa-${icon}"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 4000);
    }

    getCurrentUser() {
        return this.currentUser;
    }

    isLoggedIn() {
        return this.currentUser !== null;
    }

    // LocalStorage methods for user persistence (legacy fallback)
    saveUsersToStorage() {
        try {
            localStorage.setItem('campusNavigatorUsers', JSON.stringify(this.users));
        } catch (error) {
            console.error('Error saving users to localStorage:', error);
        }
    }

    loadUsersFromStorage() {
        try {
            const storedUsers = localStorage.getItem('campusNavigatorUsers');
            return storedUsers ? JSON.parse(storedUsers) : [];
        } catch (error) {
            console.error('Error loading users from localStorage:', error);
            return [];
        }
    }

    getAllUsers() {
        return this.users;
    }

    // Log user activity to backend
    async logUserActivity(username, activity) {
        try {
            await fetch(`${window.API_BASE}/log_activity`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, activity })
            });
        } catch (e) {
            console.log('Activity logging failed (backend may not be running)');
        }
    }
}
