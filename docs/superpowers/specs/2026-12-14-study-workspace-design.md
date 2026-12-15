# Problem study workspace — design

Date: 2026-12-14. Supersedes the home page and lesson pages of
`2026-11-04-learning-workbench-design.md`; that spec's teaching rules, trust labels and
"Checked here" rule still apply.

## Intent

One place to document and study each hard problem, AI-era results and the Millennium
Prize Problems first, more subjects later. Michael's words: "I just want to document and
study each solve." The layout copies his Enhanced Entrance workspace: a dark left
sidebar with grouped pages, one page open at a time, Today first.

The approved mockup is artifact `9P7FY2A4SA17dWiq1FXPXH` (version 5).

## Goals

- A left-menu workspace in `web/index.html`, replacing the old home page and the four
  lesson pages.
- Every problem page has a brief, the study sections with depth markers, a right rail
  (timeline, prerequisites, related, grasp), notes, and an optional interactive visual.
- Today, subject overviews, prerequisite map, notebook, sources, export and import.
- Adding a subject or a problem is a data change only.

## Non-goals and anti-goals

- No server, no build step, no LLM API. Progress stays in the browser.
- **Never a guessed explanation.** Section text comes from primary sources or the existing
  lessons (which were written from source dossiers). A section without sourced text says
  "Not written yet." No "DRAFT, verify:" text (Michael's teaching rule 4 wins over the
  pasted spec).
- Never call Navier–Stokes or the Riemann hypothesis solved. Statuses are the Clay
  Institute's own words (read 2026-12-14): Active (Riemann, Navier–Stokes), Unsolved
  (four), Solved (Poincaré, Perelman). AI claims show as claims, with their trust label.
- The Jacobian result always carries "dimension ≥ 3".

## Approaches considered

1. **Replace the site (chosen by Michael).** Lessons become problem pages under an
   "AI-era results" subject; one place to study.
2. Sit beside the site at `web/workspace/`. Faster, but two places to study.

## Design

### Files

| File | Role |
|---|---|
| `web/index.html` | The workspace: markup shell, styles, app script |
| `web/workspace-data.js` | `globalThis.WORKSPACE = { subjects, problems, topics }` and `TRUST_LABELS`. The repo's data pattern (a classic script), so Node tests load it |
| `web/workspace-model.js` | Pure functions: menu groups, overview rows, Today figures, topic ranking, map layout, sources, store merge, export/import, Markdown |
| `web/visuals.js` | `globalThis.VISUALS`: one interactive visual per problem id, each `{ title, mount(el) }` |
| `web/lessons/*-check.js`, `sendov-picture.js` | Kept: the exact checkers and the picture math the visuals call |
| `web/checks.html`, `web/calculator.html` | Kept, linked from the menu |
| `web/lessons.js`, `lesson-model.js`, `lesson-header.js`, `lessons/*.html` | Removed; their text and sources move into `workspace-data.js` |

### Data model

As in the pasted spec, with these additions, each because the repo needs it:

- `status_label`: the status in the source's own words ("Active", "Refuted in
  dimension ≥ 3").
- `trust: { label, confirmed }` for AI-era results; `checked_here: fixture | null`.
- `brief`: a short plain-words summary with its source line.
- `sections.key_idea`: the lessons' "key idea", `null` until worked out in a session.
- `sections.approaches_text`, `sections.still_open`: the lessons' prose, kept verbatim.
- Section text is trusted HTML authored in the repo; anything the user types is
  escaped.

### Progress (localStorage)

One key, `calc-workspace.v1`, behind a `store` wrapper with try/catch. Per problem:
grasp, depth per section, notes, questions, last studied. Per topic: done. Notebook
pages. UI state (menu collapsed, groups open). Kept apart from DATA; unknown ids are
kept on import so nothing is lost when DATA changes. Export downloads JSON and also
shows it for copying (artifact pages block downloads). Import takes a file or pasted
JSON and validates it first.

### Libraries

KaTeX 0.16 (MathML output, so no stylesheet is needed) and D3 7 from cdnjs. This is the
repo's first runtime dependency, an exception for the workspace page only. Without the
network the page still works: math shows as typed, and the map falls back to the ranked
list.

### Rules carried over (tests enforce them)

- "Checked here" shows only when the fixture's committed verdict is CONFIRMED.
- Every AI-era result has sources with https URLs and a known trust label.
- The ported lesson text keeps every sentence the old lesson tests pinned.
- Pictures with rounded math say "rounded math, fine for seeing, not proof".

## Left to the builder

Topic list and dependencies, difficulty ratings, the overdue rule for questions (open
longer than 14 days), and the exact map layout.
