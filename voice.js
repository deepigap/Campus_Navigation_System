// Voice Management Module
class VoiceManager {
    constructor() {
        this.recognition = null;
        this.synthesis = window.speechSynthesis;
        this.isListening = false;
        this.isSpeaking = false;
        this.voiceAssistanceEnabled = true;
        
        this.voiceCommands = {
            'show map': () => window.navigationManager.switchSection('map'),
            'go to map': () => window.navigationManager.switchSection('map'),
            'get directions': () => window.navigationManager.switchSection('directions'),
            'show directions': () => window.navigationManager.switchSection('directions'),
            'show buildings': () => window.navigationManager.switchSection('buildings'),
            'list buildings': () => window.navigationManager.switchSection('buildings'),
            'read directions': () => window.navigationManager.speakDirections(),
            'speak directions': () => window.navigationManager.speakDirections(),
            'start navigation': () => window.navigationManager.startVoiceNavigation(),
            'next step': () => window.navigationManager.nextStep(),
            'stop navigation': () => window.navigationManager.stopVoiceNavigation(),
            'stop': () => this.stopVoice(),
            'cancel': () => this.stopVoice(),
            'clear search': () => this.clearBuildingSearch(),
            'reset map': () => this.resetMap(),
            'show all buildings': () => this.showAllBuildings()
        };
        
        this.initializeVoiceControls();
        this.setupVoiceEventListeners();
    }

    setupVoiceEventListeners() {
        // Voice control event listeners
        document.getElementById('voiceBtn').addEventListener('click', () => {
            this.toggleVoiceRecognition();
        });

        // Voice assistance toggle
        document.getElementById('voiceAssistanceToggle').addEventListener('change', (e) => {
            this.toggleVoiceAssistance(e.target.checked);
        });

        // Keyboard shortcuts for voice control
        document.addEventListener('keydown', (e) => {
            // Space bar to toggle voice recognition (when not in input fields)
            if (e.code === 'Space' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) {
                e.preventDefault();
                this.toggleVoiceRecognition();
            }
            
            // Escape to stop voice
            if (e.code === 'Escape') {
                if (this.isListening || this.isSpeaking) {
                    this.stopVoice();
                }
            }
        });
    }

    initializeVoiceControls() {
        // Check for speech recognition support
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
            this.recognition.lang = 'en-US';

            this.recognition.onstart = () => {
                this.isListening = true;
                this.updateVoiceUI('listening', 'Listening...');
                this.showVoiceFeedback('Listening...');
            };

            this.recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript.toLowerCase().trim();
                this.processVoiceCommand(transcript);
            };

            this.recognition.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                this.updateVoiceUI('ready', 'Error occurred');
                this.showVoiceFeedback('Sorry, I didn\'t catch that. Please try again.');
                this.isListening = false;
            };

            this.recognition.onend = () => {
                this.isListening = false;
                this.updateVoiceUI('ready', 'Ready to listen');
            };
        } else {
            console.warn('Speech recognition not supported');
            document.getElementById('voiceBtn').style.display = 'none';
        }

        // Check for speech synthesis support
        if (!this.synthesis) {
            console.warn('Speech synthesis not supported');
        }
    }

    toggleVoiceRecognition() {
        if (!this.recognition) {
            if (window.authManager) {
                window.authManager.showNotification('Voice recognition not supported in this browser', 'error');
            }
            return;
        }

        if (this.isListening) {
            this.recognition.stop();
        } else {
            this.recognition.start();
        }
    }

    processVoiceCommand(transcript) {
        console.log('Voice command:', transcript);
        this.showVoiceFeedback(`You said: "${transcript}"`);

        // Check for exact matches first
        if (this.voiceCommands[transcript]) {
            this.voiceCommands[transcript]();
            this.speakResponse(`Executing: ${transcript}`);
            return;
        }

        // Check for building search commands
        if (transcript.includes('find') || transcript.includes('search')) {
            const buildingName = this.extractBuildingName(transcript);
            if (buildingName) {
                this.searchBuildingByName(buildingName);
                return;
            }
        }

        // Check for navigation commands
        if (transcript.includes('navigate to') || transcript.includes('go to') || transcript.includes('directions to')) {
            const buildingName = this.extractBuildingName(transcript);
            if (buildingName) {
                this.navigateToBuilding(buildingName);
                return;
            }
        }

        // Check for building information requests
        if (transcript.includes('what is') || transcript.includes('tell me about')) {
            const buildingName = this.extractBuildingName(transcript);
            if (buildingName) {
                this.getBuildingInfo(buildingName);
                return;
            }
        }

        // Check for partial matches in voice commands
        for (const [command, action] of Object.entries(this.voiceCommands)) {
            if (transcript.includes(command) || command.includes(transcript)) {
                action();
                this.speakResponse(`Executing: ${command}`);
                return;
            }
        }

        // No command matched
        this.speakResponse('Sorry, I didn\'t understand that command. Try saying "help" for available commands.');
    }

    extractBuildingName(transcript) {
        // Remove common command words and extract building name
        const words = transcript.toLowerCase()
            .replace(/find|search|navigate to|go to|directions to|what is|tell me about/gi, '')
            .trim()
            .split(' ');

        // Try to match building names
        const buildings = window.mapManager.getAllBuildings();
        for (const [key, building] of Object.entries(buildings)) {
            const buildingWords = building.name.toLowerCase().split(' ');
            if (buildingWords.some(word => words.includes(word))) {
                return key;
            }
        }

        return null;
    }

    searchBuildingByName(buildingKey) {
        const building = window.mapManager.getBuildingById(buildingKey);
        if (building) {
            window.navigationManager.switchSection('buildings');
            document.getElementById('buildingSearch').value = building.name;
            window.mapManager.searchBuildings(building.name);
            this.speakResponse(`Found ${building.name}. It's located at ${building.grid}.`);
        } else {
            this.speakResponse('Sorry, I couldn\'t find that building. Please try a different name.');
        }
    }

    navigateToBuilding(buildingKey) {
        const building = window.mapManager.getBuildingById(buildingKey);
        if (building) {
            document.getElementById('endPoint').value = buildingKey;
            window.navigationManager.switchSection('directions');
            this.speakResponse(`Getting directions to ${building.name}. Please select your starting point.`);
        } else {
            this.speakResponse('Sorry, I couldn\'t find that building. Please try a different name.');
        }
    }

    getBuildingInfo(buildingKey) {
        const building = window.mapManager.getBuildingById(buildingKey);
        if (building) {
            const info = `${building.name} is a ${building.category} building located at grid ${building.grid} on the campus map.`;
            this.speakResponse(info);
            if (window.authManager) {
                window.authManager.showNotification(info, 'info');
            }
        } else {
            this.speakResponse('Sorry, I couldn\'t find information about that building.');
        }
    }

    speakResponse(text) {
        if (!this.synthesis) return;

        // Stop any current speech
        this.synthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.9;
        utterance.pitch = 1;
        utterance.volume = 0.8;

        utterance.onstart = () => {
            this.isSpeaking = true;
            this.updateVoiceUI('speaking', 'Speaking...');
        };

        utterance.onend = () => {
            this.isSpeaking = false;
            this.updateVoiceUI('ready', 'Ready to listen');
        };

        this.synthesis.speak(utterance);
    }

    stopVoice() {
        if (this.isListening && this.recognition) {
            this.recognition.stop();
        }
        if (this.isSpeaking && this.synthesis) {
            this.synthesis.cancel();
        }
        this.updateVoiceUI('ready', 'Ready to listen');
        this.showVoiceFeedback('Voice control stopped');
    }

    updateVoiceUI(state, statusText) {
        const voiceBtn = document.getElementById('voiceBtn');
        const voiceStatus = document.getElementById('voiceStatus');
        
        voiceBtn.className = `voice-btn ${state}`;
        voiceStatus.textContent = statusText;
        voiceStatus.classList.add('show');
        
        setTimeout(() => {
            voiceStatus.classList.remove('show');
        }, 2000);
    }

    showVoiceFeedback(message) {
        const feedback = document.getElementById('voiceFeedback');
        feedback.textContent = message;
        feedback.classList.add('show');
        
        setTimeout(() => {
            feedback.classList.remove('show');
        }, 3000);
    }

    toggleVoiceAssistance(enabled) {
        this.voiceAssistanceEnabled = enabled;
        const voiceControls = document.getElementById('voiceControls');
        
        if (enabled) {
            voiceControls.style.display = 'flex';
            if (window.authManager) {
                window.authManager.showNotification('Voice assistance enabled', 'success');
            }
        } else {
            voiceControls.style.display = 'none';
            this.stopVoice();
            if (window.authManager) {
                window.authManager.showNotification('Voice assistance disabled', 'info');
            }
        }
    }

    clearBuildingSearch() {
        const searchInput = document.getElementById('buildingSearch');
        if (searchInput) {
            searchInput.value = '';
            window.mapManager.searchBuildings('');
            this.speakResponse('Building search cleared');
        }
    }

    resetMap() {
        window.mapManager.resetMap();
        this.speakResponse('Map reset successfully');
    }

    showAllBuildings() {
        window.navigationManager.switchSection('buildings');
        this.clearBuildingSearch();
        this.speakResponse('Showing all campus buildings');
    }
}



