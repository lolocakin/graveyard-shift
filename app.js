(function() {
    'use strict';

    const STORAGE_KEY = 'graveyard_shift_checkins';
    const CHECK_IN_BTN = document.getElementById('checkInBtn');
    const CHECK_IN_STATUS = document.getElementById('checkInStatus');
    const STREAK_DISPLAY = document.getElementById('streak');
    const COUNTDOWN_DISPLAY = document.getElementById('countdown');
    const SHIFT_LOG = document.getElementById('shiftLog');

    // Initialize the app
    function init() {
        renderStreak();
        renderShiftLog();
        startCountdown();
        updateCheckInButtonState();
    }

    // Get today's date as a string (YYYY-MM-DD)
    function getTodayString() {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    // Get stored check-ins
    function getCheckIns() {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    }

    // Save check-ins
    function saveCheckIns(checkIns) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(checkIns));
    }

    // Check if already checked in today
    function isCheckedInToday() {
        const checkIns = getCheckIns();
        const today = getTodayString();
        return checkIns.some(date => date === today);
    }

    // Record a check-in
    function recordCheckIn() {
        const checkIns = getCheckIns();
        const today = getTodayString();
        
        if (!checkIns.some(date => date === today)) {
            checkIns.push(today);
            saveCheckIns(checkIns);
            renderStreak();
            renderShiftLog();
        }
        
        updateCheckInButtonState();
    }

    // Calculate current streak (consecutive days ending today)
    function calculateStreak() {
        const checkIns = getCheckIns();
        if (checkIns.length === 0) return 0;
        
        const checkedDates = new Set(checkIns);
        
        // Start from today or yesterday (whichever is available)
        let currentDate = getTodayString();
        if (!checkedDates.has(currentDate)) {
            currentDate = getYesterdayString();
            if (!checkedDates.has(currentDate)) {
                return 0;
            }
        }
        
        let streak = 0;
        
        // Step one calendar day backward at a time while dates exist in the Set
        while (checkedDates.has(currentDate)) {
            streak++;
            const [year, month, day] = currentDate.split('-').map(Number);
            const prevDate = new Date(year, month - 1, day);
            prevDate.setDate(prevDate.getDate() - 1);
            currentDate = `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, '0')}-${String(prevDate.getDate()).padStart(2, '0')}`;
        }
        
        return streak;
    }

    // Get yesterday's date as a string (YYYY-MM-DD)
    function getYesterdayString() {
        const now = new Date();
        const yesterday = new Date(now.getTime() - 86400000);
        const year = yesterday.getFullYear();
        const month = String(yesterday.getMonth() + 1).padStart(2, '0');
        const day = String(yesterday.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    // Render the streak display
    function renderStreak() {
        const streak = calculateStreak();
        STREAK_DISPLAY.textContent = streak + (streak === 1 ? ' day' : ' days');
    }

    // Update check-in button state
    function updateCheckInButtonState() {
        const isToday = isCheckedInToday();
        
        if (isToday) {
            CHECK_IN_BTN.disabled = true;
            CHECK_IN_BTN.textContent = '✅ Checked In';
            CHECK_IN_STATUS.textContent = 'You\'ve already checked in for today!';
            CHECK_IN_STATUS.className = 'status-message already-checked';
        } else {
            CHECK_IN_BTN.disabled = false;
            CHECK_IN_BTN.textContent = '🌙 Check In';
            CHECK_IN_STATUS.textContent = '';
            CHECK_IN_STATUS.className = 'status-message';
        }
    }

    // Render the shift log
    function renderShiftLog() {
        const checkIns = getCheckIns().sort().reverse();
        SHIFT_LOG.innerHTML = '';
        
        if (checkIns.length === 0) {
            SHIFT_LOG.innerHTML = '<li class="shift-log-item">No check-ins yet. Time to make history!</li>';
            return;
        }
        
        const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        
        checkIns.forEach(date => {
            const [year, month, day] = date.split('-');
            const dateObj = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
            const weekday = weekdays[dateObj.getDay()];
            
            const li = document.createElement('li');
            li.className = 'shift-log-item';
            li.innerHTML = `
                <span class="shift-date">${date}</span>
                <span class="shift-weekday">${weekday}</span>
            `;
            SHIFT_LOG.appendChild(li);
        });
    }

    // Calculate time until next 06:00
    function getNextDawn() {
        const now = new Date();
        const dawn = new Date(now);
        dawn.setHours(6, 0, 0, 0);
        
        // If it's past 6 AM, target tomorrow's 6 AM
        if (now.getTime() > dawn.getTime()) {
            dawn.setDate(dawn.getDate() + 1);
        }
        
        return dawn;
    }

    // Format time as HH:MM:SS
    function formatTime(ms) {
        const hours = Math.floor(ms / (1000 * 60 * 60));
        const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((ms % (1000 * 60)) / 1000);
        
        return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }

    // Start the countdown timer
    function startCountdown() {
        function updateCountdown() {
            const dawn = getNextDawn();
            const now = new Date();
            const diff = dawn.getTime() - now.getTime();
            
            if (diff > 0) {
                COUNTDOWN_DISPLAY.textContent = formatTime(diff);
            } else {
                COUNTDOWN_DISPLAY.textContent = '00:00:00';
            }
        }
        
        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    // Event listeners
    CHECK_IN_BTN.addEventListener('click', recordCheckIn);

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();