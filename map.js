// Map Management Module
class MapManager {
    constructor() {
        this.buildings = {
            // Main Academic Complex
            'central-library': { name: 'Central Library', x: 500, y: 300, color: '#2E86AB', category: 'Academic', grid: 'A-3', size: 'large' },
            'admin-block': { name: 'Administrative Block', x: 450, y: 250, color: '#A23B72', category: 'Administration', grid: 'A-2', size: 'medium' },
            'academic-complex': { name: 'Academic Complex', x: 400, y: 200, color: '#F18F01', category: 'Academic', grid: 'A-1', size: 'large' },
            
            // Engineering Departments
            'cse-dept': { name: 'Computer Science & Engineering', x: 600, y: 350, color: '#4ECDC4', category: 'Department', grid: 'B-4', size: 'large' },
            'mechanical-dept': { name: 'Mechanical Engineering', x: 700, y: 300, color: '#45B7D1', category: 'Department', grid: 'B-3', size: 'large' },
            'electrical-dept': { name: 'Electrical Engineering', x: 650, y: 400, color: '#96CEB4', category: 'Department', grid: 'B-5', size: 'large' },
            'civil-dept': { name: 'Civil Engineering', x: 750, y: 350, color: '#FFEAA7', category: 'Department', grid: 'B-4', size: 'large' },
            'chemical-dept': { name: 'Chemical Engineering', x: 800, y: 300, color: '#DDA0DD', category: 'Department', grid: 'B-3', size: 'large' },
            'aerospace-dept': { name: 'Aerospace Engineering', x: 300, y: 400, color: '#98D8C8', category: 'Department', grid: 'A-5', size: 'medium' },
            'ocean-dept': { name: 'Ocean Engineering', x: 250, y: 450, color: '#F7DC6F', category: 'Department', grid: 'A-6', size: 'medium' },
            'biotechnology': { name: 'Bio-Technology', x: 350, y: 500, color: '#BB8FCE', category: 'Department', grid: 'A-7', size: 'medium' },
            
            // Science Departments
            'physics-dept': { name: 'Physics Department', x: 500, y: 500, color: '#85C1E2', category: 'Department', grid: 'A-7', size: 'medium' },
            'chemistry-dept': { name: 'Chemistry Department', x: 550, y: 550, color: '#F8B500', category: 'Department', grid: 'A-8', size: 'medium' },
            'mathematics-dept': { name: 'Mathematics Department', x: 450, y: 450, color: '#DE6FA1', category: 'Department', grid: 'A-6', size: 'medium' },
            'humanities': { name: 'Humanities & Social Sciences', x: 400, y: 400, color: '#A8E6CF', category: 'Department', grid: 'A-5', size: 'medium' },
            
            // Hostel Complex
            'krishna-hostel': { name: 'Krishna Hostel', x: 200, y: 600, color: '#FFA07A', category: 'Hostel', grid: 'C-8', size: 'large' },
            'ganga-hostel': { name: 'Ganga Hostel', x: 300, y: 600, color: '#98D8C8', category: 'Hostel', grid: 'C-8', size: 'large' },
            'yamuna-hostel': { name: 'Yamuna Hostel', x: 400, y: 600, color: '#F7DC6F', category: 'Hostel', grid: 'C-8', size: 'large' },
            'godavari-hostel': { name: 'Godavari Hostel', x: 500, y: 600, color: '#BB8FCE', category: 'Hostel', grid: 'C-8', size: 'large' },
            'cauvery-hostel': { name: 'Cauvery Hostel', x: 600, y: 600, color: '#85C1E2', category: 'Hostel', grid: 'C-8', size: 'large' },
            'brahmaputra-hostel': { name: 'Brahmaputra Hostel', x: 700, y: 600, color: '#F8B500', category: 'Hostel', grid: 'C-8', size: 'large' },
            
            // Sports & Recreation
            'sports-complex': { name: 'Sports Complex', x: 800, y: 500, color: '#27AE60', category: 'Sports', grid: 'B-7', size: 'large' },
            'swimming-pool': { name: 'Swimming Pool', x: 850, y: 450, color: '#1ABC9C', category: 'Sports', grid: 'B-6', size: 'medium' },
            'gym': { name: 'Gymnasium', x: 750, y: 550, color: '#E67E22', category: 'Sports', grid: 'B-8', size: 'medium' },
            
            // Common Facilities
            'sac': { name: 'Student Activity Centre', x: 600, y: 700, color: '#FF6F61', category: 'Common', grid: 'C-9', size: 'large' },
            'hospital': { name: 'Campus Hospital', x: 300, y: 300, color: '#E74C3C', category: 'Facility', grid: 'A-4', size: 'medium' },
            'canteen': { name: 'Food Court', x: 500, y: 400, color: '#3498DB', category: 'Facility', grid: 'A-5', size: 'medium' },
            'central-workshop': { name: 'Central Workshop', x: 350, y: 350, color: '#95A5A6', category: 'Facility', grid: 'A-4', size: 'medium' },
            'ic-sr': { name: 'IC & SR Centre', x: 450, y: 350, color: '#9B59B6', category: 'Centre', grid: 'A-4', size: 'medium' },
            'oat': { name: 'Open Air Theatre', x: 700, y: 700, color: '#F39C12', category: 'Common', grid: 'C-9', size: 'large' },
            
            // Gates & Entrances
            'main-gate': { name: 'Main Gate', x: 100, y: 400, color: '#2C3E50', category: 'Gate', grid: 'Entry-1', size: 'small' },
            'north-gate': { name: 'North Gate', x: 500, y: 100, color: '#2C3E50', category: 'Gate', grid: 'Entry-2', size: 'small' },
            'south-gate': { name: 'South Gate', x: 500, y: 800, color: '#2C3E50', category: 'Gate', grid: 'Entry-3', size: 'small' },
        };

        // Simple representation of the campus road grid used for routing.
        // Keep these values in sync with `drawProfessionalRoads`.
        this.horizontalRoads = [300, 400, 500]; // y positions of main horizontal roads
        this.verticalRoads = [300, 500, 700];   // x positions of main vertical roads

        // Route animation (moving person / car) state
        this.currentPathPoints = null;
        this.movingMarker = null;
        this.movingMarkerInterval = null;

        // Walking progress tracking
        this.walkingProgress = {
            isActive: false,
            startTime: null,
            startLocation: null,
            currentLocation: null,
            totalDistance: 0,
            coveredDistance: 0,
            progressPercentage: 0,
            estimatedTimeRemaining: 0,
            watchId: null,
            lastKnownPosition: null,
            isMoving: false,
            movementThreshold: 5, // meters
            updateInterval: 1000 // 1 second
        };

        this.setupMapEventListeners();
    }

    setupMapEventListeners() {
        document.getElementById('buildingSearch').addEventListener('input', (e) => {
            this.searchBuildings(e.target.value);
        });
    }

    renderCampusMap() {
        const mapDiv = document.getElementById('campusMap');
        
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('class', 'map-svg');
        svg.setAttribute('viewBox', '0 0 1000 900');
        svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

        // Add professional background
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        
        // Campus background gradient
        const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
        gradient.setAttribute('id', 'campusGradient');
        gradient.setAttribute('x1', '0%');
        gradient.setAttribute('y1', '0%');
        gradient.setAttribute('x2', '100%');
        gradient.setAttribute('y2', '100%');
        
        const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        stop1.setAttribute('offset', '0%');
        stop1.setAttribute('stop-color', '#f8f9fa');
        const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        stop2.setAttribute('offset', '100%');
        stop2.setAttribute('stop-color', '#e9ecef');
        
        gradient.appendChild(stop1);
        gradient.appendChild(stop2);
        defs.appendChild(gradient);

        // Grid pattern for professional look
        const pattern = document.createElementNS('http://www.w3.org/2000/svg', 'pattern');
        pattern.setAttribute('id', 'grid');
        pattern.setAttribute('width', '50');
        pattern.setAttribute('height', '50');
        pattern.setAttribute('patternUnits', 'userSpaceOnUse');
        
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', 'M 50 0 L 0 0 0 50');
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', '#dee2e6');
        path.setAttribute('stroke-width', '0.5');
        path.setAttribute('opacity', '0.3');
        
        pattern.appendChild(path);
        defs.appendChild(pattern);
        svg.appendChild(defs);

        // Campus background
        const background = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        background.setAttribute('width', '1000');
        background.setAttribute('height', '900');
        background.setAttribute('fill', 'url(#campusGradient)');
        svg.appendChild(background);

        // Grid overlay
        const gridRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        gridRect.setAttribute('width', '1000');
        gridRect.setAttribute('height', '900');
        gridRect.setAttribute('fill', 'url(#grid)');
        svg.appendChild(gridRect);

        // Draw campus zones
        this.drawCampusZones(svg);

        // Draw roads
        this.drawProfessionalRoads(svg);

        // Draw landmarks
        this.drawLandmarks(svg);

        // Draw buildings with professional styling
        Object.entries(this.buildings).forEach(([id, building]) => {
            this.drawProfessionalBuilding(svg, id, building);
        });

        // Add walking progress overlay
        this.addWalkingProgressOverlay(svg);

        mapDiv.innerHTML = '';
        mapDiv.appendChild(svg);
    }

    drawCampusZones(svg) {
        // Academic Zone
        const academicZone = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        academicZone.setAttribute('x', '350');
        academicZone.setAttribute('y', '150');
        academicZone.setAttribute('width', '500');
        academicZone.setAttribute('height', '300');
        academicZone.setAttribute('fill', 'rgba(30, 60, 114, 0.05)');
        academicZone.setAttribute('stroke', 'rgba(30, 60, 114, 0.2)');
        academicZone.setAttribute('stroke-width', '2');
        academicZone.setAttribute('stroke-dasharray', '5,5');
        academicZone.setAttribute('rx', '10');
        svg.appendChild(academicZone);

        // Hostel Zone
        const hostelZone = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        hostelZone.setAttribute('x', '150');
        hostelZone.setAttribute('y', '550');
        hostelZone.setAttribute('width', '600');
        hostelZone.setAttribute('height', '200');
        hostelZone.setAttribute('fill', 'rgba(255, 107, 107, 0.05)');
        hostelZone.setAttribute('stroke', 'rgba(255, 107, 107, 0.2)');
        hostelZone.setAttribute('stroke-width', '2');
        hostelZone.setAttribute('stroke-dasharray', '5,5');
        hostelZone.setAttribute('rx', '10');
        svg.appendChild(hostelZone);

        // Sports Zone
        const sportsZone = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        sportsZone.setAttribute('x', '700');
        sportsZone.setAttribute('y', '400');
        sportsZone.setAttribute('width', '200');
        sportsZone.setAttribute('height', '250');
        sportsZone.setAttribute('fill', 'rgba(39, 174, 96, 0.05)');
        sportsZone.setAttribute('stroke', 'rgba(39, 174, 96, 0.2)');
        sportsZone.setAttribute('stroke-width', '2');
        sportsZone.setAttribute('stroke-dasharray', '5,5');
        sportsZone.setAttribute('rx', '10');
        svg.appendChild(sportsZone);

        // Zone labels
        this.addZoneLabel(svg, 'Academic Zone', 600, 200);
        this.addZoneLabel(svg, 'Hostel Zone', 450, 650);
        this.addZoneLabel(svg, 'Sports Zone', 800, 520);
    }

    addZoneLabel(svg, text, x, y) {
        const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        label.setAttribute('x', x);
        label.setAttribute('y', y);
        label.setAttribute('text-anchor', 'middle');
        label.setAttribute('font-size', '14');
        label.setAttribute('font-weight', '600');
        label.setAttribute('fill', '#6c757d');
        label.textContent = text;
        svg.appendChild(label);
    }

    drawProfessionalRoads(svg) {
        const roads = [
            // Main roads
            { x1: 100, y1: 400, x2: 900, y2: 400, width: 8, name: 'Main Campus Road' },
            { x1: 500, y1: 100, x2: 500, y2: 800, width: 6, name: 'Central Avenue' },
            { x1: 200, y1: 300, x2: 800, y2: 300, width: 4, name: 'Academic Road' },
            { x1: 200, y1: 500, x2: 800, y2: 500, width: 4, name: 'Hostel Road' },
            { x1: 300, y1: 200, x2: 300, y2: 700, width: 4, name: 'East Road' },
            { x1: 700, y1: 200, x2: 700, y2: 700, width: 4, name: 'West Road' }
        ];

        roads.forEach(road => {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', road.x1);
            line.setAttribute('y1', road.y1);
            line.setAttribute('x2', road.x2);
            line.setAttribute('y2', road.y2);
            line.setAttribute('stroke', '#6c757d');
            line.setAttribute('stroke-width', road.width);
            line.setAttribute('opacity', '0.7');
            svg.appendChild(line);

            // Road center line
            if (road.width > 4) {
                const centerLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                centerLine.setAttribute('x1', road.x1);
                centerLine.setAttribute('y1', road.y1);
                centerLine.setAttribute('x2', road.x2);
                centerLine.setAttribute('y2', road.y2);
                centerLine.setAttribute('stroke', '#ffffff');
                centerLine.setAttribute('stroke-width', '1');
                centerLine.setAttribute('stroke-dasharray', '10,5');
                svg.appendChild(centerLine);
            }
        });
    }

    drawLandmarks(svg) {
        // Central fountain
        const fountain = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        fountain.setAttribute('cx', '500');
        fountain.setAttribute('cy', '400');
        fountain.setAttribute('r', '15');
        fountain.setAttribute('fill', '#17a2b8');
        fountain.setAttribute('stroke', '#ffffff');
        fountain.setAttribute('stroke-width', '3');
        svg.appendChild(fountain);

        // Campus entrance arch
        const arch = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        arch.setAttribute('d', 'M 80 380 Q 100 360 120 380 L 120 420 Q 100 440 80 420 Z');
        arch.setAttribute('fill', '#2C3E50');
        arch.setAttribute('stroke', '#ffffff');
        arch.setAttribute('stroke-width', '2');
        svg.appendChild(arch);

        // Trees and greenery
        for (let i = 0; i < 20; i++) {
            const tree = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            tree.setAttribute('cx', 150 + (i * 40) % 800);
            tree.setAttribute('cy', 150 + (i * 60) % 700);
            tree.setAttribute('r', '8');
            tree.setAttribute('fill', '#28a745');
            tree.setAttribute('opacity', '0.6');
            svg.appendChild(tree);
        }
    }

    drawProfessionalBuilding(svg, id, building) {
        const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        group.setAttribute('class', 'building');
        group.setAttribute('data-id', id);

        // Building size based on category
        const size = this.getBuildingSize(building.size);
        const width = size.width;
        const height = size.height;

        // Building shadow
        const shadow = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        shadow.setAttribute('x', building.x - width/2 + 3);
        shadow.setAttribute('y', building.y - height/2 + 3);
        shadow.setAttribute('width', width);
        shadow.setAttribute('height', height);
        shadow.setAttribute('fill', 'rgba(0,0,0,0.2)');
        shadow.setAttribute('rx', '5');
        group.appendChild(shadow);

        // Main building
        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rect.setAttribute('x', building.x - width/2);
        rect.setAttribute('y', building.y - height/2);
        rect.setAttribute('width', width);
        rect.setAttribute('height', height);
        rect.setAttribute('fill', building.color);
        rect.setAttribute('stroke', '#ffffff');
        rect.setAttribute('stroke-width', '2');
        rect.setAttribute('rx', '5');
        rect.setAttribute('filter', 'drop-shadow(2px 2px 4px rgba(0,0,0,0.1))');

        // Building icon
        const icon = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        icon.setAttribute('x', building.x);
        icon.setAttribute('y', building.y + 5);
        icon.setAttribute('text-anchor', 'middle');
        icon.setAttribute('font-size', size.iconSize);
        icon.setAttribute('fill', '#ffffff');
        icon.textContent = this.getBuildingIcon(building.category);

        group.appendChild(rect);
        group.appendChild(icon);

        // Building label
        const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        label.setAttribute('x', building.x);
        label.setAttribute('y', building.y + height/2 + 20);
        label.setAttribute('text-anchor', 'middle');
        label.setAttribute('font-size', '10');
        label.setAttribute('font-weight', '600');
        label.setAttribute('fill', '#333');
        label.setAttribute('class', 'building-label');
        label.textContent = building.name.length > 15 ? building.name.substring(0, 13) + '...' : building.name;
        group.appendChild(label);

        // Grid reference
        const gridLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        gridLabel.setAttribute('x', building.x);
        gridLabel.setAttribute('y', building.y + height/2 + 35);
        gridLabel.setAttribute('text-anchor', 'middle');
        gridLabel.setAttribute('font-size', '8');
        gridLabel.setAttribute('fill', '#6c757d');
        gridLabel.textContent = building.grid;
        group.appendChild(gridLabel);

        // Event listeners
        group.addEventListener('mouseenter', (e) => {
            this.showTooltip(e, building.name, building.grid);
            rect.setAttribute('stroke-width', '3');
            rect.setAttribute('stroke', '#1e3c72');
        });

        group.addEventListener('mouseleave', () => {
            this.hideTooltip();
            rect.setAttribute('stroke-width', '2');
            rect.setAttribute('stroke', '#ffffff');
        });

        group.addEventListener('click', () => {
            this.showBuildingInfo(id, building);
        });

        svg.appendChild(group);
    }

    getBuildingSize(size) {
        const sizes = {
            'small': { width: 30, height: 30, iconSize: '12' },
            'medium': { width: 50, height: 40, iconSize: '16' },
            'large': { width: 70, height: 50, iconSize: '20' }
        };
        return sizes[size] || sizes['medium'];
    }

    getBuildingIcon(category) {
        const icons = {
            'Academic': '📚',
            'Department': '🏛️',
            'Hostel': '🏠',
            'Common': '🏢',
            'Facility': '🏥',
            'Sports': '⚽',
            'Centre': '🔬',
            'Administration': '🏛️',
            'Gate': '🚪'
        };
        return icons[category] || '🏢';
    }

    showTooltip(e, name, grid) {
        const tooltip = document.getElementById('tooltip');
        tooltip.textContent = `${name} (${grid})`;
        tooltip.style.display = 'block';
        tooltip.style.left = (e.pageX + 10) + 'px';
        tooltip.style.top = (e.pageY - 30) + 'px';
    }

    hideTooltip() {
        document.getElementById('tooltip').style.display = 'none';
    }

    showBuildingInfo(id, building) {
        if (window.authManager) {
            window.authManager.showNotification(`${building.name} - Location: ${building.grid}`, 'info');
        }
        
        // Auto-fill destination in directions
        document.getElementById('endPoint').value = id;
        if (window.navigationManager) {
            window.navigationManager.switchSection('directions');
        }
    }

    populateLocationDropdowns() {
        const startSelect = document.getElementById('startPoint');
        const endSelect = document.getElementById('endPoint');

        startSelect.innerHTML = '<option value="">Select Starting Point</option>';
        endSelect.innerHTML = '<option value="">Select Destination</option>';

        Object.entries(this.buildings).forEach(([key, building]) => {
            const option1 = document.createElement('option');
            option1.value = key;
            option1.textContent = `${building.name} (${building.grid})`;
            startSelect.appendChild(option1);

            const option2 = document.createElement('option');
            option2.value = key;
            option2.textContent = `${building.name} (${building.grid})`;
            endSelect.appendChild(option2);
        });
    }

    renderBuildingList() {
        const listDiv = document.getElementById('buildingList');
        listDiv.innerHTML = '';

        Object.entries(this.buildings).forEach(([id, building]) => {
            const card = document.createElement('div');
            card.className = 'building-card';
            card.innerHTML = `
                <h3>${this.getBuildingIcon(building.category)} ${building.name}</h3>
                <p><strong>Category:</strong> ${building.category}</p>
                <p><strong>Grid Location:</strong> ${building.grid}</p>
            `;
            
            card.addEventListener('click', () => {
                this.showBuildingInfo(id, building);
            });
            
            listDiv.appendChild(card);
        });
    }

    searchBuildings(query) {
        const cards = document.querySelectorAll('.building-card');
        const searchLower = query.toLowerCase();

        cards.forEach(card => {
            const text = card.textContent.toLowerCase();
            if (text.includes(searchLower)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });

        // Track search history for admin
        if (query && window.authManager && window.authManager.getCurrentUser() && window.adminManager) {
            const user = window.authManager.getCurrentUser();
            const building = Object.values(this.buildings).find(b => 
                b.name.toLowerCase().includes(query.toLowerCase())
            );
            if (building) {
                window.adminManager.trackSearch(user, building.name, query);
            }
        }
    }

    getBuildingById(id) {
        return this.buildings[id];
    }

    getAllBuildings() {
        return this.buildings;
    }

    calculateDistance(start, end) {
        const dx = end.x - start.x;
        const dy = end.y - start.y;
        return Math.sqrt(dx * dx + dy * dy);
    }

    /**
     * Pick a road coordinate that keeps movement heading toward the destination.
     * If a road exists in the direction of travel, choose the closest one.
     * Otherwise fall back to the nearest available road.
     */
    getDirectionalRoad(values, startCoord, endCoord) {
        if (!values || values.length === 0) return startCoord;

        const direction = endCoord >= startCoord ? 1 : -1;
        const directionalCandidates = values.filter(value => 
            direction === 1 ? value >= startCoord : value <= startCoord
        );

        const pickClosest = (arr) => arr.reduce((closest, value) => {
            return Math.abs(value - startCoord) < Math.abs(closest - startCoord)
                ? value
                : closest;
        }, arr[0]);

        if (directionalCandidates.length > 0) {
            return pickClosest(directionalCandidates);
        }

        return pickClosest(values);
    }

    /**
     * Calculate an orthogonal (L-shaped) walking path that follows
     * the campus road grid instead of a single straight line.
     */
    calculateOrthogonalPath(start, end) {
        const points = [];

        // Helper to find nearest value in an array
        const nearest = (values, target) => {
            return values.reduce((closest, value) => {
                return Math.abs(value - target) < Math.abs(closest - target)
                    ? value
                    : closest;
            }, values[0]);
        };

        // Snap start to a road that moves in the same direction as the destination
        const startVertical = this.getDirectionalRoad(this.verticalRoads, start.x, end.x);
        const startHorizontal = this.getDirectionalRoad(this.horizontalRoads, start.y, end.y);

        // For the destination, use the nearest available roads to minimize final leg
        const endVertical = nearest(this.verticalRoads, end.x);
        const endHorizontal = nearest(this.horizontalRoads, end.y);

        // Points where each building connects to the road grid
        const startToVertical = { x: startVertical, y: start.y };
        const startOnGrid = { x: startVertical, y: startHorizontal };
        const endOnGrid = { x: endVertical, y: endHorizontal };
        const endFromVertical = { x: endVertical, y: end.y };

        // Build path so that it mostly stays on existing roads:
        // start → nearest vertical road → across grid → vertical near end → end
        points.push(
            { x: start.x, y: start.y },
            startToVertical,
            startOnGrid,
            { x: endVertical, y: startHorizontal },
            endOnGrid,
            endFromVertical,
            { x: end.x, y: end.y }
        );

        // Remove consecutive duplicate points to avoid zero-length segments
        const deduped = [points[0]];
        for (let i = 1; i < points.length; i++) {
            const prev = deduped[deduped.length - 1];
            const curr = points[i];
            if (prev.x !== curr.x || prev.y !== curr.y) {
                deduped.push(curr);
            }
        }

        return deduped;
    }

    /**
     * Total walking distance along the orthogonal path
     * (used for more realistic distance / time estimates).
     */
    calculatePathDistance(start, end) {
        const pathPoints = this.calculateOrthogonalPath(start, end);
        let total = 0;

        for (let i = 1; i < pathPoints.length; i++) {
            const prev = pathPoints[i - 1];
            const curr = pathPoints[i];
            const dx = curr.x - prev.x;
            const dy = curr.y - prev.y;
            total += Math.sqrt(dx * dx + dy * dy);
        }

        return total;
    }

    drawPath(start, end) {
        const svg = document.querySelector('.map-svg');
        if (!svg) return;

        // Remove existing path
        this.stopRouteAnimation();
        const existingPath = svg.querySelector('.path-line');
        if (existingPath) {
            existingPath.remove();
        }

        // Remove existing markers before drawing a new route
        const existingMarkers = svg.querySelectorAll('.marker');
        existingMarkers.forEach(m => m.remove());

        // Build an orthogonal polyline path that follows the campus grid
        const pathPoints = this.calculateOrthogonalPath(start, end);
        this.currentPathPoints = pathPoints;
        const polyline = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
        polyline.setAttribute('points', pathPoints.map(p => `${p.x},${p.y}`).join(' '));
        polyline.setAttribute('class', 'path-line');
        polyline.setAttribute('fill', 'none');
        svg.appendChild(polyline);

        // Add markers for start and end
        this.addMarker(svg, start, '🚩');
        this.addMarker(svg, end, '🏁');

        // Start animated marker moving along the path
        this.startRouteAnimation(svg, pathPoints);

        // Switch to map view to show the path
        if (window.navigationManager) {
            window.navigationManager.switchSection('map');
        }
    }

    addMarker(svg, location, icon) {
        const marker = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        marker.setAttribute('x', location.x);
        marker.setAttribute('y', location.y - 25);
        marker.setAttribute('text-anchor', 'middle');
        marker.setAttribute('font-size', '30');
        marker.setAttribute('class', 'marker');
        marker.textContent = icon;
        svg.appendChild(marker);
    }

    /**
     * Animated marker (person/car) that moves along the current route.
     * This gives a Google Maps–style navigation effect.
     */
    startRouteAnimation(svg, pathPoints) {
        if (!pathPoints || pathPoints.length < 2) return;

        // Stop any previous animation
        this.stopRouteAnimation();

        const marker = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        marker.setAttribute('class', 'marker moving-marker');

        const body = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        body.setAttribute('cx', '0');
        body.setAttribute('cy', '0');
        body.setAttribute('r', '10');
        body.setAttribute('fill', '#ff4757');
        body.setAttribute('stroke', '#ffffff');
        body.setAttribute('stroke-width', '2');
        marker.appendChild(body);

        const arrow = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        arrow.setAttribute('d', 'M -6 -6 L 16 0 L -6 6 Z');
        arrow.setAttribute('fill', '#ffffff');
        marker.appendChild(arrow);

        svg.appendChild(marker);

        this.movingMarker = marker;

        // Compute total path length in "map units" (pixels)
        let segmentLengths = [];
        let totalLength = 0;
        for (let i = 1; i < pathPoints.length; i++) {
            const dx = pathPoints[i].x - pathPoints[i - 1].x;
            const dy = pathPoints[i].y - pathPoints[i - 1].y;
            const len = Math.sqrt(dx * dx + dy * dy);
            segmentLengths.push(len);
            totalLength += len;
        }

        if (totalLength === 0) return;

        // Animation duration (ms). Adjust speed here if you want faster/slower movement.
        const pixelsPerSecond = 80; // similar scale to walking time estimate
        const durationMs = (totalLength / pixelsPerSecond) * 1000;

        const startTime = performance.now();

        const animate = (now) => {
            if (!this.movingMarker) return;

            const elapsed = now - startTime;
            const t = Math.min(elapsed / durationMs, 1); // 0 → 1
            const distanceAlong = t * totalLength;

            // Find which segment we are currently on
            let accumulated = 0;
            let segmentIndex = 0;
            while (segmentIndex < segmentLengths.length && accumulated + segmentLengths[segmentIndex] < distanceAlong) {
                accumulated += segmentLengths[segmentIndex];
                segmentIndex++;
            }

            if (segmentIndex >= segmentLengths.length) {
                // Reached end
                const last = pathPoints[pathPoints.length - 1];
                this.movingMarker.setAttribute('transform', `translate(${last.x}, ${last.y})`);
                return;
            }

            const segStart = pathPoints[segmentIndex];
            const segEnd = pathPoints[segmentIndex + 1];
            const segLen = segmentLengths[segmentIndex] || 1;
            const segT = (distanceAlong - accumulated) / segLen;

            const x = segStart.x + (segEnd.x - segStart.x) * segT;
            const y = segStart.y + (segEnd.y - segStart.y) * segT;
            const angle = Math.atan2(segEnd.y - segStart.y, segEnd.x - segStart.x) * (180 / Math.PI);

            this.movingMarker.setAttribute('transform', `translate(${x}, ${y}) rotate(${angle})`);

            if (t < 1) {
                this.movingMarkerInterval = requestAnimationFrame(animate);
            }
        };

        this.movingMarkerInterval = requestAnimationFrame(animate);
    }

    stopRouteAnimation() {
        if (this.movingMarkerInterval) {
            cancelAnimationFrame(this.movingMarkerInterval);
            this.movingMarkerInterval = null;
        }
        if (this.movingMarker) {
            this.movingMarker.remove();
            this.movingMarker = null;
        }
    }

    resetMap() {
        const svg = document.querySelector('.map-svg');
        if (svg) {
            // Remove existing path and markers
            const existingPath = svg.querySelector('.path-line');
            if (existingPath) {
                existingPath.remove();
            }
            const existingMarkers = svg.querySelectorAll('.marker');
            existingMarkers.forEach(m => m.remove());

            // Stop and clear moving marker animation
            this.stopRouteAnimation();
            this.currentPathPoints = null;
            
            // Reset walking progress
            this.resetWalkingProgress();
        }
    }

    // Walking Progress Tracking
    addWalkingProgressOverlay(svg) {
        // Progress bar container
        const progressGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        progressGroup.setAttribute('id', 'walking-progress');
        progressGroup.setAttribute('opacity', '0');

        // Progress bar background
        const progressBg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        progressBg.setAttribute('x', '50');
        progressBg.setAttribute('y', '50');
        progressBg.setAttribute('width', '200');
        progressBg.setAttribute('height', '20');
        progressBg.setAttribute('fill', 'rgba(255,255,255,0.9)');
        progressBg.setAttribute('stroke', '#1e3c72');
        progressBg.setAttribute('stroke-width', '2');
        progressBg.setAttribute('rx', '10');
        progressGroup.appendChild(progressBg);

        // Progress bar fill
        const progressFill = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        progressFill.setAttribute('id', 'progress-fill');
        progressFill.setAttribute('x', '50');
        progressFill.setAttribute('y', '50');
        progressFill.setAttribute('width', '0');
        progressFill.setAttribute('height', '20');
        progressFill.setAttribute('fill', '#28a745');
        progressFill.setAttribute('rx', '10');
        progressGroup.appendChild(progressFill);

        // Progress text
        const progressText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        progressText.setAttribute('id', 'progress-text');
        progressText.setAttribute('x', '150');
        progressText.setAttribute('y', '65');
        progressText.setAttribute('text-anchor', 'middle');
        progressText.setAttribute('font-size', '12');
        progressText.setAttribute('font-weight', '600');
        progressText.setAttribute('fill', '#1e3c72');
        progressText.textContent = '0%';
        progressGroup.appendChild(progressText);

        // Distance info
        const distanceText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        distanceText.setAttribute('id', 'distance-text');
        distanceText.setAttribute('x', '50');
        distanceText.setAttribute('y', '85');
        distanceText.setAttribute('font-size', '10');
        distanceText.setAttribute('fill', '#6c757d');
        distanceText.textContent = 'Distance: 0m / 0m';
        progressGroup.appendChild(distanceText);

        // Time info
        const timeText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        timeText.setAttribute('id', 'time-text');
        timeText.setAttribute('x', '50');
        timeText.setAttribute('y', '100');
        timeText.setAttribute('font-size', '10');
        timeText.setAttribute('fill', '#6c757d');
        timeText.textContent = 'Time: 0:00 / 0:00';
        progressGroup.appendChild(timeText);

        svg.appendChild(progressGroup);
    }

    startWalkingProgress(startLocation, endLocation) {
        this.walkingProgress.isActive = true;
        this.walkingProgress.startTime = new Date();
        this.walkingProgress.startLocation = startLocation;
        this.walkingProgress.currentLocation = startLocation;
        this.walkingProgress.totalDistance = this.calculateDistance(startLocation, endLocation);
        this.walkingProgress.coveredDistance = 0;
        this.walkingProgress.progressPercentage = 0;
        this.walkingProgress.lastKnownPosition = null;
        this.walkingProgress.isMoving = false;

        // Show progress overlay
        const progressGroup = document.querySelector('#walking-progress');
        if (progressGroup) {
            progressGroup.setAttribute('opacity', '1');
        }

        this.updateProgressDisplay();
        this.startRealTimeLocationTracking();
    }

    startRealTimeLocationTracking() {
        if (!this.walkingProgress.isActive) return;

        // Check if geolocation is supported
        if (!navigator.geolocation) {
            console.warn('Geolocation is not supported by this browser. Falling back to simulation.');
            this.startProgressSimulation();
            return;
        }

        // Request location permission and start tracking
        const options = {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        };

        this.walkingProgress.watchId = navigator.geolocation.watchPosition(
            (position) => this.handleLocationUpdate(position),
            (error) => this.handleLocationError(error),
            options
        );

        // Show permission request message
        if (window.authManager) {
            window.authManager.showNotification('Location tracking started. Please allow location access for real-time navigation.', 'info');
        }
    }

    handleLocationUpdate(position) {
        if (!this.walkingProgress.isActive) return;

        const currentPosition = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: position.timestamp
        };

        // Check if this is the first position or if user has moved significantly
        if (this.walkingProgress.lastKnownPosition) {
            const distance = this.calculateDistanceBetweenCoordinates(
                this.walkingProgress.lastKnownPosition,
                currentPosition
            );

            // Only update if user has moved more than the threshold
            if (distance >= this.walkingProgress.movementThreshold) {
                this.walkingProgress.coveredDistance += distance;
                this.walkingProgress.isMoving = true;
                
                // Update progress percentage
                this.walkingProgress.progressPercentage = Math.min(
                    (this.walkingProgress.coveredDistance / this.walkingProgress.totalDistance) * 100,
                    100
                );

                // Calculate estimated time remaining based on actual movement
                const timeElapsed = (new Date() - this.walkingProgress.startTime) / 1000;
                const averageSpeed = this.walkingProgress.coveredDistance / timeElapsed; // m/s
                const remainingDistance = this.walkingProgress.totalDistance - this.walkingProgress.coveredDistance;
                
                if (averageSpeed > 0) {
                    this.walkingProgress.estimatedTimeRemaining = remainingDistance / averageSpeed;
                }

                this.updateProgressDisplay();

                // Check if destination reached
                if (this.walkingProgress.coveredDistance >= this.walkingProgress.totalDistance) {
                    this.completeWalkingProgress();
                }
            } else {
                this.walkingProgress.isMoving = false;
            }
        }

        this.walkingProgress.lastKnownPosition = currentPosition;
    }

    handleLocationError(error) {
        console.warn('Location tracking error:', error);
        
        // Fall back to simulation if location tracking fails
        if (window.authManager) {
            window.authManager.showNotification('Location access denied. Using simulated navigation.', 'warning');
        }
        
        this.startProgressSimulation();
    }

    calculateDistanceBetweenCoordinates(pos1, pos2) {
        const R = 6371000; // Earth's radius in meters
        const dLat = this.toRadians(pos2.latitude - pos1.latitude);
        const dLon = this.toRadians(pos2.longitude - pos1.longitude);
        const lat1 = this.toRadians(pos1.latitude);
        const lat2 = this.toRadians(pos2.latitude);

        const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                Math.sin(dLon/2) * Math.sin(dLon/2) * Math.cos(lat1) * Math.cos(lat2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        const distance = R * c;

        return distance;
    }

    toRadians(degrees) {
        return degrees * (Math.PI/180);
    }

    startProgressSimulation() {
        if (!this.walkingProgress.isActive) return;

        // Fallback simulation when GPS is not available
        const interval = setInterval(() => {
            if (!this.walkingProgress.isActive) {
                clearInterval(interval);
                return;
            }

            // Only simulate if user is not moving (no GPS updates)
            if (!this.walkingProgress.isMoving) {
                // Simulate walking speed (1.4 m/s average walking speed)
                const walkingSpeed = 1.4; // meters per second
                const timeElapsed = (new Date() - this.walkingProgress.startTime) / 1000; // seconds
                this.walkingProgress.coveredDistance = Math.min(timeElapsed * walkingSpeed, this.walkingProgress.totalDistance);
                
                this.walkingProgress.progressPercentage = (this.walkingProgress.coveredDistance / this.walkingProgress.totalDistance) * 100;
                
                // Calculate estimated time remaining
                const remainingDistance = this.walkingProgress.totalDistance - this.walkingProgress.coveredDistance;
                this.walkingProgress.estimatedTimeRemaining = remainingDistance / walkingSpeed;

                this.updateProgressDisplay();

                // Check if destination reached
                if (this.walkingProgress.coveredDistance >= this.walkingProgress.totalDistance) {
                    this.completeWalkingProgress();
                    clearInterval(interval);
                }
            }
        }, 1000); // Update every second
    }

    updateProgressDisplay() {
        const progressFill = document.querySelector('#progress-fill');
        const progressText = document.querySelector('#progress-text');
        const distanceText = document.querySelector('#distance-text');
        const timeText = document.querySelector('#time-text');

        if (progressFill) {
            const progressWidth = (this.walkingProgress.progressPercentage / 100) * 200;
            progressFill.setAttribute('width', progressWidth);
        }

        if (progressText) {
            progressText.textContent = `${Math.round(this.walkingProgress.progressPercentage)}%`;
        }

        if (distanceText) {
            const movementStatus = this.walkingProgress.isMoving ? '🚶‍♂️ Moving' : '⏸️ Stationary';
            distanceText.textContent = `${movementStatus} | ${Math.round(this.walkingProgress.coveredDistance)}m / ${Math.round(this.walkingProgress.totalDistance)}m`;
        }

        if (timeText) {
            const elapsedTime = Math.floor((new Date() - this.walkingProgress.startTime) / 1000);
            const remainingTime = Math.floor(this.walkingProgress.estimatedTimeRemaining);
            const totalTime = elapsedTime + remainingTime;
            
            timeText.textContent = `Time: ${this.formatTime(elapsedTime)} / ${this.formatTime(totalTime)}`;
        }
    }

    formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }

    completeWalkingProgress() {
        this.walkingProgress.isActive = false;
        
        // Show completion message
        if (window.authManager) {
            window.authManager.showNotification('🎉 You have reached your destination!', 'success');
        }

        // Hide progress overlay after 3 seconds
        setTimeout(() => {
            const progressGroup = document.querySelector('#walking-progress');
            if (progressGroup) {
                progressGroup.setAttribute('opacity', '0');
            }
        }, 3000);
    }

    resetWalkingProgress() {
        // Stop location tracking
        if (this.walkingProgress.watchId) {
            navigator.geolocation.clearWatch(this.walkingProgress.watchId);
            this.walkingProgress.watchId = null;
        }

        this.walkingProgress.isActive = false;
        this.walkingProgress.startTime = null;
        this.walkingProgress.startLocation = null;
        this.walkingProgress.currentLocation = null;
        this.walkingProgress.totalDistance = 0;
        this.walkingProgress.coveredDistance = 0;
        this.walkingProgress.progressPercentage = 0;
        this.walkingProgress.estimatedTimeRemaining = 0;
        this.walkingProgress.lastKnownPosition = null;
        this.walkingProgress.isMoving = false;

        const progressGroup = document.querySelector('#walking-progress');
        if (progressGroup) {
            progressGroup.setAttribute('opacity', '0');
        }
    }

    pauseWalkingProgress() {
        this.walkingProgress.isActive = false;
    }

    resumeWalkingProgress() {
        if (this.walkingProgress.startTime) {
            this.walkingProgress.isActive = true;
            this.startProgressSimulation();
        }
    }
}
