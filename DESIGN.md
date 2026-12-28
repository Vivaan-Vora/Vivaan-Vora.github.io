# Design

Portfolio of Vivaan Vora. A plain, two-column engineering portfolio: proof (the live PID sim, measured numbers) sits beside the name.

## Tokens (assets/css/site.css)
| Token | Light | Dark | Use |
|---|---|---|---|
| --bg | #fafaf9 | #0d0d0f | page |
| --surface | #ffffff | #151518 | sim panel, hovered project, dialog |
| --sunk | #f4f4f2 | #111113 | tags, image wells |
| --ink | #17171a | #f2f2f3 | headings, primary text |
| --ink-2 | #4a4a52 | #b4b4bb | body |
| --ink-3 | #6b6b73 | #8c8c95 | dates, labels, meta |
| --line | #e3e3e0 | #26262b | hairlines, borders |
| --accent | #c2410c | #fb923c | links and text accents (AA) |
| --accent-fill | #ea580c | #f97316 | fills, sim plot, selection |

Scheme follows prefers-color-scheme. One accent only.

## Type
Geist for all text; Geist Mono only for dates, numbers, and the sim readout. Name 40–52px/700, section labels 13px/600, row titles 16.5px/600, body 16–17px/1.65.

## Layout
Desktop (>1000px): sticky left column (name, title, pitch, socials, section nav, live sim) and a scrolling right column. Below 1000px: one column, nav hidden, sim under the intro.
Rows, not cards: experience rows are date | content with hairlines between. Projects are rows with a 16:10 thumbnail; the whole row opens a native <dialog>.

## Motion
Ease cubic-bezier(.16,1,.3,1). Nav indicator grows, details "+" rotates, dialog rises 14px. The PID sim is the only continuous motion and has Pause/Play; it starts paused under reduced motion.

## Skill graph page
skill-graph.html keeps assets/css/style.css, rethemed to the same graphite and orange with Geist. Discipline colors come from DISCIPLINES in data.js.
