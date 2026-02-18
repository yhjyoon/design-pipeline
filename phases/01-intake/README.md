# Phase 1: Structured Client Intake

**Status:** Complete

**Problem:** Client information is collected inconsistently. Every engagement gathers different data in different formats, so downstream processes can't rely on specific inputs being present or structured.

**Solution:** A JSON schema that defines exactly what the pipeline needs, an interactive CLI to collect it, and a validator to check for errors and conflicts.

## Files

```
01-intake/
├── schema/
│   └── intake.schema.json    # The data contract — defines every field, type, and constraint
├── sample/
│   └── riverside_hvac_intake.json   # Complete sample intake for a fictional HVAC business
├── run_intake.py             # Interactive CLI — guides through all questions and saves intake.json
├── validate_intake.py        # Validates a completed intake against the schema
├── requirements.txt          # Python dependencies
└── README.md
```

## Setup

```bash
# From the phases/01-intake/ directory
pip install -r requirements.txt
```

## How to Run an Intake

Open a terminal (not Git Bash — use Command Prompt or PowerShell for best results with interactive prompts).

```bash
cd phases/01-intake
python run_intake.py
```

This walks through 6 sections (~30–60 minutes with a client):
1. Business Identity
2. Brand Personality
3. Content
4. Site Requirements
5. Existing Assets
6. Pain Points

Saves output to `<client_name>_intake.json` in the current directory.

**Custom output path:**
```bash
python run_intake.py --output path/to/output.json
```

## How to Validate an Existing Intake

```bash
python validate_intake.py <intake.json>
```

The validator checks:
- All required fields are present and the right type
- Constrained fields contain only valid values
- No logical conflicts (e.g. color_approach references a logo that doesn't exist)
- Content gaps (e.g. portfolio page requested but no photography)

Exit code 0 = valid. Exit code 1 = blocking errors.

## Try It with the Sample

```bash
python validate_intake.py sample/riverside_hvac_intake.json
```

This should pass with no errors.

## Output

The intake produces a single JSON file conforming to `schema/intake.schema.json`.

Example output structure:
```json
{
  "meta": { "intake_date": "2026-02-18", "intake_version": "1.0" },
  "business": { "name": "...", "type": "service", ... },
  "brand": { "tone": ["professional", "friendly"], "color_approach": "derive_from_logo", ... },
  "content": { "headline": "...", "services": [...], "testimonials": [...] },
  "site": { "pages": ["home", "services", "contact"], "primary_cta": {...} },
  "assets": { "has_logo": true, "logo_files": ["..."], ... },
  "pain_points": { "current_problems": ["not_mobile_friendly"], ... }
}
```

## Consumed By

- **Phase 2** (Asset Color Extraction): reads `assets.has_logo`, `assets.logo_files`, `assets.has_current_website`, `assets.current_website_url`, and `brand.color_approach`
- **Phase 3** (Token Generation): reads `brand.tone`, `brand.visual_style`, and color candidates from Phase 2
- **Phase 4** (Section Assembly): reads `content.*` and `site.*` to populate all page sections

## Validation Criteria (from debrief)

- [x] Intake schema is defined and documented
- [x] A sample completed intake exists for a hypothetical business
- [x] No ambiguous fields that would force the AI to guess during later phases
- [x] Schema can be validated programmatically (required fields, constrained values, conflict detection)
