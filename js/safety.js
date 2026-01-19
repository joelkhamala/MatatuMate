// Safety & Emergency Management System
let isLiveSharing = false;
let isPanicActive = false;

function activatePanicButton() {
    if (isPanicActive) return;

    // Confirm before activating
    if (!confirm('Je, unahitaji kuanzisha alarm ya dharura? Hii itaambatisha walezi wako na polisi mara moja.')) {
        return;
    }

    isPanicActive = true;

    // Hide panic button
    document.getElementById('panic-button-container').classList.add('hidden');
    
    // Show active alert
    document.getElementById('active-alert').classList.remove('hidden');

    // Trigger alerts
    alertEmergencyContacts();
    notifySACCO();
    notifyPolice();

    // Add to log
    logSafetyEvent('Alarm ya dharura imefungwa', new Date());
}

function cancelPanic() {
    if (!confirm('Je, una uhakika unataka kuzima alarm? Hakikisha uko salama kabisa.')) {
        return;
    }

    isPanicActive = false;
    document.getElementById('panic-button-container').classList.remove('hidden');
    document.getElementById('active-alert').classList.add('hidden');
    
    // Send cancellation notice
    notifyContacts('Alarm imezimwa. Mteja amesema yuko salama.');

    logSafetyEvent('Alarm imezimwa', new Date());
}

function alertEmergencyContacts() {
    const contacts = getEmergencyContacts();
    
    contacts.forEach(contact => {
        // In real app, this would send SMS/WhatsApp
        console.log(`Alerting ${contact.name} at ${contact.phone}`);
        
        // Simulate notification
        showNotification(
            `Kualika ${contact.name}`,
            `Mtu wako anahitaji msaada haraka! Tazama eneo la safari.`,
            'red'
        );
    });
}

function notifySACCO() {
    const matatu = getCurrentBooking()?.matatu || 'KBS 123A';
    const message = `Dharura: Abiria kwenye ${matatu} amepiga kitufe cha dharura. Tazama eneo la sasa.`;
    
    console.log('Notifying SACCO:', message);
    logSafetyEvent('SACCO imeambatishwa', new Date());
}

function notifyPolice() {
    const location = getUserLocation();
    const message = `MatatuMate Emergency: Abiria kwenye matatu amepiga alarm ya dharura. Eneo: ${location}`;
    
    console.log('Notifying Police:', message);
    
    // In real app, this would call emergency services API
    logSafetyEvent('Polisi wamepokea arifa', new Date());
}

function toggleLiveSharing() {
    isLiveSharing = !isLiveSharing;
    const btn = document.getElementById('sharing-btn');
    const text = document.getElementById('sharing-text');

    if (isLiveSharing) {
        btn.classList.remove('bg-blue-600');
        btn.classList.add('bg-green-600');
        text.textContent = 'Kufuatilia Kimewasha';
        
        // Start sharing location
        startLocationSharing();
        showNotification('Kufuatilia Kimewasha', 'Walezi wako wanaweza kuona eneo lako la sasa.', 'green');
    } else {
        btn.classList.remove('bg-green-600');
        btn.classList.add('bg-blue-600');
        text.textContent = 'Washa Kufuatilia';
        
        // Stop sharing
        stopLocationSharing();
        showNotification('Kufuatilia Kimezimwa', 'Kufuatilia kumezimwa.', 'blue');
    }

    logSafetyEvent(`Kufuatilia ${isLiveSharing ? 'kimewasha' : 'kimezimwa'}`, new Date());
}

function startLocationSharing() {
    // In real app, this would start GPS tracking and share with contacts
    console.log('Location sharing started');
    
    // Simulate location updates
    if (window.locationInterval) {
        clearInterval(window.locationInterval);
    }
    
    window.locationInterval = setInterval(() => {
        const location = getUserLocation();
        shareLocationWithContacts(location);
    }, 30000); // Every 30 seconds
}

function stopLocationSharing() {
    if (window.locationInterval) {
        clearInterval(window.locationInterval);
    }
    console.log('Location sharing stopped');
}

function shareLocationWithContacts(location) {
    const contacts = getEmergencyContacts();
    // In real app, send location to contacts via backend
    console.log(`Sharing location ${location} with ${contacts.length} contacts`);
}

function callEmergency() {
    window.location.href = 'tel:999';
}

function callContact(phone) {
    window.location.href = `tel:${phone}`;
}

function callDriver() {
    const driverPhone = '+254723456789';
    window.location.href = `tel:${driverPhone}`;
}

function addEmergencyContact() {
    const name = prompt('Jina la mtu wa dharura:');
    const phone = prompt('Nambari ya simu:');

    if (name && phone) {
        const contacts = getEmergencyContacts();
        contacts.push({ name, phone });
        saveEmergencyContacts(contacts);
        
        // Refresh display
        displayEmergencyContacts();
        showNotification('Maraadhi Ongezwa', `${name} ameongezwa kwenye maraadhi wa dharura.`, 'green');
    }
}

function displayEmergencyContacts() {
    const container = document.getElementById('emergency-contacts');
    const contacts = getEmergencyContacts();

    // Remove existing contacts (keep add button)
    const addButton = container.querySelector('button');
    container.innerHTML = '';

    contacts.forEach(contact => {
        const contactDiv = document.createElement('div');
        contactDiv.className = 'flex items-center justify-between p-3 bg-gray-50 rounded-lg';
        contactDiv.innerHTML = `
            <div>
                <p class="section-title font-bold">${contact.name}</p>
                <p class="swahili-text text-sm text-gray-600">${contact.phone}</p>
            </div>
            <button onclick="callContact('${contact.phone}')" class="modern-btn px-4 py-2">
                <i data-feather="phone" class="w-4 h-4"></i>
            </button>
        `;
        container.appendChild(contactDiv);
    });

    // Add button back
    const addBtn = document.createElement('button');
    addBtn.className = 'w-full modern-btn py-2';
    addBtn.onclick = addEmergencyContact;
    addBtn.innerHTML = '<i data-feather="plus" class="w-4 h-4 inline mr-2"></i> Ongeza Mtu wa Dharura';
    container.appendChild(addBtn);
    
    feather.replace();
}

function reportIssue(type) {
    const issues = {
        delay: 'Kukawia',
        comfort: 'Starehe',
        safety: 'Usalama'
    };

    const details = prompt(`Eleza zaidi kuhusu tatizo la ${issues[type]}:`);
    
    if (details) {
        // In real app, send to backend
        console.log(`Reporting ${type} issue:`, details);
        
        showNotification('Tatizo Limeripotiwa', `Tatizo lako la ${issues[type]} limeripotiwa. Tutashughulikia haraka.`, 'blue');
        logSafetyEvent(`Tatizo la ${issues[type]} limeripotiwa`, new Date());
    }
}

function getEmergencyContacts() {
    const stored = localStorage.getItem('matatumate_emergency_contacts');
    if (stored) {
        return JSON.parse(stored);
    }
    
    // Default contacts
    return [
        { name: 'Mama', phone: '+254712345678' }
    ];
}

function saveEmergencyContacts(contacts) {
    localStorage.setItem('matatumate_emergency_contacts', JSON.stringify(contacts));
}

function getCurrentBooking() {
    // Get current booking from localStorage or URL
    const bookings = JSON.parse(localStorage.getItem('matatumate_bookings') || '[]');
    return bookings.length > 0 ? bookings[bookings.length - 1] : null;
}

function getUserLocation() {
    // In real app, get from GPS
    return 'Nairobi CBD, Kenya';
}

function notifyContacts(message) {
    const contacts = getEmergencyContacts();
    contacts.forEach(contact => {
        console.log(`Notifying ${contact.name}: ${message}`);
    });
}

function logSafetyEvent(event, timestamp) {
    const logs = JSON.parse(localStorage.getItem('matatumate_safety_logs') || '[]');
    logs.unshift({
        event,
        timestamp: timestamp.toISOString(),
        time: timestamp.toLocaleTimeString('en-KE')
    });
    
    // Keep only last 50 logs
    if (logs.length > 50) {
        logs.pop();
    }
    
    localStorage.setItem('matatumate_safety_logs', JSON.stringify(logs));
}

function showNotification(title, message, type = 'blue') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 modern-card p-4 shadow-2xl z-50 animate-slide-in`;
    notification.style.animation = 'slideIn 0.3s ease-out';
    
    const bgColors = {
        red: 'bg-red-50 border-red-500',
        green: 'bg-green-50 border-green-500',
        blue: 'bg-blue-50 border-blue-500'
    };
    
    notification.className += ` ${bgColors[type] || bgColors.blue}`;
    
    notification.innerHTML = `
        <div class="flex items-start">
            <div class="flex-1">
                <p class="section-title font-bold mb-1">${title}</p>
                <p class="swahili-text text-sm">${message}</p>
            </div>
            <button onclick="this.parentElement.parentElement.remove()" class="ml-2">
                <i data-feather="x" class="w-4 h-4"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(notification);
    feather.replace();
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    displayEmergencyContacts();
    feather.replace();
});
