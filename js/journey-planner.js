// Journey Planner System
class JourneyPlanner {
    constructor() {
        this.routes = this.initializeRoutes();
    }

    initializeRoutes() {
        return {
            'Nairobi CBD': {
                'Kikuyu': { direct: true, time: 35, cost: 150 },
                'Westlands': { direct: true, time: 20, cost: 100 },
                'Thika': { via: 'Westlands', totalTime: 60, totalCost: 200 },
                'Kangemi': { via: 'Westlands', totalTime: 30, totalCost: 120 }
            },
            'Westlands': {
                'Thika': { direct: true, time: 30, cost: 200 },
                'Nairobi CBD': { direct: true, time: 20, cost: 100 },
                'Kikuyu': { via: 'Nairobi CBD', totalTime: 55, totalCost: 250 }
            }
        };
    }

    searchJourney(from, to) {
        const resultsContainer = document.getElementById('journey-results');
        const exampleResults = document.getElementById('example-results');
        
        if (exampleResults) {
            exampleResults.style.display = 'none';
        }

        if (!resultsContainer) return;

        resultsContainer.innerHTML = '';

        // Get journey options
        const options = this.calculateJourney(from, to);
        
        if (options.length === 0) {
            resultsContainer.innerHTML = `
                <div class="modern-card p-8 text-center">
                    <i data-feather="alert-circle" class="w-16 h-16 text-gray-400 mx-auto mb-4"></i>
                    <p class="section-title text-xl mb-2">Hakuna Njia Zilizopatikana</p>
                    <p class="swahili-text text-gray-600">
                        Tafadhali jaribu mchanganyiko mwingine wa maeneo.
                    </p>
                </div>
            `;
            feather.replace();
            return;
        }

        // Render options
        options.forEach((option, index) => {
            const optionCard = this.renderJourneyOption(option, index);
            resultsContainer.appendChild(optionCard);
        });

        feather.replace();
    }

    calculateJourney(from, to) {
        const options = [];

        // Check for direct route
        if (this.routes[from] && this.routes[from][to]) {
            const route = this.routes[from][to];
            if (route.direct) {
                options.push({
                    type: 'direct',
                    totalTime: route.time,
                    totalCost: route.cost,
                    legs: [{
                        type: 'walking',
                        from: from,
                        to: `${from} Stage`,
                        time: 5,
                        distance: '400m'
                    }, {
                        type: 'matatu',
                        from: from,
                        to: to,
                        time: route.time,
                        cost: route.cost,
                        vehicle: this.getVehicleNumber(from, to)
                    }, {
                        type: 'walking',
                        from: `${to} Stage`,
                        to: to,
                        time: 5,
                        distance: '300m'
                    }]
                });
            }
        }

        // Check for multi-leg routes
        // This is a simplified version - in real app, would use pathfinding algorithm
        if (from === 'Nairobi CBD' && to === 'Kikuyu') {
            options.push({
                type: 'multi-leg',
                totalTime: 65,
                totalCost: 250,
                legs: [{
                    type: 'walking',
                    from: 'Nairobi CBD',
                    to: 'Kangemi Stage',
                    time: 8,
                    distance: '600m'
                }, {
                    type: 'matatu',
                    from: 'Kangemi',
                    to: 'Kasarani',
                    time: 25,
                    cost: 100
                }, {
                    type: 'transfer',
                    location: 'Kasarani',
                    time: 5
                }, {
                    type: 'matatu',
                    from: 'Kasarani',
                    to: 'Kikuyu',
                    time: 20,
                    cost: 150
                }, {
                    type: 'walking',
                    from: 'Kikuyu Stage',
                    to: 'Kikuyu',
                    time: 7,
                    distance: '400m'
                }]
            });
        }

        // Sort by time
        options.sort((a, b) => a.totalTime - b.totalTime);
        
        return options;
    }

    renderJourneyOption(option, index) {
        const div = document.createElement('div');
        div.className = 'modern-card p-6 mb-4';

        const isRecommended = index === 0;
        const badgeText = option.type === 'direct' ? 'Njia Moja' : 'Njia Mbili';

        div.innerHTML = `
            <div class="flex items-start justify-between mb-4">
                <div>
                    <div class="flex items-center mb-2">
                        <span class="bg-${isRecommended ? 'blue' : 'purple'}-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">${index + 1}</span>
                        <h3 class="section-title text-xl font-bold">${isRecommended ? 'Njia ya Haraka' : 'Njia ya Chaguzi'}</h3>
                        ${isRecommended ? '<span class="ml-3 bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold">Iliyopendekezwa</span>' : ''}
                        <span class="ml-3 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-bold">${badgeText}</span>
                    </div>
                    <p class="swahili-text text-gray-600">${option.type === 'direct' ? 'Njia moja ya kuweni' : 'Njia ya matatu mbili'}</p>
                </div>
                <div class="text-right">
                    <p class="section-title text-2xl font-bold text-green-600">${option.totalTime} min</p>
                    <p class="swahili-text text-sm text-gray-600">KSh ${option.totalCost}</p>
                </div>
            </div>
            ${this.renderJourneyLegs(option.legs)}
            <div class="mt-6 pt-6 border-t border-gray-200 flex justify-between items-center">
                <button onclick="bookJourney('${option.type}')" class="modern-btn px-6 py-3">
                    Chagua Njia Hii
                </button>
                <div class="flex items-center space-x-6">
                    <div class="text-center">
                        <p class="swahili-text text-xs text-gray-500">Jumla ya Muda</p>
                        <p class="section-title font-bold">${option.totalTime} min</p>
                    </div>
                    <div class="text-center">
                        <p class="swahili-text text-xs text-gray-500">Jumla ya Gharama</p>
                        <p class="section-title font-bold text-green-600">KSh ${option.totalCost}</p>
                    </div>
                </div>
            </div>
        `;

        return div;
    }

    renderJourneyLegs(legs) {
        let html = '<div class="space-y-4">';
        let time = new Date();
        time.setHours(8, 30, 0);

        legs.forEach((leg, index) => {
            const isLast = index === legs.length - 1;
            const icon = leg.type === 'walking' ? '🚶' : leg.type === 'matatu' ? '🚌' : '🔄';
            const bgColor = leg.type === 'walking' ? 'blue' : leg.type === 'matatu' ? 'green' : 'yellow';
            const startTime = this.formatTime(time);
            
            time.setMinutes(time.getMinutes() + leg.time);
            const endTime = this.formatTime(time);

            html += `
                <div class="flex items-start space-x-4">
                    <div class="flex flex-col items-center">
                        <div class="w-12 h-12 bg-${bgColor}-600 rounded-full flex items-center justify-center text-white font-bold">${icon}</div>
                        ${!isLast ? '<div class="w-1 h-8 bg-gray-300 mt-2"></div>' : ''}
                    </div>
                    <div class="flex-1 ${leg.type === 'transfer' ? 'bg-yellow-50 p-3 rounded-lg' : ''}">
                        <p class="section-title font-bold">${this.getLegDescription(leg)}</p>
                        <p class="swahili-text text-sm text-gray-600">${this.getLegDetails(leg)}</p>
                        ${leg.type === 'matatu' ? `
                            <div class="mt-2 flex items-center text-green-600">
                                <i data-feather="clock" class="w-4 h-4 mr-1"></i>
                                <span class="text-sm">${leg.time} dakika</span>
                            </div>
                            <div class="mt-1 flex items-center text-gray-600">
                                <i data-feather="dollar-sign" class="w-4 h-4 mr-1"></i>
                                <span class="text-sm">KSh ${leg.cost}</span>
                            </div>
                        ` : leg.type === 'walking' ? `
                            <div class="mt-2 flex items-center text-${bgColor}-600">
                                <i data-feather="map-pin" class="w-4 h-4 mr-1"></i>
                                <span class="text-sm">${leg.distance || 'Kutembea'}</span>
                            </div>
                        ` : ''}
                    </div>
                    <div class="text-right">
                        <p class="swahili-text text-xs text-gray-500">${startTime}</p>
                        ${leg.type === 'matatu' || leg.type === 'transfer' ? `
                            <p class="swahili-text text-xs text-gray-500">→</p>
                            <p class="swahili-text text-xs text-gray-500">${endTime}</p>
                        ` : ''}
                    </div>
                </div>
            `;
        });

        html += '</div>';
        return html;
    }

    getLegDescription(leg) {
        if (leg.type === 'walking') {
            return leg.to.includes('Stage') ? `Tembea kwa ${leg.to}` : `Tembea kwa ${leg.to}`;
        } else if (leg.type === 'matatu') {
            return `Panda Matatu ${leg.vehicle || leg.from + ' - ' + leg.to}`;
        } else if (leg.type === 'transfer') {
            return `Badilisha Matatu - ${leg.location}`;
        }
        return '';
    }

    getLegDetails(leg) {
        if (leg.type === 'walking') {
            return `${leg.time} dakika ya kutembea${leg.distance ? ' (' + leg.distance + ')' : ''}`;
        } else if (leg.type === 'matatu') {
            return `${leg.from} - ${leg.to} Route`;
        } else if (leg.type === 'transfer') {
            return `Kusubiri dakika ${leg.time}`;
        }
        return '';
    }

    getVehicleNumber(from, to) {
        const vehicles = {
            'Nairobi CBD-Kikuyu': 'KBS 123A',
            'Nairobi CBD-Westlands': 'KBS 234B',
            'Westlands-Thika': 'CITAM 456B',
            'Kangemi-Kasarani': 'MASH 789C',
            'Kasarani-Kikuyu': 'CITAM 567E'
        };
        return vehicles[`${from}-${to}`] || `${from} - ${to}`;
    }

    formatTime(date) {
        const hours = date.getHours();
        const minutes = date.getMinutes();
        const period = hours >= 12 ? 'PM' : 'AM';
        const displayHours = hours > 12 ? hours - 12 : hours === 0 ? 12 : hours;
        return `${displayHours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')} ${period}`;
    }
}

window.JourneyPlanner = JourneyPlanner;
