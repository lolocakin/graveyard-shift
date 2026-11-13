# Devpost 项目提交文案（Kiroween 2026 · Skeleton Crew）
备好于 2026-11-13。提交截止：2026-12-05 06:00（北京时间）。提交动作在 kim 的 Devpost 登录态里完成（Start project），届时照此粘贴。

## Project name
Graveyard Shift

## Elevator pitch / Tagline
A Halloween-themed night-shift companion: one-tap check-in, streaks, and a live countdown to dawn — built entirely by a one-person + AI crew using the Kiro CLI.

## Category
Skeleton Crew

## Inspiration
Night-shift workers (like me — I work rotating shifts in metro station operations) live against the clock: the two questions that matter at 3 AM are "did I check in today?" and "how long until dawn?". I wanted a tiny, friendly companion for that moment, wrapped in a Halloween mood to make the graveyard shift feel a little less lonely.

## What it does
- Big one-tap check-in button that records today's shift in the browser (localStorage), with same-day duplicate protection
- A streak counter for consecutive check-in days — any missed day breaks the streak
- A live countdown (hh:mm:ss) to the next dawn at 06:00, updating every second
- A shift log listing past check-ins with dates and weekdays, newest first
- Mobile-first single-column design in a midnight palette with a full moon, pumpkin and ghost accents

## How I built it
The entire app was built with the Kiro CLI (agent chat, spec-first): I wrote a short spec, the agent generated vanilla HTML/CSS/JS with zero dependencies and no build step, then I ran a 12-point automated test suite against it. The tests caught three real bugs — a UTC-vs-local date bug (a 00:30 check-in was recorded as the previous day), a streak algorithm that bridged one-day gaps, and missing decorative elements — which were fixed through two review rounds until all 12 tests passed. One person, one AI agent: a skeleton crew.

## Challenges
- Getting "today" right for night workers: dates must roll over at local midnight, not UTC midnight
- The streak logic: consecutive-day counting that must break on the first missing day
- Verifying AI-generated code with real automated tests instead of trusting it

## What I learned
An AI coding agent is fast, but its output needs the same discipline as any teammate's code: a written spec up front, automated tests, and review rounds. With that loop, a one-person crew can ship something correct, not just quick.

## Built with
Kiro CLI, HTML, CSS, JavaScript (vanilla, no dependencies)

## Try it out / Demo link
https://apps.ruguokim.com/graveyard-shift/

## 备注（内部）
- 参赛账号：Devpost lawrencehansen27；积分申请表 2026-11-13 12:54 已提交；报名 13:00 已完成（Thanks for registering）。
- 提交时如需上传截图：从演示页手机截屏即可（月亮 + 倒计时那屏）。
