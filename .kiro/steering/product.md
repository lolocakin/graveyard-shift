# Product Steering — Graveyard Shift

## What it is

Graveyard Shift is a Halloween-themed night-shift companion web app, built
for the Kiroween hackathon (Skeleton Crew category). It is a small ritual
for people who work while the world sleeps: check in for the night, keep
your streak alive, and watch the countdown to dawn.

## Core features

- **One-tap daily check-in** — records today's shift in localStorage;
  same-day repeats show an "already checked in" state instead of
  duplicating.
- **Streak counter** — strictly consecutive days with a check-in, ending
  today (or yesterday if today isn't checked in yet). Gaps break the
  streak; no bridging, no mercy.
- **Countdown to dawn** — live hh:mm:ss countdown to the next 06:00 local
  time, updated every second.
- **Shift log** — past check-ins, newest first, with date and weekday.

## Principles

- **Zero dependencies, zero build.** Vanilla HTML/CSS/JS in three files
  (`index.html`, `styles.css`, `app.js`). Open the file and it runs.
- **Local days, local data.** All calendar logic uses local time (local
  midnight boundary); all data stays in the browser's localStorage.
  Nothing is uploaded anywhere.
- **Mobile-first, night-first.** Single column, large readable type, dark
  midnight gradient with a full moon; works at 360px wide. Tasteful spooky,
  never cluttered.

## Links

- Live demo: https://apps.ruguokim.com/graveyard-shift/
- Spec: `.kiro/specs/graveyard-shift/`
