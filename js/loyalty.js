// Loyalty Points System
class LoyaltySystem {
    constructor() {
        this.points = this.getUserPoints();
        this.tier = this.calculateTier(this.points);
        this.rewards = this.getAvailableRewards();
    }

    init() {
        this.renderPoints();
        this.renderRewards();
        this.renderActivity();
        this.updateTierDisplay();
    }

    getUserPoints() {
        const stored = localStorage.getItem('matatumate_loyalty_points');
        if (stored) {
            return parseInt(stored);
        }
        // Default points for demo
        return 2450;
    }

    savePoints(points) {
        localStorage.setItem('matatumate_loyalty_points', points.toString());
        this.points = points;
        this.tier = this.calculateTier(points);
        this.updateTierDisplay();
    }

    calculateTier(points) {
        if (points >= 3000) return 'platinum';
        if (points >= 2000) return 'gold';
        if (points >= 1000) return 'silver';
        return 'bronze';
    }

    getTierMultiplier() {
        const multipliers = {
            bronze: 1,
            silver: 1.5,
            gold: 2,
            platinum: 3
        };
        return multipliers[this.tier] || 1;
    }

    addPoints(amount, reason) {
        const multiplier = this.getTierMultiplier();
        const totalPoints = Math.floor(amount * multiplier);
        const newTotal = this.points + totalPoints;
        
        this.savePoints(newTotal);
        this.addActivity(`+${totalPoints} alama`, reason, new Date());
        this.renderPoints();
        this.renderActivity();
        
        return totalPoints;
    }

    redeemReward(rewardId) {
        const reward = this.rewards.find(r => r.id === rewardId);
        if (!reward) return false;

        if (this.points < reward.cost) {
            alert(`Huna alama za kutosha! Unahitaji alama ${reward.cost}.`);
            return false;
        }

        if (!confirm(`Ungependa kutumia alama ${reward.cost} kwa ${reward.name}?`)) {
            return false;
        }

        const newPoints = this.points - reward.cost;
        this.savePoints(newPoints);
        this.addActivity(`-${reward.cost} alama`, `Kutumia: ${reward.name}`, new Date());
        this.renderPoints();
        this.renderActivity();

        alert(`Hongera! ${reward.name} imewasilishwa. Tutaongeza kwenye akaunti yako.`);
        return true;
    }

    renderPoints() {
        const pointsElement = document.getElementById('total-points');
        if (pointsElement) {
            pointsElement.textContent = this.points.toLocaleString();
        }

        // Update progress
        const progress = this.getProgressToNextTier();
        const progressBar = document.querySelector('.bg-gradient-to-r');
        if (progressBar) {
            progressBar.style.width = `${progress.percentage}%`;
        }
    }

    getProgressToNextTier() {
        const tiers = {
            bronze: { min: 0, max: 1000 },
            silver: { min: 1000, max: 2000 },
            gold: { min: 2000, max: 3000 },
            platinum: { min: 3000, max: Infinity }
        };

        const currentTier = tiers[this.tier];
        const progress = this.points - currentTier.min;
        const range = currentTier.max - currentTier.min;
        const percentage = range === Infinity ? 100 : (progress / range) * 100;

        return {
            percentage: Math.min(100, Math.max(0, percentage)),
            remaining: currentTier.max === Infinity ? 0 : currentTier.max - this.points
        };
    }

    updateTierDisplay() {
        const progress = this.getProgressToNextTier();
        const remainingText = document.querySelector('.swahili-text.font-bold.text-blue-600');
        if (remainingText && progress.remaining > 0) {
            remainingText.textContent = progress.remaining;
        }
    }

    getAvailableRewards() {
        return [
            {
                id: 'free-ride-1',
                name: 'Safari Moja Bure (KSh 150)',
                cost: 100,
                description: 'Safari moja bila malipo',
                category: 'rides',
                icon: '🚌'
            },
            {
                id: 'free-ride-2',
                name: 'Safari Mbili Bure (KSh 300)',
                cost: 250,
                description: 'Safari mbili bila malipo',
                category: 'rides',
                icon: '🚌'
            },
            {
                id: 'airtime-100',
                name: 'Airtime KSh 100',
                cost: 150,
                description: 'Airtime ya SIMU',
                category: 'mobile',
                icon: '📱'
            },
            {
                id: 'airtime-500',
                name: 'Airtime KSh 500',
                cost: 700,
                description: 'Airtime ya SIMU',
                category: 'mobile',
                icon: '📱'
            },
            {
                id: 'discount-10',
                name: 'Punguzo 10% (Mwezi 1)',
                cost: 500,
                description: 'Punguzo kwa safari zote',
                category: 'discounts',
                icon: '🎫'
            },
            {
                id: 'vip-pass',
                name: 'VIP Pass (Mwezi 1)',
                cost: 1000,
                description: 'Huduma ya kipaumbele na viti bora',
                category: 'vip',
                icon: '⭐'
            }
        ];
    }

    renderRewards() {
        const container = document.getElementById('rewards-grid');
        if (!container) return;

        container.innerHTML = '';

        this.rewards.forEach(reward => {
            const canAfford = this.points >= reward.cost;
            const card = document.createElement('div');
            card.className = `modern-card p-4 ${canAfford ? 'hover:shadow-lg cursor-pointer' : 'opacity-60'}`;
            
            card.innerHTML = `
                <div class="text-center">
                    <div class="text-4xl mb-3">${reward.icon}</div>
                    <h3 class="section-title font-bold mb-1">${reward.name}</h3>
                    <p class="swahili-text text-sm text-gray-600 mb-3">${reward.description}</p>
                    <div class="flex items-center justify-center mb-3">
                        <span class="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-bold">
                            ${reward.cost} alama
                        </span>
                    </div>
                    <button 
                        onclick="redeemReward('${reward.id}')"
                        class="modern-btn w-full py-2 text-sm ${!canAfford ? 'opacity-50 cursor-not-allowed' : ''}"
                        ${!canAfford ? 'disabled' : ''}
                    >
                        ${canAfford ? 'Tumia Alama' : 'Alama Zisitosha'}
                    </button>
                </div>
            `;

            container.appendChild(card);
        });
    }

    addActivity(points, reason, date) {
        const activities = this.getActivities();
        activities.unshift({
            points,
            reason,
            date: date.toISOString(),
            time: date.toLocaleTimeString('en-KE')
        });

        // Keep only last 20 activities
        if (activities.length > 20) {
            activities.pop();
        }

        localStorage.setItem('matatumate_loyalty_activity', JSON.stringify(activities));
    }

    getActivities() {
        const stored = localStorage.getItem('matatumate_loyalty_activity');
        if (stored) {
            return JSON.parse(stored);
        }

        // Default activities for demo
        return [
            { points: '+20', reason: 'Safari: CBD - Kikuyu', date: new Date().toISOString(), time: new Date().toLocaleTimeString('en-KE') },
            { points: '+5', reason: 'Kuonyesha maoni', date: new Date(Date.now() - 86400000).toISOString(), time: new Date(Date.now() - 86400000).toLocaleTimeString('en-KE') },
            { points: '+20', reason: 'Safari: Westlands - Thika', date: new Date(Date.now() - 2*86400000).toISOString(), time: new Date(Date.now() - 2*86400000).toLocaleTimeString('en-KE') },
            { points: '+20', reason: 'Safari: Eastleigh - Rongai', date: new Date(Date.now() - 3*86400000).toISOString(), time: new Date(Date.now() - 3*86400000).toLocaleTimeString('en-KE') }
        ];
    }

    renderActivity() {
        const container = document.getElementById('activity-log');
        if (!container) return;

        const activities = this.getActivities();
        container.innerHTML = '';

        if (activities.length === 0) {
            container.innerHTML = '<p class="swahili-text text-gray-500 text-center py-8">Hakuna shughuli bado</p>';
            return;
        }

        activities.forEach(activity => {
            const isPositive = activity.points.startsWith('+');
            const item = document.createElement('div');
            item.className = 'flex items-center justify-between p-3 bg-gray-50 rounded-lg';
            item.innerHTML = `
                <div class="flex items-center space-x-3">
                    <div class="w-10 h-10 ${isPositive ? 'bg-green-100' : 'bg-red-100'} rounded-full flex items-center justify-center">
                        <span class="${isPositive ? 'text-green-600' : 'text-red-600'} font-bold">${isPositive ? '+' : ''}${activity.points.includes(' ') ? activity.points.split(' ')[0] : activity.points}</span>
                    </div>
                    <div>
                        <p class="section-title text-sm font-bold">${activity.reason}</p>
                        <p class="swahili-text text-xs text-gray-500">${activity.time}</p>
                    </div>
                </div>
                <span class="${isPositive ? 'text-green-600' : 'text-red-600'} font-bold">
                    ${activity.points}
                </span>
            `;
            container.appendChild(item);
        });
    }
}

// Global functions
function redeemReward(rewardId) {
    if (window.loyalty) {
        window.loyalty.redeemReward(rewardId);
    }
}

window.LoyaltySystem = LoyaltySystem;
