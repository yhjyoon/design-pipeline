# Web Design Production Pipeline

A structured pipeline for producing production-grade websites for small and medium businesses in under one week, consistently.

## What It Does

This pipeline eliminates the two root causes of inconsistent website output:
1. **Unstructured client input** — replaced by a structured intake process
2. **Underspecified design constraints** — replaced by a systematic design token generator

The pipeline has six phases, each building on the previous:

| Phase | Name | What It Does |
|-------|------|--------------|
| 1 | Structured Client Intake | Captures all client information in a consistent, machine-readable format |
| 2 | Asset Color Extraction | Extracts dominant colors from logos and brand assets |
| 3 | Design Token System Generation | Generates a complete, accessibility-compliant design system |
| 4 | Component-Based Section Assembly | Builds website sections from a token-aware component library |
| 5 | Automated Quality Auditor | Checks output for contrast, token compliance, and completeness |
| 6 | Pipeline Orchestration | Runs the full pipeline end-to-end from intake to review-ready output |

## Project Structure

```
public-design-system/
├── phases/
│   ├── 01-intake/          # Client intake schema, validation, and form tooling
│   ├── 02-color-extraction/ # Python: extract dominant colors from brand assets
│   ├── 03-token-generation/ # Python: generate complete design token systems
│   ├── 04-section-assembly/ # Next.js: token-aware component library and page templates
│   ├── 05-quality-audit/    # Python: automated quality checks on generated output
│   └── 06-orchestration/    # Pipeline runner and end-to-end coordination
├── shared/                  # Shared schemas, types, and data contracts between phases
├── .env.example             # Required environment variables
├── CLAUDE.md                # Project context for AI agents
└── README.md                # This file
```

## How to Set It Up

**Prerequisites:** Python 3.11+, Node.js 18+

```bash
# Clone the repo
git clone <your-repo-url>
cd public-design-system

# Set up Python environment (for phases 2, 3, 5, 6)
python -m venv .venv
# Windows:
.venv\Scripts\activate
pip install -r requirements.txt

# Copy environment variables
cp .env.example .env
# Edit .env with your actual values
```

## How to Run It

Each phase can be run independently. See the README inside each phase folder for specific instructions.

```bash
# Run the full pipeline (Phase 6 orchestrator — built last)
python phases/06-orchestration/run_pipeline.py --intake path/to/intake.json
```

## Environment Variables

See `.env.example` for all required variables. Key ones:

- `UNSPLASH_ACCESS_KEY` — for image sourcing in Phase 4 (optional at start)

## Project Type

Hybrid — Python tooling (Phases 2, 3, 5, 6) + Next.js component library (Phase 4)
