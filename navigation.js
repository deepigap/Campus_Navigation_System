// Navigation Module
class NavigationManager {
    constructor() {
        this.currentRoute = null;
        this.currentStepIndex = 0;
        this.setupNavigationEventListeners();
    }

    setupNavigationEventListeners() {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                this.switchSection(item.dataset.section);
            });
        });

        document.getElementById('getDirectionsBtn').addEventListener('click', () => {
            this.getDirections();
        });

        // Event-based direction listeners
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-event-directions')) {
                const eventId = e.target.dataset.eventId;
                this.getEventDirections(eventId);
            }
        });

        // Event search and filter listeners
        const userEventSearch = document.getElementById('userEventSearch');
        const eventVenueFilter = document.getElementById('eventVenueFilter');
        const eventDateFilter = document.getElementById('eventDateFilter');

        if (userEventSearch) {
            userEventSearch.addEventListener('input', (e) => {
                this.filterUserEvents();
            });
        }

        if (eventVenueFilter) {
            eventVenueFilter.addEventListener('change', () => {
                this.filterUserEvents();
            });
        }

        if (eventDateFilter) {
            eventDateFilter.addEventListener('change', () => {
                this.filterUserEvents();
            });
        }
    }

    switchSection(section) {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-section="${section}"]`).classList.add('active');

        document.querySelectorAll('.content-section').forEach(sec => {
            sec.classList.remove('active');
        });
        document.getElementById(`${section}-section`).classList.add('active');

        // Initialize specific sections when loaded
        if (section === 'events-user') {
            this.initializeUserEvents();
        }
    }

    getDirections() {
        const startKey = document.getElementById('startPoint').value;
        const endKey = document.getElementById('endPoint').value;

        if (!startKey || !endKey) {
            if (window.authManager) {
                window.authManager.showNotification('Please select both start and end points', 'error');
            }
            return;
        }

        if (startKey === endKey) {
            if (window.authManager) {
                window.authManager.showNotification('Start and end points cannot be the same', 'error');
            }
            return;
        }

        const start = window.mapManager.getBuildingById(startKey);
        const end = window.mapManager.getBuildingById(endKey);

        // Use path distance along the campus road grid instead of straight-line distance
        const distance = window.mapManager.calculatePathDistance(start, end);
        const duration = Math.ceil(distance / 80); // ~80m per minute walking

        // Generate step-by-step route that follows the same orthogonal path
        this.currentRoute = this.generateStepByStepRoute(start, end);
        this.currentStepIndex = 0;

        this.displayDirections(start, end, distance, duration);
        this.displayStepByStepDirections(this.currentRoute);
        window.mapManager.drawPath(start, end);
        
        if (window.authManager) {
            window.authManager.showNotification('Route calculated successfully!', 'success');
        }

        // Start walking progress tracking
        window.mapManager.startWalkingProgress(start, end);

        // Log navigation to backend
        this.logNavigationHistory(startKey, endKey, duration);

        // Auto-start voice navigation if enabled
        if (window.voiceManager && window.voiceManager.voiceAssistanceEnabled) {
            setTimeout(() => {
                this.startVoiceNavigation();
            }, 1000);
        }
    }

    generateStepByStepRoute(start, end) {
        const steps = [];

        // Get the same orthogonal path used by the map so the text matches the visual route
        const pathPoints = window.mapManager.calculateOrthogonalPath(start, end);

        // Starting instruction
        steps.push({
            instruction: `Start from ${start.name}`,
            distance: 0,
            type: 'start'
        });

        // Generate instructions for each segment of the orthogonal path
        for (let i = 1; i < pathPoints.length; i++) {
            const from = pathPoints[i - 1];
            const to = pathPoints[i];

            const dx = to.x - from.x;
            const dy = to.y - from.y;
            const segmentDistance = Math.round(Math.sqrt(dx * dx + dy * dy));

            if (segmentDistance === 0) continue;

            const isHorizontal = Math.abs(dx) > Math.abs(dy);
            const directionWord = isHorizontal
                ? (dx > 0 ? 'east' : 'west')
                : (dy > 0 ? 'south' : 'north');

            const isLastSegment = i === pathPoints.length - 1;
            const prefix = i === 1 ? 'Head' : 'Then head';

            const instruction = isLastSegment
                ? `${prefix} towards ${end.name} (${directionWord}) for ${segmentDistance} meters`
                : `${prefix} ${directionWord} for ${segmentDistance} meters`;

            steps.push({
                instruction,
                distance: segmentDistance,
                type: 'waypoint'
            });
        }

        // Final instruction
        const totalDistance = window.mapManager.calculatePathDistance(start, end);
        steps.push({
            instruction: `You have reached ${end.name}`,
            distance: Math.round(totalDistance),
            type: 'destination'
        });

        return steps;
    }

    displayDirections(start, end, distance, duration) {
        const resultsDiv = document.getElementById('directionsResults');
        
        const html = `
            <div class="route-summary">
                <h3>🗺️ Route Summary</h3>
                <div class="route-info">
                    <div class="route-stat">
                        <i class="fas fa-map-marker-alt"></i>
                        <div class="value">${start.name}</div>
                        <div class="label">From (${start.grid})</div>
                    </div>
                    <div class="route-stat">
                        <i class="fas fa-flag-checkered"></i>
                        <div class="value">${end.name}</div>
                        <div class="label">To (${end.grid})</div>
                    </div>
                    <div class="route-stat">
                        <i class="fas fa-road"></i>
                        <div class="value">${Math.round(distance)}m</div>
                        <div class="label">Distance</div>
                    </div>
                    <div class="route-stat">
                        <i class="fas fa-clock"></i>
                        <div class="value">${duration} min</div>
                        <div class="label">Walking Time</div>
                    </div>
                </div>
                <p style="margin-top: 15px; color: #666;">
                    <i class="fas fa-info-circle"></i> 
                    Follow the red path on the map to reach your destination
                </p>
            </div>
        `;

        resultsDiv.innerHTML = html;
        resultsDiv.classList.add('active');
    }

    displayStepByStepDirections(route) {
        const resultsDiv = document.getElementById('directionsResults');
        
        const stepByStepHTML = `
            <div class="step-by-step-directions">
                <h4><i class="fas fa-route"></i> Step-by-Step Directions</h4>
                ${route.map((step, index) => `
                    <div class="direction-step">
                        <div class="step-number">${index + 1}</div>
                        <div class="step-content">
                            <div class="step-instruction">${step.instruction}</div>
                            ${step.distance > 0 ? `<div class="step-distance">Distance: ${step.distance}m</div>` : ''}
                        </div>
                    </div>
                `).join('')}
                <div class="voice-navigation-controls">
                    <button class="voice-nav-btn" id="startVoiceNav" onclick="window.navigationManager.startVoiceNavigation()">
                        <i class="fas fa-play"></i> Start Voice Navigation
                    </button>
                    <button class="voice-nav-btn" id="nextStep" onclick="window.navigationManager.nextStep()" disabled>
                        <i class="fas fa-forward"></i> Next Step
                    </button>
                    <button class="voice-nav-btn" id="stopVoiceNav" onclick="window.navigationManager.stopVoiceNavigation()" disabled>
                        <i class="fas fa-stop"></i> Stop Navigation
                    </button>
                </div>
            </div>
        `;
        
        resultsDiv.innerHTML += stepByStepHTML;
    }

    startVoiceNavigation() {
        if (!window.voiceManager || !window.voiceManager.voiceAssistanceEnabled || !this.currentRoute) return;
        
        this.currentStepIndex = 0;
        this.speakCurrentStep();
        
        // Update button states
        document.getElementById('startVoiceNav').disabled = true;
        document.getElementById('nextStep').disabled = false;
        document.getElementById('stopVoiceNav').disabled = false;
        
        if (window.authManager) {
            window.authManager.showNotification('Voice navigation started', 'success');
        }
    }

    nextStep() {
        if (!this.currentRoute || this.currentStepIndex >= this.currentRoute.length - 1) {
            this.stopVoiceNavigation();
            return;
        }
        
        this.currentStepIndex++;
        this.speakCurrentStep();
        
        // Highlight current step
        this.highlightCurrentStep();
    }

    speakCurrentStep() {
        if (!this.currentRoute || this.currentStepIndex >= this.currentRoute.length) return;
        
        const step = this.currentRoute[this.currentStepIndex];
        let message = `Step ${this.currentStepIndex + 1}: ${step.instruction}`;
        
        if (step.distance > 0) {
            message += `. Distance: ${step.distance} meters.`;
        }
        
        if (window.voiceManager) {
            window.voiceManager.speakResponse(message);
        }
    }

    highlightCurrentStep() {
        // Remove previous highlights
        document.querySelectorAll('.direction-step').forEach(step => {
            step.style.background = '#f8f9fa';
            step.style.borderLeftColor = '#1e3c72';
        });
        
        // Highlight current step
        const steps = document.querySelectorAll('.direction-step');
        if (steps[this.currentStepIndex]) {
            steps[this.currentStepIndex].style.background = '#e3f2fd';
            steps[this.currentStepIndex].style.borderLeftColor = '#2196f3';
        }
    }

    stopVoiceNavigation() {
        this.currentStepIndex = 0;
        
        // Update button states
        document.getElementById('startVoiceNav').disabled = false;
        document.getElementById('nextStep').disabled = true;
        document.getElementById('stopVoiceNav').disabled = true;
        
        // Remove highlights
        document.querySelectorAll('.direction-step').forEach(step => {
            step.style.background = '#f8f9fa';
            step.style.borderLeftColor = '#1e3c72';
        });
        
        if (window.voiceManager) {
            window.voiceManager.speakResponse('Voice navigation stopped');
        }
        
        if (window.authManager) {
            window.authManager.showNotification('Voice navigation stopped', 'info');
        }
    }

    speakDirections() {
        const directionsDiv = document.getElementById('directionsResults');
        if (directionsDiv && directionsDiv.classList.contains('active')) {
            const routeSummary = directionsDiv.querySelector('.route-summary');
            if (routeSummary) {
                const text = routeSummary.textContent;
                if (window.voiceManager) {
                    window.voiceManager.speakResponse(text);
                }
            } else {
                if (window.voiceManager) {
                    window.voiceManager.speakResponse('No directions available. Please get directions first.');
                }
            }
        } else {
            if (window.voiceManager) {
                window.voiceManager.speakResponse('No directions available. Please get directions first.');
            }
        }
    }

    // Event-based direction methods
    getEventDirections(eventId) {
        if (!window.adminManager) {
            if (window.authManager) {
                window.authManager.showNotification('Event data not available', 'error');
            }
            return;
        }

        const event = window.adminManager.getEventById(eventId);
        if (!event) {
            if (window.authManager) {
                window.authManager.showNotification('Event not found', 'error');
            }
            return;
        }

        // Get current user location (default to main gate if not available)
        const currentLocation = this.getCurrentUserLocation();
        const eventVenue = window.mapManager.getBuildingById(event.venue);

        if (!eventVenue) {
            if (window.authManager) {
                window.authManager.showNotification('Event venue not found on map', 'error');
            }
            return;
        }

        // Switch to directions section
        this.switchSection('directions');

        // Set the directions form
        document.getElementById('startPoint').value = currentLocation.id;
        document.getElementById('endPoint').value = event.venue;

        // Calculate and display directions
        setTimeout(() => {
            this.getDirections();
            
            // Show event information
            this.showEventInfo(event);
        }, 100);
    }

    async logNavigationHistory(startPoint, endPoint, duration) {
        const currentUser = window.authManager?.getCurrentUser();
        if (!currentUser) {
            console.warn('No user logged in, skipping navigation logging');
            return;
        }

        try {
            // Log navigation search
            await fetch(`${window.API_BASE}/navigation/log_search`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username: currentUser.email,
                    search_query: `From ${startPoint} to ${endPoint}`
                })
            });

            // Log completed navigation history
            await fetch(`${window.API_BASE}/navigation/log_history`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username: currentUser.email,
                    start_point: startPoint,
                    end_point: endPoint,
                    duration: duration
                })
            });

            console.log('Navigation logged successfully');
        } catch (error) {
            console.error('Failed to log navigation:', error);
        }
    }

    getCurrentUserLocation() {
        // In a real app, this would use GPS or user's last known location
        // For now, default to main gate
        return window.mapManager.getBuildingById('main-gate') || window.mapManager.getBuildingById('central-library');
    }

    showEventInfo(event) {
        const directionsResults = document.getElementById('directionsResults');
        if (!directionsResults) return;

        const eventInfo = document.createElement('div');
        eventInfo.className = 'event-info-card';
        eventInfo.innerHTML = `
            <div class="event-info-header">
                <h3><i class="fas fa-calendar-check"></i> Event Information</h3>
            </div>
            <div class="event-info-content">
                <div class="event-info-item">
                    <strong>Event:</strong> ${event.name}
                </div>
                <div class="event-info-item">
                    <strong>Date:</strong> ${new Date(event.date).toLocaleDateString()}
                </div>
                <div class="event-info-item">
                    <strong>Time:</strong> ${event.time}
                </div>
                <div class="event-info-item">
                    <strong>Duration:</strong> ${event.duration} hours
                </div>
                <div class="event-info-item">
                    <strong>Organizer:</strong> ${event.organizer || 'Not specified'}
                </div>
                ${event.capacity ? `<div class="event-info-item"><strong>Capacity:</strong> ${event.capacity} people</div>` : ''}
                ${event.description ? `<div class="event-info-item"><strong>Description:</strong> ${event.description}</div>` : ''}
            </div>
        `;

        // Insert event info at the top of directions results
        directionsResults.insertBefore(eventInfo, directionsResults.firstChild);
    }

    filterUserEvents() {
        if (!window.adminManager) return;

        const searchTerm = document.getElementById('userEventSearch')?.value.toLowerCase() || '';
        const venueFilter = document.getElementById('eventVenueFilter')?.value || '';
        const dateFilter = document.getElementById('eventDateFilter')?.value || '';

        const events = window.adminManager.getAllEvents();
        let filteredEvents = events;

        // Filter by search term
        if (searchTerm) {
            filteredEvents = filteredEvents.filter(event => 
                event.name.toLowerCase().includes(searchTerm) ||
                event.venue.toLowerCase().includes(searchTerm) ||
                (event.organizer && event.organizer.toLowerCase().includes(searchTerm)) ||
                (event.description && event.description.toLowerCase().includes(searchTerm))
            );
        }

        // Filter by venue
        if (venueFilter) {
            filteredEvents = filteredEvents.filter(event => event.venue === venueFilter);
        }

        // Filter by date
        if (dateFilter) {
            const today = new Date();
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);
            
            const startOfWeek = new Date(today);
            startOfWeek.setDate(today.getDate() - today.getDay());
            
            const endOfWeek = new Date(startOfWeek);
            endOfWeek.setDate(startOfWeek.getDate() + 6);
            
            const startOfNextWeek = new Date(endOfWeek);
            startOfNextWeek.setDate(endOfWeek.getDate() + 1);
            
            const endOfNextWeek = new Date(startOfNextWeek);
            endOfNextWeek.setDate(startOfNextWeek.getDate() + 6);

            filteredEvents = filteredEvents.filter(event => {
                const eventDate = new Date(event.date);
                
                switch (dateFilter) {
                    case 'today':
                        return eventDate.toDateString() === today.toDateString();
                    case 'tomorrow':
                        return eventDate.toDateString() === tomorrow.toDateString();
                    case 'this-week':
                        return eventDate >= startOfWeek && eventDate <= endOfWeek;
                    case 'next-week':
                        return eventDate >= startOfNextWeek && eventDate <= endOfNextWeek;
                    default:
                        return true;
                }
            });
        }

        this.renderUserEvents(filteredEvents);
    }

    renderUserEvents(events) {
        const eventsList = document.getElementById('eventsUserList');
        if (!eventsList) return;

        if (events.length === 0) {
            eventsList.innerHTML = `
                <div class="no-events">
                    <i class="fas fa-calendar-times"></i>
                    <h3>No events found</h3>
                    <p>Try adjusting your search criteria or check back later for new events.</p>
                </div>
            `;
            return;
        }

        eventsList.innerHTML = events.map(event => {
            const eventDate = new Date(event.date);
            const isToday = eventDate.toDateString() === new Date().toDateString();
            const isTomorrow = eventDate.toDateString() === new Date(Date.now() + 86400000).toDateString();
            
            let dateDisplay = eventDate.toLocaleDateString();
            if (isToday) dateDisplay = 'Today';
            else if (isTomorrow) dateDisplay = 'Tomorrow';

            return `
                <div class="event-user-card">
                    <div class="event-user-header">
                        <h3 class="event-user-title">${event.name}</h3>
                        <span class="event-user-date">${dateDisplay}</span>
                    </div>
                    <div class="event-user-details">
                        <div class="event-user-detail">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${window.mapManager.getBuildingById(event.venue)?.name || event.venue}</span>
                        </div>
                        <div class="event-user-detail">
                            <i class="fas fa-clock"></i>
                            <span>${event.time} (${event.duration}h)</span>
                        </div>
                        ${event.organizer ? `
                            <div class="event-user-detail">
                                <i class="fas fa-user"></i>
                                <span>${event.organizer}</span>
                            </div>
                        ` : ''}
                        ${event.capacity ? `
                            <div class="event-user-capacity">
                                <i class="fas fa-users"></i> ${event.capacity} capacity
                            </div>
                        ` : ''}
                    </div>
                    <div class="event-user-actions">
                        <button class="btn-event-directions" data-event-id="${event.id}">
                            <i class="fas fa-route"></i> Get Directions
                        </button>
                        <button class="btn-event-info" onclick="this.showEventDetails('${event.id}')">
                            <i class="fas fa-info-circle"></i> More Info
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        // Add event details functionality
        window.showEventDetails = (eventId) => {
            const event = window.adminManager.getEventById(eventId);
            if (event) {
                this.showEventDetailsModal(event);
            }
        };
    }

    showEventDetailsModal(event) {
        // Create modal for event details
        const modal = document.createElement('div');
        modal.className = 'modal event-details-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${event.name}</h3>
                    <button class="close-btn" onclick="this.parentElement.parentElement.parentElement.remove()">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="event-details">
                        <div class="event-detail-item">
                            <strong>Date:</strong> ${new Date(event.date).toLocaleDateString()}
                        </div>
                        <div class="event-detail-item">
                            <strong>Time:</strong> ${event.time}
                        </div>
                        <div class="event-detail-item">
                            <strong>Duration:</strong> ${event.duration} hours
                        </div>
                        <div class="event-detail-item">
                            <strong>Venue:</strong> ${window.mapManager.getBuildingById(event.venue)?.name || event.venue}
                        </div>
                        ${event.organizer ? `
                            <div class="event-detail-item">
                                <strong>Organizer:</strong> ${event.organizer}
                            </div>
                        ` : ''}
                        ${event.capacity ? `
                            <div class="event-detail-item">
                                <strong>Capacity:</strong> ${event.capacity} people
                            </div>
                        ` : ''}
                        ${event.description ? `
                            <div class="event-detail-item">
                                <strong>Description:</strong>
                                <p>${event.description}</p>
                            </div>
                        ` : ''}
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn-secondary" onclick="this.parentElement.parentElement.parentElement.remove()">Close</button>
                    <button class="btn-primary" onclick="window.navigationManager.getEventDirections('${event.id}'); this.parentElement.parentElement.parentElement.remove();">
                        <i class="fas fa-route"></i> Get Directions
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
    }

    // Initialize user events when section is loaded
    initializeUserEvents() {
        if (!window.adminManager) return;

        // Populate venue filter
        this.populateVenueFilter();
        
        // Load and display events
        this.filterUserEvents();
    }

    populateVenueFilter() {
        const venueFilter = document.getElementById('eventVenueFilter');
        if (!venueFilter) return;

        const venues = [...new Set(window.adminManager.getAllEvents().map(event => event.venue))];
        venueFilter.innerHTML = '<option value="">All Venues</option>' + 
            venues.map(venue => {
                const building = window.mapManager.getBuildingById(venue);
                return `<option value="${venue}">${building?.name || venue}</option>`;
            }).join('');
    }
}
