// Admin Management Module
class AdminManager {
    constructor() {
        this.events = [];
        this.searchHistory = [];
        this.users = [];
        this.currentEditingEvent = null;
        
        this.setupAdminEventListeners();
        // Try to fetch from backend if token exists
        this.fetchInitialData();
    }

    getToken() {
        return localStorage.getItem('authToken');
    }

    async apiFetch(path, opts = {}) {
        const headers = Object.assign({ 'Content-Type': 'application/json' }, opts.headers || {});
        const token = this.getToken();
        if (token) headers['Authorization'] = `Bearer ${token}`;
        const res = await fetch(`${window.API_BASE}${path}`, { ...opts, headers });
        if (!res.ok) {
            const data = await res.json().catch(() => ({ message: 'Request failed' }));
            throw new Error(data.message || 'Request failed');
        }
        return res.json();
    }

    setupAdminEventListeners() {
        // Event management
        document.getElementById('addEventBtn').addEventListener('click', () => {
            this.showEventModal();
        });

        document.getElementById('closeEventModal').addEventListener('click', () => {
            this.hideEventModal();
        });

        document.getElementById('cancelEvent').addEventListener('click', () => {
            this.hideEventModal();
        });

        document.getElementById('saveEvent').addEventListener('click', () => {
            this.saveEvent();
        });

        // Report generation
        document.getElementById('generateUserReport').addEventListener('click', () => {
            this.generateUserReport();
        });

        document.getElementById('generateSearchReport').addEventListener('click', () => {
            this.generateSearchReport();
        });

        document.getElementById('generateEventReport').addEventListener('click', () => {
            this.generateEventReport();
        });

        // Search functionality
        document.getElementById('eventSearch').addEventListener('input', (e) => {
            this.searchEvents(e.target.value);
        });

        document.getElementById('userSearch').addEventListener('input', (e) => {
            this.searchUsers(e.target.value);
        });

        // Close modal when clicking outside
        document.getElementById('eventModal').addEventListener('click', (e) => {
            if (e.target.id === 'eventModal') {
                this.hideEventModal();
            }
        });
    }

    // Show admin sections only for admin users
    showAdminSections() {
        const adminSections = document.getElementById('admin-sections');
        if (adminSections) {
            adminSections.style.display = 'block';
        }
    }

    hideAdminSections() {
        const adminSections = document.getElementById('admin-sections');
        if (adminSections) {
            adminSections.style.display = 'none';
        }
    }

    // Event Management
    showEventModal(event = null) {
        const modal = document.getElementById('eventModal');
        const title = document.getElementById('eventModalTitle');
        
        if (event) {
            this.currentEditingEvent = event;
            title.textContent = 'Edit Event';
            this.populateEventForm(event);
        } else {
            this.currentEditingEvent = null;
            title.textContent = 'Add New Event';
            this.clearEventForm();
        }
        
        this.populateVenueDropdown();
        modal.classList.add('show');
    }

    hideEventModal() {
        const modal = document.getElementById('eventModal');
        modal.classList.remove('show');
        this.currentEditingEvent = null;
    }

    populateEventForm(event) {
        document.getElementById('eventName').value = event.name;
        document.getElementById('eventDescription').value = event.description;
        document.getElementById('eventVenue').value = event.venue;
        document.getElementById('eventDate').value = event.date;
        document.getElementById('eventTime').value = event.time;
        document.getElementById('eventDuration').value = event.duration;
        document.getElementById('eventCapacity').value = event.capacity;
        document.getElementById('eventOrganizer').value = event.organizer;
    }

    clearEventForm() {
        document.getElementById('eventForm').reset();
    }

    populateVenueDropdown() {
        const venueSelect = document.getElementById('eventVenue');
        venueSelect.innerHTML = '<option value="">Select Venue</option>';
        
        const buildings = window.mapManager.getAllBuildings();
        Object.entries(buildings).forEach(([key, building]) => {
            const option = document.createElement('option');
            option.value = key;
            option.textContent = `${building.name} (${building.grid})`;
            venueSelect.appendChild(option);
        });
    }

    async saveEvent() {
        const eventData = {
            name: document.getElementById('eventName').value,
            description: document.getElementById('eventDescription').value,
            venue: document.getElementById('eventVenue').value,
            date: document.getElementById('eventDate').value,
            time: document.getElementById('eventTime').value,
            duration: parseInt(document.getElementById('eventDuration').value),
            capacity: parseInt(document.getElementById('eventCapacity').value) || null,
            organizer: document.getElementById('eventOrganizer').value
        };

        if (!eventData.name || !eventData.venue || !eventData.date || !eventData.time) {
            window.authManager.showNotification('Please fill all required fields', 'error');
            return;
        }

        try {
            let saved;
            if (this.currentEditingEvent) {
                saved = await this.apiFetch(`/events.php?id=${this.currentEditingEvent.id}`, {
                    method: 'PUT',
                    body: JSON.stringify(eventData)
                });
                window.authManager.showNotification('Event updated successfully', 'success');
            } else {
                saved = await this.apiFetch('/events', {
                    method: 'POST',
                    body: JSON.stringify(eventData)
                });
                window.authManager.showNotification('Event added successfully', 'success');
            }
            // Update local cache
            const savedEventData = saved.event || saved;
            const idx = this.events.findIndex(e => e.id == savedEventData.id);
            if (idx >= 0) this.events[idx] = savedEventData; else this.events.push(savedEventData);
            this.renderEvents();
            await this.updateAnalytics();
            this.hideEventModal();
        } catch (e) {
            window.authManager.showNotification(e.message || 'Failed to save event', 'error');
        }
    }

    async deleteEvent(eventId) {
        if (!confirm('Are you sure you want to delete this event?')) return;
        try {
            await this.apiFetch(`/events.php?id=${eventId}`, { method: 'DELETE' });
            this.events = this.events.filter(e => e.id != eventId);
            this.renderEvents();
            await this.updateAnalytics();
            window.authManager.showNotification('Event deleted successfully', 'success');
        } catch (e) {
            window.authManager.showNotification(e.message || 'Failed to delete event', 'error');
        }
    }

    renderEvents() {
        const eventsList = document.getElementById('eventsList');
        eventsList.innerHTML = '';

        this.events.forEach(event => {
            const venue = window.mapManager.getBuildingById(event.venue);
            const eventCard = document.createElement('div');
            eventCard.className = 'event-card';
            
            eventCard.innerHTML = `
                <h3>${event.name}</h3>
                <p><strong>Venue:</strong> ${venue ? venue.name : 'Unknown'}</p>
                <p><strong>Date:</strong> ${new Date(event.date).toLocaleDateString()}</p>
                <p><strong>Time:</strong> ${event.time}</p>
                <p><strong>Duration:</strong> ${event.duration} hours</p>
                ${event.capacity ? `<p><strong>Capacity:</strong> ${event.capacity}</p>` : ''}
                ${event.organizer ? `<p><strong>Organizer:</strong> ${event.organizer}</p>` : ''}
                ${event.description ? `<p><strong>Description:</strong> ${event.description}</p>` : ''}
                <div class="event-actions">
                    <button class="btn-small btn-edit" onclick="window.adminManager.editEvent(${event.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn-small btn-delete" onclick="window.adminManager.deleteEvent(${event.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            `;
            
            eventsList.appendChild(eventCard);
        });
    }

    editEvent(eventId) {
        const event = this.events.find(e => e.id === eventId);
        if (event) {
            this.showEventModal(event);
        }
    }

    searchEvents(query) {
        const cards = document.querySelectorAll('.event-card');
        const searchLower = query.toLowerCase();

        cards.forEach(card => {
            const text = card.textContent.toLowerCase();
            if (text.includes(searchLower)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    // User Management
    renderUsers() {
        const usersList = document.getElementById('usersList');
        usersList.innerHTML = '';
        const users = this.users || [];
        users.forEach(user => {
            const userCard = document.createElement('div');
            userCard.className = 'user-card';
            
            userCard.innerHTML = `
                <h3>${user.name}</h3>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Type:</strong> ${(user.user_type || user.userType || 'user').toUpperCase()}</p>
                <p><strong>Joined:</strong> ${new Date().toLocaleDateString()}</p>
                <div class="user-actions">
                    <button class="btn-small btn-view" onclick="window.adminManager.viewUserHistory('${user.email}')">
                        <i class="fas fa-eye"></i> View History
                    </button>
                </div>
            `;
            
            usersList.appendChild(userCard);
        });
    }

    searchUsers(query) {
        const cards = document.querySelectorAll('.user-card');
        const searchLower = query.toLowerCase();

        cards.forEach(card => {
            const text = card.textContent.toLowerCase();
            if (text.includes(searchLower)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    viewUserHistory(email) {
        const userSearches = this.searchHistory.filter(search => search.email === email);
        
        if (userSearches.length === 0) {
            window.authManager.showNotification('No search history found for this user', 'info');
            return;
        }

        // Create a modal to show user history
        const modal = document.createElement('div');
        modal.className = 'modal show';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Search History - ${email}</h3>
                    <button class="close-btn" onclick="this.closest('.modal').remove()">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="search-history">
                        ${userSearches.map(search => `
                            <div class="search-item">
                                <div class="search-info">
                                    <div class="user-name">${search.location}</div>
                                    <div class="search-details">Searched for: ${search.query}</div>
                                </div>
                                <div class="search-time">${new Date(search.timestamp).toLocaleString()}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
    }

    // Report Generation
    generateUserReport() {
        const users = window.authManager.users;
        const reportData = users.map(user => ({
            'Name': user.name,
            'Email': user.email,
            'User Type': user.userType,
            'Registration Date': new Date().toLocaleDateString()
        }));

        this.downloadExcel(reportData, 'User_Report.xlsx');
        window.authManager.showNotification('User report generated successfully', 'success');
    }

    generateSearchReport() {
        const reportData = this.searchHistory.map(search => ({
            'Name': search.name,
            'Email': search.email,
            'Location Searched': search.location,
            'Search Query': search.query,
            'Timestamp': new Date(search.timestamp).toLocaleString()
        }));

        this.downloadExcel(reportData, 'Search_History_Report.xlsx');
        window.authManager.showNotification('Search history report generated successfully', 'success');
    }

    generateEventReport() {
        const reportData = this.events.map(event => {
            const venue = window.mapManager.getBuildingById(event.venue);
            return {
                'Event Name': event.name,
                'Venue': venue ? venue.name : 'Unknown',
                'Date': new Date(event.date).toLocaleDateString(),
                'Time': event.time,
                'Duration (hours)': event.duration,
                'Capacity': event.capacity || 'N/A',
                'Organizer': event.organizer || 'N/A',
                'Description': event.description || 'N/A'
            };
        });

        this.downloadExcel(reportData, 'Event_Report.xlsx');
        window.authManager.showNotification('Event report generated successfully', 'success');
    }

    downloadExcel(data, filename) {
        const ws = XLSX.utils.json_to_sheet(data);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Report');
        XLSX.writeFile(wb, filename);
    }

    // Analytics
    async updateAnalytics() {
        const token = this.getToken();
        if (token) {
            try {
                const data = await this.apiFetch('/search/analytics');
                document.getElementById('totalUsers').textContent = data.totalUsers ?? 0;
                document.getElementById('totalSearches').textContent = data.totalSearches ?? 0;
                document.getElementById('totalEvents').textContent = data.totalEvents ?? 0;
                document.getElementById('totalLocations').textContent = data.totalLocations ?? 0;
                return;
            } catch (_) {}
        }
        // Fallback to local counts
        document.getElementById('totalUsers').textContent = (this.users?.length) || 0;
        document.getElementById('totalSearches').textContent = this.searchHistory.length;
        document.getElementById('totalEvents').textContent = this.events.length;
        const uniqueLocations = new Set(this.searchHistory.map(s => s.location));
        document.getElementById('totalLocations').textContent = uniqueLocations.size;
    }

    // Track search history
    async trackSearch(user, location, query) {
        const record = {
            name: user.name,
            email: user.email,
            location: location,
            query: query,
            timestamp: new Date().toISOString()
        };
        this.searchHistory.push(record);
        this.updateAnalytics();
        
        // Log activity to backend using existing endpoint
        try {
            await fetch(`${window.API_BASE}/log_activity`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username: user.email,
                    activity: `Searched for: ${query} (${location})`
                })
            });
        } catch (e) {
            console.log('Activity logging failed (backend may not be running)');
        }
    }

    // Load sample data (fallback if backend not available)
    loadSampleData() {
        // Get current date for sample events
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const nextWeek = new Date(today);
        nextWeek.setDate(today.getDate() + 7);
        const nextMonth = new Date(today);
        nextMonth.setDate(today.getDate() + 30);

        // Sample events with current and future dates
        this.events = [
            {
                id: 1,
                name: 'Tech Conference 2024',
                description: 'Annual technology conference featuring latest innovations in AI, ML, and Web Development',
                venue: 'central-library',
                date: today.toISOString().split('T')[0],
                time: '09:00',
                duration: 8,
                capacity: 200,
                organizer: 'Computer Science Department',
                createdAt: new Date().toISOString()
            },
            {
                id: 2,
                name: 'Cultural Festival',
                description: 'Annual cultural festival showcasing diverse talents from across the campus',
                venue: 'oat',
                date: tomorrow.toISOString().split('T')[0],
                time: '18:00',
                duration: 4,
                capacity: 500,
                organizer: 'Student Activity Centre',
                createdAt: new Date().toISOString()
            },
            {
                id: 3,
                name: 'Sports Meet 2024',
                description: 'Inter-departmental sports competition with various athletic events',
                venue: 'sports-complex',
                date: nextWeek.toISOString().split('T')[0],
                time: '08:00',
                duration: 6,
                capacity: 300,
                organizer: 'Sports Committee',
                createdAt: new Date().toISOString()
            },
            {
                id: 4,
                name: 'Research Symposium',
                description: 'Graduate students present their research findings and innovations',
                venue: 'academic-complex',
                date: nextMonth.toISOString().split('T')[0],
                time: '10:00',
                duration: 5,
                capacity: 150,
                organizer: 'Research & Development Cell',
                createdAt: new Date().toISOString()
            },
            {
                id: 5,
                name: 'Workshop on Machine Learning',
                description: 'Hands-on workshop covering basics to advanced ML concepts',
                venue: 'computer-lab',
                date: tomorrow.toISOString().split('T')[0],
                time: '14:00',
                duration: 3,
                capacity: 50,
                organizer: 'AI/ML Club',
                createdAt: new Date().toISOString()
            },
            {
                id: 6,
                name: 'Music Concert',
                description: 'Live music performance by campus bands and solo artists',
                venue: 'auditorium',
                date: nextWeek.toISOString().split('T')[0],
                time: '19:00',
                duration: 3,
                capacity: 400,
                organizer: 'Music Society',
                createdAt: new Date().toISOString()
            }
        ];

        // Sample search history
        this.searchHistory = [
            {
                name: 'John Doe',
                email: 'john.doe@gmail.com',
                location: 'Central Library',
                query: 'library',
                timestamp: new Date(Date.now() - 86400000).toISOString()
            },
            {
                name: 'Jane Smith',
                email: 'jane.smith@gmail.com',
                location: 'Computer Science Department',
                query: 'cse department',
                timestamp: new Date(Date.now() - 172800000).toISOString()
            }
        ];
    }

    // Initialize admin dashboard
    async initializeAdminDashboard() {
        await this.fetchInitialData();
        this.renderEvents();
        this.renderUsers();
        await this.updateAnalytics();
    }

    // Get all events for user interface
    getAllEvents() {
        return this.events;
    }

    // Get event by ID
    getEventById(eventId) {
        return this.events.find(event => event.id == eventId);
    }

    async fetchInitialData() {
        // Fetch events from backend
        try {
            const events = await this.apiFetch('/events');
            this.events = events;
            this.renderEvents();
        } catch (e) {
            console.log('Could not fetch events from backend:', e.message);
            // Load sample data as fallback
            this.loadSampleData();
            this.renderEvents();
        }

        const token = this.getToken();
        if (token) {
            try {
                this.users = await this.apiFetch('/users');
                this.renderUsers();
            } catch (e) {
                console.log('Could not fetch users from backend:', e.message);
            }
            await this.updateAnalytics();
        }
    }
}
