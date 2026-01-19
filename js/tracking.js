// Real-Time Tracking System
class TrackingSystem {
    constructor() {
        this.vehiclePosition = { x: 50, y: 300 };
        this.userPosition = { x: 250, y: 200 };
        this.startTime = Date.now();
        this.totalDistance = 15000; // 15km in meters
        this.distanceTraveled = 0;
        this.eta = 720; // 12 minutes in seconds
        this.speed = 45; // km/h
        this.capacity = { taken: 12, total: 30 };
        this.updateInterval = null;
        this.canvas = null;
        this.ctx = null;
        this.notificationQueue = [];
    }

    init() {
        this.canvas = document.getElementById('map-canvas');
        if (this.canvas) {
            this.ctx = this.canvas.getContext('2d');
            this.setupCanvas();
            this.startTracking();
            this.setupNotifications();
            this.generateQRCode();
        }
    }

    setupCanvas() {
        const rect = this.canvas.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
        this.drawMap();
    }

    drawMap() {
        if (!this.ctx) return;
        
        const ctx = this.ctx;
        const width = this.canvas.width;
        const height = this.canvas.height;

        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Draw background gradient
        const gradient = ctx.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, '#e0f2fe');
        gradient.addColorStop(1, '#bfdbfe');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);

        // Draw roads
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(50, height / 2);
        ctx.lineTo(width - 50, height / 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(width / 2, 50);
        ctx.lineTo(width / 2, height - 50);
        ctx.stroke();

        // Draw buildings
        const buildings = [
            { x: 100, y: 100, w: 60, h: 80 },
            { x: 200, y: 50, w: 60, h: 80 },
            { x: width - 150, y: 150, w: 60, h: 80 },
            { x: width - 200, y: height - 150, w: 60, h: 80 }
        ];

        ctx.fillStyle = '#cbd5e1';
        buildings.forEach(building => {
            ctx.fillRect(building.x, building.y, building.w, building.h);
            // Windows
            ctx.fillStyle = '#94a3b8';
            for (let i = 0; i < 2; i++) {
                for (let j = 0; j < 3; j++) {
                    ctx.fillRect(
                        building.x + 10 + i * 25,
                        building.y + 10 + j * 20,
                        15,
                        15
                    );
                }
            }
            ctx.fillStyle = '#cbd5e1';
        });

        // Draw user position
        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.arc(this.userPosition.x, this.userPosition.y, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(this.userPosition.x, this.userPosition.y, 6, 0, Math.PI * 2);
        ctx.fill();

        // Draw vehicle position
        const vehicleX = this.vehiclePosition.x;
        const vehicleY = this.vehiclePosition.y;
        ctx.fillStyle = '#2563eb';
        ctx.fillRect(vehicleX - 15, vehicleY - 10, 30, 20);
        ctx.fillStyle = '#1e40af';
        ctx.fillRect(vehicleX - 10, vehicleY - 8, 20, 16);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(vehicleX - 5, vehicleY - 5, 10, 10);

        // Draw route line
        ctx.strokeStyle = '#3b82f6';
        ctx.lineWidth = 4;
        ctx.setLineDash([10, 5]);
        ctx.beginPath();
        ctx.moveTo(this.userPosition.x, this.userPosition.y);
        ctx.lineTo(vehicleX, vehicleY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Update vehicle marker position
        const marker = document.getElementById('vehicle-marker');
        if (marker) {
            marker.style.left = (vehicleX - 24) + 'px';
            marker.style.top = (vehicleY - 40) + 'px';
        }
    }

    startTracking() {
        this.updateInterval = setInterval(() => {
            this.updatePosition();
            this.updateStats();
            this.drawMap();
            this.checkNotifications();
        }, 1000);

        // Resize handler
        window.addEventListener('resize', () => {
            this.setupCanvas();
        });
    }

    updatePosition() {
        // Simulate vehicle movement towards user
        const dx = this.userPosition.x - this.vehiclePosition.x;
        const dy = this.userPosition.y - this.vehiclePosition.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > 5) {
            const moveX = (dx / distance) * 2;
            const moveY = (dy / distance) * 2;
            this.vehiclePosition.x += moveX;
            this.vehiclePosition.y += moveY;
            this.distanceTraveled += (this.speed * 1000) / 3600; // Convert km/h to m/s
        }
    }

    updateStats() {
        // Update ETA
        const remainingDistance = this.totalDistance - this.distanceTraveled;
        const remainingTime = (remainingDistance / 1000) / (this.speed / 60); // minutes
        this.eta = Math.max(0, Math.ceil(remainingTime));
        
        // Update distance
        const distanceKm = (this.totalDistance - this.distanceTraveled) / 1000;
        
        // Update capacity (simulate some randomness)
        if (Math.random() > 0.95 && this.capacity.taken < this.capacity.total) {
            this.capacity.taken++;
        }

        // Update UI
        document.getElementById('eta').textContent = `${this.eta} min`;
        document.getElementById('distance').textContent = `${distanceKm.toFixed(1)} km`;
        document.getElementById('speed').textContent = `${this.speed} km/h`;
        document.getElementById('capacity').textContent = `${this.capacity.taken}/${this.capacity.total}`;

        // Add update log
        this.addUpdateLog(`Updated: ${this.eta} min remaining, ${this.capacity.taken}/${this.capacity.total} seats`);
    }

    setupNotifications() {
        // Schedule notifications
        setTimeout(() => {
            this.showNotification('Arifa ya Kukaribisha', 'Matatu yako inakaribia! Inafika kwenye dakika 5.');
        }, 30000); // 30 seconds for demo

        setTimeout(() => {
            this.showNotification('Jaza Nguvu', 'Matatu yako ina viti 5 vimebaki. Hakikisha uko tayari!');
        }, 60000);
    }

    checkNotifications() {
        // Check if ETA is 5 minutes
        if (this.eta === 5 && this.notificationQueue.indexOf('5min') === -1) {
            this.showNotification('Matatu Yako Inakaribia!', `Matatu yako inafika kwenye dakika ${this.eta}. Tayarisha!`);
            this.notificationQueue.push('5min');
        }

        // Check if arrived
        if (this.eta === 0 && this.notificationQueue.indexOf('arrived') === -1) {
            this.showNotification('Matatu Imefika!', 'Matatu yako imefika eneo lako. Tafadhali panda haraka!');
            this.notificationQueue.push('arrived');
        }
    }

    showNotification(title, message) {
        const alert = document.getElementById('notification-alert');
        const alertTitle = document.getElementById('notification-title');
        const alertMessage = document.getElementById('notification-message');

        if (alert && alertTitle && alertMessage) {
            alertTitle.textContent = title;
            alertMessage.textContent = message;
            alert.classList.remove('hidden');

            // Auto-hide after 5 seconds
            setTimeout(() => {
                this.dismissNotification();
            }, 5000);

            // Add to log
            this.addUpdateLog(`📢 ${title}: ${message}`);
        }
    }

    dismissNotification() {
        const alert = document.getElementById('notification-alert');
        if (alert) {
            alert.classList.add('hidden');
        }
    }

    addUpdateLog(message) {
        const log = document.getElementById('updates-log');
        if (log) {
            const time = new Date().toLocaleTimeString('en-KE');
            const logEntry = document.createElement('div');
            logEntry.className = 'flex items-start space-x-2 text-sm';
            logEntry.innerHTML = `
                <span class="text-gray-400">${time}</span>
                <span class="swahili-text text-gray-700">${message}</span>
            `;
            log.insertBefore(logEntry, log.firstChild);

            // Keep only last 10 entries
            while (log.children.length > 10) {
                log.removeChild(log.lastChild);
            }
        }
    }

    generateQRCode() {
        const bookingData = {
            id: Date.now().toString(),
            matatu: 'KBS 123A',
            route: 'Nairobi CBD - Kikuyu',
            seat: '12',
            date: new Date().toLocaleDateString('en-KE'),
            user: localStorage.getItem('matatumate_user') ? JSON.parse(localStorage.getItem('matatumate_user')).name : 'Guest'
        };

        const qrData = JSON.stringify(bookingData);
        
        // Use QRCode.js library
        setTimeout(() => {
            const qrContainer = document.getElementById('qrcode');
            if (qrContainer && typeof QRCode !== 'undefined') {
                qrContainer.innerHTML = '';
                new QRCode(qrContainer, {
                    text: qrData,
                    width: 200,
                    height: 200,
                    colorDark: '#000000',
                    colorLight: '#ffffff',
                    correctLevel: QRCode.CorrectLevel.H
                });
                
                // Update ticket info
                document.getElementById('ticket-matatu').textContent = bookingData.matatu;
                document.getElementById('ticket-route').textContent = bookingData.route;
                document.getElementById('ticket-seat').textContent = `Kiti #${bookingData.seat}`;
                document.getElementById('ticket-date').textContent = `Tarehe: ${bookingData.date}`;
            }
        }, 100);
    }

    stop() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
        }
    }
}

// Global functions
function centerMap() {
    if (typeof TrackingSystem !== 'undefined' && window.trackingInstance) {
        window.trackingInstance.setupCanvas();
    }
    showNotification('Success', 'Ramani imeonyesha eneo lako');
}

function shareLocation() {
    const url = window.location.href;
    if (navigator.share) {
        navigator.share({
            title: 'Safari Yangu ya Matatu',
            text: `Ninafuatilia matatu yangu kwa MatatuMate. Tazama eneo la sasa!`,
            url: url
        });
    } else {
        navigator.clipboard.writeText(url);
        alert('Kiungo kimeigwa kwenye clipboard!');
    }
}

function showTicket() {
    const modal = document.getElementById('ticket-modal');
    if (modal) {
        modal.classList.remove('hidden');
    }
}

function closeTicket() {
    const modal = document.getElementById('ticket-modal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

function showNotification(title, message) {
    if (window.trackingInstance) {
        window.trackingInstance.showNotification(title, message);
    }
}

function dismissNotification() {
    if (window.trackingInstance) {
        window.trackingInstance.dismissNotification();
    }
}

// Initialize
window.TrackingSystem = TrackingSystem;
document.addEventListener('DOMContentLoaded', () => {
    window.trackingInstance = new TrackingSystem();
    window.trackingInstance.init();
});
