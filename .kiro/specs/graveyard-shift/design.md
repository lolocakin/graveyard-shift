# Design Document

## Overview

Graveyard Shift is a dependency-free, single-page web app. Three files make
up the whole product:

| File | Role |
| --- | --- |
| `index.html` | Structure: moon, heading, check-in button, streak display, dawn countdown, shift log, pumpkin/ghost accents |
| `styles.css` | Midnight gradient theme, large type, single-column mobile layout (works at 360px) |
| `app.js` | All behavior: check-in, streak computation, countdown ticker, log rendering, localStorage persistence |

There is no build step and no network access at runtime; opening
`index.html` in a browser is the entire deployment.

## Architecture

`app.js` is organized as small pure functions over a single persisted array,
plus a thin DOM layer:

- **Persistence**: check-ins live in localStorage under one key as an array
  of local date strings (`YYYY-MM-DD`). The array is the single source of
  truth; every render derives from it.
- **Date handling**: all date strings are produced by local-date formatting
  (`getFullYear()` / `getMonth()` / `getDate()`, zero-padded). UTC conversion
  (`toISOString()`) is never used for calendar logic, so the day boundary is
  local midnight in every timezone.
- **Streak computation**: build a `Set` of stored date strings; start from
  today if present, else yesterday if present, else 0; then walk one
  calendar day backward at a time (local date arithmetic) counting while the
  set contains the date, stopping at the first gap. Strictly consecutive
  days only — a missing day breaks the streak.
- **Countdown**: a one-second interval computes the delta to the next 06:00
  local time (today's 06:00 if still ahead, otherwise tomorrow's) and renders
  it as `hh:mm:ss`.
- **Rendering**: streak, button state ("check in" vs. "already checked in"),
  countdown, and the shift log (newest first, with weekday) are re-rendered
  from the stored array after every state change.

## Data Model

```
localStorage["graveyard-shift-checkins"] = ["2026-11-12", "2026-11-13", ...]
```

- One entry per checked-in local day; duplicates are prevented at write
  time by the same-day check.
- No user accounts, no server, no analytics: data never leaves the device.

## Correctness Properties

1. A day is a *local* calendar day everywhere — check-in, streak, and log
   all agree on the boundary (local midnight).
2. The streak counts strictly consecutive days ending today or yesterday;
   gaps always break it.
3. Repeated same-day check-in taps are idempotent.

## Testing

`test-shim.js` exercises the date and streak logic in Node with a small DOM
shim: local-date formatting at timezone boundaries, streak walks over
consecutive days, gaps, and the today/yesterday start rule. 12/12 checks
pass on the shipped build.
