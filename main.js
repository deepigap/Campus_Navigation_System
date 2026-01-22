// Main Application Initialization
document.addEventListener('DOMContentLoaded', () => {
    // Global API base
    window.API_BASE = 'http://localhost/Campus_Navigation/Campus_Navigation/backend/api';
    // Initialize all modules
    window.authManager = new AuthManager();
    window.mapManager = new MapManager();
    window.navigationManager = new NavigationManager();
    window.voiceManager = new VoiceManager();
    window.adminManager = new AdminManager();
    
    // Make modules globally accessible
    window.campusNav = {
        auth: window.authManager,
        map: window.mapManager,
        navigation: window.navigationManager,
        voice: window.voiceManager,
        admin: window.adminManager
    };
    
    console.log('Campus Navigator initialized successfully!');
});
