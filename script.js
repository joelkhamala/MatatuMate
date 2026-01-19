// Shared JavaScript across all pages
document.addEventListener('DOMContentLoaded', () => {
    console.log('MatatuMate app loaded');
    
    // Initialize any shared functionality here
});

// Seat selection functionality would be implemented on the booking page
function initializeSeatSelection() {
    // This would be called on the booking page
    console.log('Initializing seat selection');
}

// API functions
async function fetchMatatus(route) {
    try {
        // In a real app, this would fetch from your backend API
        console.log(`Fetching matatus for route: ${route}`);
        // return await fetch('/api/matatus?route=' + route);
    } catch (error) {
        console.error('Error fetching matatus:', error);
    }
}

// Payment simulation helper (swap with real API later)
async function simulatePayment(amount, method) {
    console.log(`Simulating payment of ${amount} via ${method}`);
    await new Promise(r => setTimeout(r, 1200));
    return { success: true, reference: `PAY-${Date.now()}` };
}

// Placeholder for integrating a real payment provider
async function initiateRealPayment(amount, method, metadata = {}) {
    // TODO: integrate M-Pesa STK push or card provider here
    // Return the same shape as simulatePayment
    console.warn('initiateRealPayment not implemented; falling back to simulatePayment');
    return simulatePayment(amount, method);
}

async function simulateRefund(amount, method, reference) {
    console.log(`Simulating refund of ${amount} via ${method} for ${reference}`);
    await new Promise(r => setTimeout(r, 800));
    return { success: true, reference: `REF-${Date.now()}` };
}

function saveBookingRecord(record) {
    const allBookings = JSON.parse(localStorage.getItem('matatumate_bookings') || '[]');
    allBookings.push(record);
    localStorage.setItem('matatumate_bookings', JSON.stringify(allBookings));
}

function getAllBookings() {
    return JSON.parse(localStorage.getItem('matatumate_bookings') || '[]');
}

function getBookingById(id) {
    const all = getAllBookings();
    return all.find(b => b.id === id) || null;
}

function updateBookingRecord(id, updater) {
    const all = getAllBookings();
    const idx = all.findIndex(b => b.id === id);
    if (idx === -1) return null;
    const updated = { ...all[idx], ...updater };
    all[idx] = updated;
    localStorage.setItem('matatumate_bookings', JSON.stringify(all));
    return updated;
}

function getScopedKey(matatuId, dateStr) {
    return `matatumate_bookings_${matatuId}_${dateStr}`;
}

function unreserveSeats(matatuId, dateStr, seats) {
    const key = getScopedKey(matatuId, dateStr);
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    const remaining = existing.filter(s => !seats.includes(s));
    localStorage.setItem(key, JSON.stringify(remaining));
}

function isCancellable(booking, windowMs = 5 * 60 * 1000) {
    if (!booking || booking.status === 'cancelled') return false;
    const bookedAtIso = booking.payment?.at;
    if (!bookedAtIso) return false;
    const bookedAt = new Date(bookedAtIso).getTime();
    const now = Date.now();
    return now - bookedAt <= windowMs;
}

async function cancelBooking(id) {
    const booking = getBookingById(id);
    if (!booking) return { success: false, error: 'Not found' };
    if (booking.status === 'cancelled') return { success: true, booking };
    if (!isCancellable(booking)) {
        return { success: false, error: 'Cancellation window expired' };
    }
    const total = booking.seats.length * booking.farePerSeat + (booking.seats.length ? booking.bookingFee : 0);
    const refund = await simulateRefund(total, booking.payment?.method || 'mpesa', booking.payment?.reference || '');
    unreserveSeats(booking.matatu, booking.date, booking.seats);
    const updated = updateBookingRecord(id, {
        status: 'cancelled',
        refund
    });
    return { success: true, booking: updated };
}

// expose helpers globally
window.MatatuMate = {
    simulatePayment,
    initiateRealPayment,
    simulateRefund,
    saveBookingRecord,
    getAllBookings,
    getBookingById,
    updateBookingRecord,
    cancelBooking,
    getScopedKey,
    unreserveSeats,
    isCancellable
};