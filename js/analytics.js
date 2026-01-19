// Analytics Dashboard System
class AnalyticsDashboard {
    constructor() {
        this.charts = {};
    }

    init() {
        this.initTrafficHeatmap();
        this.initPassengerFlow();
        this.initDemandForecast();
        this.initDemographics();
        this.initRevenueTrend();
    }

    initTrafficHeatmap() {
        const ctx = document.getElementById('traffic-heatmap');
        if (!ctx || typeof Chart === 'undefined') return;

        this.charts.traffic = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Safari za Kila Siku',
                    data: [1200, 1320, 1450, 1380, 1520, 1680, 1750, 1820, 1650, 1890, 2100, 2247],
                    borderColor: '#2563eb',
                    backgroundColor: 'rgba(37, 99, 235, 0.1)',
                    tension: 0.4,
                    fill: true
                }, {
                    label: 'Wastani wa Mwaka',
                    data: [1520, 1520, 1520, 1520, 1520, 1520, 1520, 1520, 1520, 1520, 1520, 1520],
                    borderColor: '#94a3b8',
                    borderDash: [5, 5],
                    fill: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                aspectRatio: 2,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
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

    initPassengerFlow() {
        const ctx = document.getElementById('passenger-flow-chart');
        if (!ctx || typeof Chart === 'undefined') return;

        this.charts.passengerFlow = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Jumapili', 'Jumatatu', 'Jumanne', 'Jumatano', 'Alhamisi', 'Ijumaa', 'Jumamosi'],
                datasets: [{
                    label: 'Abiria',
                    data: [2100, 2847, 2900, 2800, 2950, 3200, 2600],
                    backgroundColor: [
                        '#94a3b8',
                        '#2563eb',
                        '#2563eb',
                        '#2563eb',
                        '#2563eb',
                        '#dc2626',
                        '#10b981'
                    ]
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

    initDemandForecast() {
        const ctx = document.getElementById('demand-forecast-chart');
        if (!ctx || typeof Chart === 'undefined') return;

        // Past 4 weeks + forecast 4 weeks
        const labels = [];
        for (let i = -4; i <= 4; i++) {
            const date = new Date();
            date.setDate(date.getDate() + i * 7);
            labels.push(`Wiki ${i <= 0 ? Math.abs(i) + ' iliyopita' : i}`);
        }

        this.charts.forecast = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Mahitaji Halisi',
                    data: [null, null, null, null, 2847, 2900, 2800, 2950, null, null],
                    borderColor: '#2563eb',
                    backgroundColor: 'rgba(37, 99, 235, 0.1)',
                    tension: 0.4,
                    fill: true
                }, {
                    label: 'Utabiri',
                    data: [2400, 2500, 2600, 2700, null, null, null, null, 3080, 3170, 3260, 3350],
                    borderColor: '#f59e0b',
                    borderDash: [5, 5],
                    backgroundColor: 'rgba(245, 158, 11, 0.1)',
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
                        display: true,
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 2000
                    }
                }
            }
        });
    }

    initDemographics() {
        const ctx = document.getElementById('demographics-chart');
        if (!ctx || typeof Chart === 'undefined') return;

        this.charts.demographics = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Vijana (18-30)', 'Watu wa Kati (31-50)', 'Wazee (50+)'],
                datasets: [{
                    data: [45, 38, 17],
                    backgroundColor: ['#2563eb', '#10b981', '#8b5cf6']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                aspectRatio: 1.2,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    initRevenueTrend() {
        const ctx = document.getElementById('revenue-trend-chart');
        if (!ctx || typeof Chart === 'undefined') return;

        this.charts.revenue = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Mapato (KSh M)',
                    data: [8.2, 8.9, 9.1, 9.5, 9.8, 10.2],
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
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
                        beginAtZero: false,
                        min: 7,
                        ticks: {
                            callback: function(value) {
                                return 'KSh ' + value + 'M';
                            }
                        }
                    }
                }
            }
        });
    }
}

window.AnalyticsDashboard = AnalyticsDashboard;
