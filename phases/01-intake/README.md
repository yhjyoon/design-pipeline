# Phase 1: Structured Client Intake

**Status:** Complete

**Problem:** Client information is collected inconsistently. Every engagement gathers different data in different formats, so downstream processes can't rely on specific inputs being present or structured.

**Solution:** A 6-step web form clients can fill out themselves (or a designer fills out with them). Output is a downloadable `intake.json` file that feeds the rest of the pipeline.

## How to Run the Form

```bash
# From the phases/01-intake/form/ directory
npm install
npm run dev
```

Open `http://localhost:3000/intake` — walks through 6 steps:

1. **Business Identity** — Name, type, industry, description, audience, differentiators, location
2. **Brand Personality** — Tone cards, visual style cards, color approach, hex picker
3. **Content** — Headline, about text, services, testimonials, social proof stats
4. **Site Requirements** — Pages, CTAs, conversion goals, features
5. **Existing Assets** — Logo, brand guidelines, current website, photography
6. **Pain Points** — Current problems, must change, must keep, notes

**Draft saving:** Every change is auto-saved to localStorage — close the tab and resume anytime.

**Completion:** After Step 6, a Brand Brief screen shows a summary of the brand direction. Download `intake.json` from there.

## Using the Form with a Client

**Self-serve (share a link):** Deploy to GitHub Pages and send the URL. Client fills it out on their own.

**Guided (designer + client together):** Run `npm run dev` locally and fill it out together on screen.

## Validate a Downloaded Intake

```bash
# From the phases/01-intake/ directory
python validate_intake.py <downloaded_intake.json>
```

Exit code 0 = valid. Exit code 1 = blocking errors.

## Files

```
01-intake/
├── form/                          ← Next.js web form (the main tool)
│   ├── src/
│   │   ├── app/
│   │   │   ├── intake/page.tsx    ← Multi-step form (steps 1–6)
│   │   │   └── intake/complete/  ← Brand Brief + JSON download
│   │   ├── components/intake/    ← Step components + StepIndicator
│   │   └── lib/                  ← types.ts, validate.ts, storage.ts
│   └── package.json
├── schema/
│   └── intake.schema.json         ← JSON Schema — the data contract
├── sample/
│   └── riverside_hvac_intake.json ← Complete sample for testing
├── validate_intake.py             ← CLI validator (used by Phase 6 orchestrator)
└── README.md
```

## Consumed By

- **Phase 2** (Asset Color Extraction): reads `assets.has_logo`, `assets.logo_files`, `assets.has_current_website`, `assets.current_website_url`, and `brand.color_approach`
- **Phase 3** (Token Generation): reads `brand.tone`, `brand.visual_style`, and color candidates from Phase 2
- **Phase 4** (Section Assembly): reads `content.*` and `site.*` to populate all page sections
