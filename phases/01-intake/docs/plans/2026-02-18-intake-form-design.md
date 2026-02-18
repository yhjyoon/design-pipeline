# Intake Form Design — Phase 1

**Date:** 2026-02-18
**Status:** Approved

## Problem

The original Phase 1 was a Python CLI tool — wrong for the job. Clients need a web form they can fill out themselves via a shared link, or that a designer can run through with them on screen.

## Decision

**Next.js static export, client-side only, deployed to GitHub Pages.**

No server. Output is a JSON file download. Same codebase runs locally (`npm run dev`) and hosted (GitHub Pages URL). localStorage auto-saves every change.

## Form: 6 Steps

| Step | Section | Key fields |
|------|---------|-----------|
| 1 | Business Identity | Name, type, industry, description, audience (add-more), differentiators (add-more, max 5), location |
| 2 | Brand Personality | Tone cards (1–3), visual style cards (1–2), color approach radio, hex picker if "specify manually" |
| 3 | Content | Headline + subheadline, about text, services (repeating), testimonials (repeating), social proof stats |
| 4 | Site Requirements | Pages (home locked), primary CTA, optional secondary CTA, conversion goals, features |
| 5 | Assets | Logo toggle → formats + path, brand guidelines, current website → URL, photography |
| 6 | Pain Points | Current problems (checkboxes), must change, must keep, notes |

## UI Behavior

- Progress bar at top: named steps, current highlighted, completed marked
- Validate on "Next" — required fields go red with inline messages
- Conflict warnings: non-blocking yellow banner for e.g. color approach + missing logo
- localStorage saves every change — refresh = resume exactly where you left off
- Conditional fields: hex picker, URL inputs, format checkboxes only appear when needed
- Mobile-first, touch-friendly
- Visual design: dark background, white cards, professional tone

## Completion Screen: Brand Brief

- Business name + tagline displayed prominently
- Tone + visual style as styled badges
- Color approach + hex swatches if specified
- "What happens next" pipeline overview (Phase 2 → 3 → 4 → 5)
- Download intake.json (primary action)
- Copy JSON (secondary)
- localStorage cleared on download

## What We Keep from Old Phase 1

- `schema/intake.schema.json` — unchanged data contract
- `sample/riverside_hvac_intake.json` — reference sample
- `validate_intake.py` — CLI validator for pipeline orchestrator (Phase 6)

## Verification

1. `npm install && npm run dev` in `phases/01-intake/form/`
2. Fill all 6 steps with Riverside HVAC sample data
3. Verify: progress, validation, conditional fields, draft restore on refresh
4. Download JSON — run `python validate_intake.py <file>` — should pass
5. Test at mobile width — layout must be usable
