// Fleet Management Dashboard
class FleetDashboard {
    constructor() {
        this.vehicles = [];
        this.charts = {};
        this.updateInterval = null;
    }

    init() {
        this.loadFleetData();
        this.initCharts();
        this.renderFleetMap();
        this.renderVehicleTable();
        this.renderMaintenanceAlerts();
        this.startRealTimeUpdates();
        
        // Setup filter
        document.getElementById('status-filter')?.addEventListener('change', (e) => {
            this.filterVehicles(e.target.value);
        });
    }

    loadFleetData() {
        // Simulated fleet data
        this.vehicles = [
            { id: '001', number: 'KBS 123A', driver: 'David Mwangi', route: 'CBD - Kikuyu', status: 'active', capacity: '24/30', revenue: 'KSh 15,600', position: { x: 150, y: 150 } },
            { id: '002', number: 'CITAM 456B', driver: 'John Kamau', route: 'Westlands - Thika', status: 'active', capacity: '18/28', revenue: 'KSh 22,400', position: { x: 300, y: 200 } },
            { id: '003', number: 'MASH 789C', driver: 'Peter Kariuki', route: 'Eastleigh - Rongai', status: 'active', capacity: '12/32', revenue: 'KSh 8,900', position: { x: 450, y: 120 } },
            { id: '004', number: 'KBS 234D', driver: 'James Ochieng', route: 'CBD - Kikuyu', status: 'idle', capacity: '0/30', revenue: 'KSh 0', position: { x: 200, y: 300 } },
            { id: '005', number: 'CITAM 567E', driver: 'Michael Njoroge', route: 'Kangemi - Kasarani', status: 'maintenance', capacity: '0/28', revenue: 'KSh 0', position: { x: 100, y: 250 } },
            { id: '006', number: 'MASH 890F', driver: 'Robert Mwangi', route: 'CBD - Kiambu', status: 'active', capacity: '30/30', revenue: 'KSh 18,000', position: { x: 350, y: 180 } }
        ];
    }

    initCharts() {
        // Revenue Chart
        const revenueCtx = document.getElementById('revenue-chart');
        if (revenueCtx && typeof Chart !== 'undefined') {
            this.charts.revenue = new Chart(revenueCtx, {
                type: 'line',
                data: {
                    labels: ['Jumatatu', 'Jumanne', 'Jumatano', 'Alhamisi', 'Ijumaa', 'Jumamosi', 'Jumapili'],
                    datasets: [{
                        label: 'Mapato (KSh)',
                        data: [280000, 310000, 295000, 342800, 298000, 320000, 275000],
                        borderColor: '#2563eb',
                        backgroundColor: 'rgba(37, 99, 235, 0.1)',
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    aspectRatio: 2,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                callback: function(value) {
                                    return 'KSh ' + (value / 1000) + 'k';
                                }
                            }
                        }
                    }
                }
            });
        }

        // Route Performance Chart
        const routeCtx = document.getElementById('route-chart');
        if (routeCtx && typeof Chart !== 'undefined') {
            this.charts.route = new Chart(routeCtx, {
                type: 'doughnut',
                data: {
                    labels: ['CBD - Kikuyu', 'Westlands - Thika', 'Eastleigh - Rongai', 'Kangemi - Kasarani', 'CBD - Kiambu'],
                    datasets: [{
                        data: [45000, 34000, 28000, 22000, 31000],
                        backgroundColor: [
                            '#2563eb',
                            '#10b981',
                            '#f59e0b',
                            '#8b5cf6',
                            '#ec4899'
                        ]
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    aspectRatio: 1.5,
                    plugins: {
                        legend: {
                            position: 'bottom'
                        }
                    }
                }
            });
        }

        // Peak Hours Chart
        const peakCtx = document.getElementById('peak-hours-chart');
        if (peakCtx && typeof Chart !== 'undefined') {
            this.charts.peakHours = new Chart(peakCtx, {
                type: 'bar',
                data: {
                    labels: ['6AM', '7AM', '8AM', '9AM', '10AM', '11AM', '12PM', '1PM', '2PM', '3PM', '4PM', '5PM', '6PM', '7PM', '8PM'],
                    datasets: [{
                        label: 'Idadi ya Abiria',
                        data: [120, 450, 890, 1247, 650, 420, 580, 856, 720, 540, 623, 890, 1450, 1892, 1100],
                        backgroundColor: function(context) {
                            const hour = context.dataIndex;
                            if (hour >= 2 && hour <= 4) return '#dc2626'; // 7-9 AM - red
                            if (hour >= 6 && hour <= 8) return '#f59e0b'; // 12-2 PM - yellow
                            if (hour >= 11 && hour <= 13) return '#dc2626'; // 5-7 PM - red
                            return '#10b981'; // Other times - green
                        }
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    aspectRatio: 2.5,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
        }
    }

    renderFleetMap() {
        const canvas = document.getElementById('fleet-canvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;

        const width = canvas.width;
        const height = canvas.height;

        // Clear
        ctx.clearRect(0, 0, width, height);

        // Draw background
        const gradient = ctx.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, '#f0f9ff');
        gradient.addColorStop(1, '#e0f2fe');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);

        // Draw roads
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 10;
        
        // Horizontal road
        ctx.beginPath();
        ctx.moveTo(0, height / 2);
        ctx.lineTo(width, height / 2);
        ctx.stroke();

        // Vertical road
        ctx.beginPath();
        ctx.moveTo(width / 2, 0);
        ctx.lineTo(width / 2, height);
        ctx.stroke();

        // Draw vehicles
        this.vehicles.forEach(vehicle => {
            const color = this.getStatusColor(vehicle.status);
            const pos = vehicle.position;

            // Vehicle icon
            ctx.fillStyle = color;
            ctx.fillRect(pos.x - 12, pos.y - 8, 24, 16);
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(pos.x - 8, pos.y - 6, 16, 12);

            // Number label
            ctx.fillStyle = '#1f2937';
            ctx.font = 'bold 10px Arial';
            ctx.fillText(vehicle.number, pos.x - 15, pos.y - 12);
        });

        // Resize handler
        window.addEventListener('resize', () => {
            this.renderFleetMap();
        });
    }

    getStatusColor(status) {
        const colors = {
            active: '#10b981',
            idle: '#f59e0b',
            maintenance: '#dc2626'
        };
        return colors[status] || '#6b7280';
    }

    renderVehicleTable() {
        const tbody = document.getElementById('vehicles-table');
        if (!tbody) return;

        tbody.innerHTML = '';

        this.vehicles.forEach(vehicle => {
            const row = document.createElement('tr');
            row.className = 'border-b border-gray-100 hover:bg-gray-50';
            
            const statusBadge = this.getStatusBadge(vehicle.status);
            const capacityColor = this.getCapacityColor(vehicle.capacity);

            row.innerHTML = `
                <td class="py-3 px-4">
                    <p class="section-title font-bold">${vehicle.number}</p>
                </td>
                <td class="py-3 px-4">
                    <p class="swahili-text">${vehicle.driver}</p>
                </td>
                <td class="py-3 px-4">
                    <p class="swahili-text text-sm">${vehicle.route}</p>
                </td>
                <td class="py-3 px-4">
                    ${statusBadge}
                </td>
                <td class="py-3 px-4">
                    <p class="swahili-text ${capacityColor} font-bold">${vehicle.capacity}</p>
                </td>
                <td class="py-3 px-4">
                    <p class="section-title text-green-600 font-bold">${vehicle.revenue}</p>
                </td>
                <td class="py-3 px-4">
                    <div class="flex gap-2">
                        <button onclick="viewVehicle('${vehicle.id}')" class="text-blue-600 hover:text-blue-800" title="Angalia">
                            <i data-feather="eye" class="w-4 h-4"></i>
                        </button>
                        <button onclick="editVehicle('${vehicle.id}')" class="text-green-600 hover:text-green-800" title="Hariri">
                            <i data-feather="edit" class="w-4 h-4"></i>
                        </button>
                    </div>
                </td>
            `;

            tbody.appendChild(row);
        });

        feather.replace();
    }

    getStatusBadge(status) {
        const badges = {
            active: '<span class="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-bold">Zinazofanya Kazi</span>',
            idle: '<span class="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-bold">Zisizoendelea</span>',
            maintenance: '<span class="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-bold">Matengenezo</span>'
        };
        return badges[status] || badges.idle;
    }

    getCapacityColor(capacity) {
        const [taken, total] = capacity.split('/').map(Number);
        const percentage = (taken / total) * 100;
        
        if (percentage >= 90) return 'text-green-600';
        if (percentage >= 70) return 'text-blue-600';
        if (percentage >= 50) return 'text-yellow-600';
        return 'text-gray-600';
    }

    renderMaintenanceAlerts() {
        const container = document.getElementById('maintenance-alerts');
        if (!container) return;

        const alerts = [
            { vehicle: 'CITAM 567E', issue: 'Service Due', days: 5, priority: 'high' },
            { vehicle: 'KBS 234D', issue: 'Tire Replacement', days: 12, priority: 'medium' },
            { vehicle: 'MASH 789C', issue: 'Oil Change', days: 18, priority: 'low' }
        ];

        container.innerHTML = '';

        alerts.forEach(alert => {
            const alertDiv = document.createElement('div');
            const priorityColor = alert.priority === 'high' ? 'red' : alert.priority === 'medium' ? 'yellow' : 'blue';
            
            alertDiv.className = `flex items-center justify-between p-4 bg-${priorityColor}-50 border-l-4 border-${priorityColor}-500 rounded-lg`;
            alertDiv.innerHTML = `
                <div class="flex-1">
                    <p class="section-title font-bold">${alert.vehicle}</p>
                    <p class="swahili-text text-sm text-gray-600">${alert.issue}</p>
                    <p class="swahili-text text-xs text-gray-500 mt-1">Siku ${alert.days} zimebaki</p>
                </div>
                <button onclick="scheduleMaintenance('${alert.vehicle}')" class="modern-btn px-4 py-2 text-sm">
                    Panga Matengenezo
                </button>
            `;

            container.appendChild(alertDiv);
        });
    }

    filterVehicles(status) {
        if (status === 'all') {
            this.renderVehicleTable();
            return;
        }

        const filtered = this.vehicles.filter(v => v.status === status);
        const tbody = document.getElementById('vehicles-table');
        
        if (!tbody) return;
        tbody.innerHTML = '';

        filtered.forEach(vehicle => {
            const row = document.createElement('tr');
            row.className = 'border-b border-gray-100 hover:bg-gray-50';
            
            const statusBadge = this.getStatusBadge(vehicle.status);
            const capacityColor = this.getCapacityColor(vehicle.capacity);

            row.innerHTML = `
                <td class="py-3 px-4">
                    <p class="section-title font-bold">${vehicle.number}</p>
                </td>
                <td class="py-3 px-4">
                    <p class="swahili-text">${vehicle.driver}</p>
                </td>
                <td class="py-3 px-4">
                    <p class="swahili-text text-sm">${vehicle.route}</p>
                </td>
                <td class="py-3 px-4">
                    ${statusBadge}
                </td>
                <td class="py-3 px-4">
                    <p class="swahili-text ${capacityColor} font-bold">${vehicle.capacity}</p>
                </td>
                <td class="py-3 px-4">
                    <p class="section-title text-green-600 font-bold">${vehicle.revenue}</p>
                </td>
                <td class="py-3 px-4">
                    <div class="flex gap-2">
                        <button onclick="viewVehicle('${vehicle.id}')" class="text-blue-600 hover:text-blue-800">
                            <i data-feather="eye" class="w-4 h-4"></i>
                        </button>
                        <button onclick="editVehicle('${vehicle.id}')" class="text-green-600 hover:text-green-800">
                            <i data-feather="edit" class="w-4 h-4"></i>
                        </button>
                    </div>
                </td>
            `;

            tbody.appendChild(row);
        });

        feather.replace();
    }

    startRealTimeUpdates() {
        this.updateInterval = setInterval(() => {
            this.updateMetrics();
            this.updateVehiclePositions();
        }, 5000); // Update every 5 seconds
    }

    updateMetrics() {
        // Simulate real-time metric updates
        const totalFleet = this.vehicles.length;
        const activeCount = this.vehicles.filter(v => v.status === 'active').length;
        
        // Update UI
        document.getElementById('total-fleet').textContent = totalFleet;
        
        // Update revenue (simulate small variations)
        const baseRevenue = 342800;
        const variation = Math.floor(Math.random() * 5000) - 2500;
        const newRevenue = baseRevenue + variation;
        document.getElementById('daily-revenue').textContent = `KSh ${newRevenue.toLocaleString()}`;

        // Update passengers
        const basePassengers = 2847;
        const passengerVariation = Math.floor(Math.random() * 20) - 10;
        document.getElementById('daily-passengers').textContent = (basePassengers + passengerVariation).toLocaleString();

        // Update utilization
        const utilization = (activeCount / totalFleet * 100).toFixed(1);
        document.getElementById('utilization').textContent = `${utilization}%`;
    }

    updateVehiclePositions() {
        // Simulate slight position changes
        this.vehicles.forEach(vehicle => {
            if (vehicle.status === 'active') {
                vehicle.position.x += (Math.random() - 0.5) * 5;
                vehicle.position.y += (Math.random() - 0.5) * 5;
                
                // Keep within bounds
                vehicle.position.x = Math.max(50, Math.min(750, vehicle.position.x));
                vehicle.position.y = Math.max(50, Math.min(350, vehicle.position.y));
            }
        });

        this.renderFleetMap();
    }
}

// Global functions
function refreshFleet() {
    if (window.fleetDashboard) {
        window.fleetDashboard.loadFleetData();
        window.fleetDashboard.renderVehicleTable();
        window.fleetDashboard.renderFleetMap();
        alert('Fleet data refreshed!');
    }
}

function viewVehicle(id) {
    alert(`Viewing vehicle details for ID: ${id}`);
    // In real app, navigate to vehicle detail page
}

function editVehicle(id) {
    alert(`Editing vehicle ${id}`);
    // In real app, open edit modal
}

function addVehicle() {
    alert('Add new vehicle form will open here');
    // In real app, open add vehicle modal
}

function scheduleMaintenance(vehicle) {
    const date = prompt(`Schedule maintenance for ${vehicle} on (YYYY-MM-DD):`);
    if (date) {
        alert(`Maintenance scheduled for ${vehicle} on ${date}`);
    }
}

window.FleetDashboard = FleetDashboard;
