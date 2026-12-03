# Requirements Document

## Introduction

Graveyard Shift is a Halloween-themed night-shift companion: a mobile-first,
single-page web app for people who work through the night. It lets a night
worker check in once per day, watch their streak grow, and count down the
hours until dawn (06:00 local time). The app is pure vanilla HTML/CSS/JS with
no external dependencies and no build step, and it persists everything in the
browser's localStorage.

## Glossary

- **Check-in**: A record that the user worked a shift on a given local
  calendar day, stored as a `YYYY-MM-DD` local date string.
- **Streak**: The number of strictly consecutive calendar days with a
  check-in, ending today (or yesterday if today has no check-in yet).
- **Dawn**: The next 06:00 local time.
- **Shift Log**: The list of past check-ins, newest first.

## Requirements

### Requirement 1: Daily check-in

**User Story:** As a night-shift worker, I want to record today's shift with
a single tap, so that my attendance is captured without any friction.

#### Acceptance Criteria

1. WHEN the user taps the check-in button and no check-in exists for the
   current local day, THE App SHALL record the current local date and show a
   checked-in state.
2. WHEN the user taps the check-in button and a check-in already exists for
   the current local day, THE App SHALL show an "already checked in" state
   and SHALL NOT create a duplicate record.
3. THE App SHALL derive all calendar dates from local time (local midnight
   day boundary), never from UTC.

### Requirement 2: Streak counter

**User Story:** As a night-shift worker, I want to see how many days in a row
I have shown up, so that I stay motivated to keep the streak alive.

#### Acceptance Criteria

1. THE App SHALL display the current streak prominently on the main screen.
2. THE App SHALL count only strictly consecutive calendar days; any missing
   day SHALL break the streak.
3. IF today has no check-in yet, THE App SHALL compute the streak ending at
   yesterday, so an un-checked-in morning does not zero the streak.

### Requirement 3: Countdown to dawn

**User Story:** As a night-shift worker, I want a live countdown to the end
of the night, so that I can pace the rest of my shift.

#### Acceptance Criteria

1. THE App SHALL display a live countdown (hh:mm:ss, updated every second)
   to the next 06:00 local time.
2. WHEN the current time is past 06:00, THE App SHALL target the following
   day's 06:00.

### Requirement 4: Shift log

**User Story:** As a night-shift worker, I want to review my past check-ins,
so that I can confirm which nights I worked.

#### Acceptance Criteria

1. THE App SHALL list past check-ins newest first, each with its date and
   weekday.

### Requirement 5: Presentation

**User Story:** As a night-shift worker using my phone in the dark, I want a
readable, atmospheric interface, so that checking in feels like part of the
night rather than paperwork.

#### Acceptance Criteria

1. THE App SHALL use a dark midnight gradient background with a full moon and
   tasteful pumpkin/ghost accents.
2. THE App SHALL use a single-column mobile layout with large readable type
   that works at 360px width.
3. THE App SHALL ship as three files only — `index.html`, `styles.css`,
   `app.js` — with no external dependencies and no build step.
