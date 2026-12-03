# Implementation Plan

## Overview

Build Graveyard Shift as a dependency-free vanilla HTML/CSS/JS single-page
app per the requirements and design docs, then harden it through two defect
fix rounds found in review.

## Tasks

- [x] 1. Scaffold the three-file app
  - Create `index.html`, `styles.css`, `app.js` with the midnight theme,
    full moon, and single-column mobile layout
  - _Requirements: 5.1, 5.2, 5.3_

- [x] 2. Implement daily check-in with localStorage persistence
  - One-tap button records today's local date; same-day repeat shows the
    "already checked in" state without duplicating
  - _Requirements: 1.1, 1.2_

- [x] 3. Implement the streak counter
  - Consecutive-day streak computed from stored dates, displayed
    prominently
  - _Requirements: 2.1, 2.2, 2.3_

- [x] 4. Implement the countdown to dawn
  - Live `hh:mm:ss` countdown, one-second updates, to the next 06:00 local
  - _Requirements: 3.1, 3.2_

- [x] 5. Implement the shift log
  - Past check-ins newest first, with date and weekday
  - _Requirements: 4.1_

- [x] 6. Write the README
  - What the app is, how to run it (open `index.html`), feature list
  - _Requirements: 5.3_

- [x] 7. Fix round 1 — timezone, streak bridging, missing accents
  - Replace all UTC date derivations (`toISOString()`) with local-date
    formatting so the day boundary is local midnight
  - Stop the streak counter from bridging one-day gaps
  - Restore the pumpkin/ghost accent elements and the h1 pumpkin
  - _Requirements: 1.3, 2.2, 5.1_

- [x] 8. Fix round 2 — streak walk stall
  - Replace the streak loop with a Set-based day-by-day backward walk using
    local date arithmetic (the old loop rebuilt the cursor from the
    expected date itself and stalled)
  - _Requirements: 2.2, 2.3_

- [x] 9. Polish pass (2026-12-03)
  - Real moon phase and time-of-day greeting, streak milestones and stats,
    night progress bar, starfield, reduced-motion support
  - 12/12 shim tests pass; deployed to apps.ruguokim.com/graveyard-shift/
