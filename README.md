# Graveyard Shift

A Halloween-themed night-shift companion web app. Built as a mobile-first single-page application with pure vanilla HTML/CSS/JS—no external dependencies, no build step.

## What It Is

Graveyard Shift is designed for night-shift workers who want to track their check-ins, maintain a consecutive-day streak, and count down to dawn (6:00 AM). The app features a dark, spooky aesthetic with a full moon, ghost and pumpkin accents, and large, readable text perfect for late-night use.

## How to Run

1. Open `index.html` in any modern web browser
2. No server required—just double-click the file or drag it into your browser

Works at minimum width of 360px (mobile-friendly).

## Features

- **Big One-Tap Check-In**: Record your shift check-in with a single tap. Same-day repeat clicks show "already checked in" state to prevent duplicates.

- **Streak Counter**: Tracks consecutive days with check-ins (today or yesterday maintains the streak). Displays prominently in large golden text.

- **Countdown to Dawn**: Live countdown in HH:MM:SS format that updates every second, counting down to the next 6:00 AM local time.

- **Shift Log**: Displays past check-ins newest first, with full date and weekday name for each entry.

- **Design**:
  - Dark midnight gradient background
  - Animated full moon header
  - Floating ghost and pumpkin emoji accents
  - Large, readable typography
  - Single-column mobile layout
  - Tasteful spooky aesthetic without visual clutter

## Files

- `index.html` — Main HTML structure
- `styles.css` — All styling (dark theme, animations, responsive)
- `app.js` — All functionality (localStorage, streak calculation, countdown timer)
- `README.md` — This file