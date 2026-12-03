(function() {
    'use strict';

    const STORAGE_KEY = 'graveyard_shift_checkins';
    const CHECK_IN_BTN = document.getElementById('checkInBtn');
    const CHECK_IN_STATUS = document.getElementById('checkInStatus');
    const STREAK_DISPLAY = document.getElementById('streak');
    const COUNTDOWN_DISPLAY = document.getElementById('countdown');
    const SHIFT_LOG = document.getElementById('shiftLog');
    // Optional elements (present in the polished markup; guarded so the
    // core app still runs if they are missing)
    const GREETING = document.getElementById('greeting');
    const MOON = document.getElementById('moon');
    const MOON_PHASE = document.getElementById('moonPhase');
    const MILESTONE = document.getElementById('milestone');
    const STATS_LINE = document.getElementById('statsLine');
    const NIGHT_PROGRESS = document.getElementById('nightProgress');
    const NIGHT_PROGRESS_LABEL = document.getElementById('nightProgressLabel');

    // Initialize the app
    function init() {
        renderGreeting();
        renderMoonPhase();
        renderStreak();
        renderShiftLog();
        startCountdown();
        updateCheckInButtonState();
    }

    // Get a date as a local string (YYYY-MM-DD)
    function dateToString(d) {
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    // Get today's date as a string (YYYY-MM-DD)
    function getTodayString() {
        return dateToString(new Date());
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
            if (typeof navigator !== 'undefined' && navigator.vibrate) {
                navigator.vibrate(50);
            }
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
            currentDate = dateToString(prevDate);
        }

        return streak;
    }

    // Calculate the longest streak ever recorded
    function calculateBestStreak() {
        const checkIns = getCheckIns().slice().sort();
        if (checkIns.length === 0) return 0;

        let best = 1;
        let run = 1;
        for (let i = 1; i < checkIns.length; i++) {
            const [y, m, d] = checkIns[i - 1].split('-').map(Number);
            const prev = new Date(y, m - 1, d);
            prev.setDate(prev.getDate() + 1);
            if (dateToString(prev) === checkIns[i]) {
                run++;
                if (run > best) best = run;
            } else {
                run = 1;
            }
        }
        return best;
    }

    // Get yesterday's date as a string (YYYY-MM-DD)
    function getYesterdayString() {
        const now = new Date();
        const yesterday = new Date(now.getTime() - 86400000);
        return dateToString(yesterday);
    }

    // Time-aware greeting for the night owl on duty
    function renderGreeting() {
        if (!GREETING) return;
        const hour = new Date().getHours();
        let text;
        if (hour >= 18) text = 'Good evening, night owl. The shift begins. 🦉';
        else if (hour >= 0 && hour < 6) text = 'Deep in the graveyard hours — hang in there. 🌌';
        else if (hour >= 6 && hour < 12) text = 'Dawn patrol done. Rest well, night owl. 😴';
        else text = 'Off duty — the night will wait for you. 🌙';
        GREETING.textContent = text;
    }

    // Approximate moon phase from the synodic cycle (29.53 days),
    // anchored on the new moon of 2000-01-06 18:14 UTC
    function renderMoonPhase() {
        if (!MOON && !MOON_PHASE) return;
        const synodic = 29.530588853;
        const known = Date.UTC(2000, 0, 6, 18, 14) / 86400000;
        const age = ((Date.now() / 86400000 - known) % synodic + synodic) % synodic;
        const phases = [
            { until: 1.85, emoji: '🌑', name: 'New Moon' },
            { until: 5.53, emoji: '🌒', name: 'Waxing Crescent' },
            { until: 9.22, emoji: '🌓', name: 'First Quarter' },
            { until: 12.91, emoji: '🌔', name: 'Waxing Gibbous' },
            { until: 16.61, emoji: '🌕', name: 'Full Moon' },
            { until: 20.30, emoji: '🌖', name: 'Waning Gibbous' },
            { until: 23.99, emoji: '🌗', name: 'Last Quarter' },
            { until: 27.68, emoji: '🌘', name: 'Waning Crescent' },
            { until: 29.54, emoji: '🌑', name: 'New Moon' }
        ];
        const phase = phases.find(p => age < p.until) || phases[0];
        if (MOON) MOON.textContent = phase.emoji;
        if (MOON_PHASE) MOON_PHASE.textContent = 'Tonight: ' + phase.name;
    }

    // Milestone encouragement for the current streak
    function milestoneText(streak) {
        if (streak <= 0) return 'No streak yet — tonight could be night one. 🦇';
        if (streak === 1) return 'First night logged. Every legend starts somewhere. 🕯️';
        if (streak < 3) return 'Back again — the graveyard likes regulars. 👻';
        if (streak < 7) return streak + ' nights running. The moon notices. 🌙';
        if (streak < 14) return 'A full week of nights! Official creature of the night. 🦇';
        if (streak < 30) return streak + ' nights — the dawn fears you now. 🌌';
        return streak + ' nights! A whole moon cycle of shifts. 🌕';
    }

    // Render the streak display (+ milestone and stats when present)
    function renderStreak() {
        const streak = calculateStreak();
        STREAK_DISPLAY.textContent = streak + (streak === 1 ? ' day' : ' days');
        if (MILESTONE) MILESTONE.textContent = milestoneText(streak);
        if (STATS_LINE) {
            const total = getCheckIns().length;
            const best = calculateBestStreak();
            STATS_LINE.textContent = total === 0
                ? ''
                : 'Total nights: ' + total + ' · Best streak: ' + best + (best === 1 ? ' day' : ' days');
        }
    }

    // Update check-in button state
    function updateCheckInButtonState() {
        const isToday = isCheckedInToday();

        if (isToday) {
            CHECK_IN_BTN.disabled = true;
            CHECK_IN_BTN.textContent = '✅ Checked In';
            CHECK_IN_STATUS.textContent = 'Shift logged — see you at dawn! 🌅';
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
        const today = getTodayString();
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
            li.className = 'shift-log-item' + (date === today ? ' today' : '');
            li.innerHTML = `
                <span class="shift-date">${date}${date === today ? ' · tonight' : ''}</span>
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

    // How far through the current "night" (06:00 → 06:00) we are, 0..1
    function nightProgress() {
        const now = new Date();
        const next = getNextDawn();
        const prev = new Date(next);
        prev.setDate(prev.getDate() - 1);
        return (now.getTime() - prev.getTime()) / (next.getTime() - prev.getTime());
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

            if (NIGHT_PROGRESS && NIGHT_PROGRESS.style) {
                const pct = Math.round(nightProgress() * 100);
                NIGHT_PROGRESS.style.width = pct + '%';
                if (NIGHT_PROGRESS_LABEL) {
                    NIGHT_PROGRESS_LABEL.textContent = pct + '% of the night is behind you';
                }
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
