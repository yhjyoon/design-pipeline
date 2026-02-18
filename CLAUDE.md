# Web Design Production Pipeline — Project Context

## What This Project Is
A 6-phase pipeline that takes structured client input and produces production-ready websites for small and medium businesses. Goal: from intake to review-ready output in under 2 days of automated work, then human review and ship within one week.

## Vision
Make it nearly impossible to produce a bad website by eliminating the categories of decisions that cause inconsistency. Only creative decisions (layout composition, content hierarchy, imagery) should vary between projects.

## Phase Status
- [ ] Phase 1: Structured Client Intake
- [ ] Phase 2: Asset Color Extraction
- [ ] Phase 3: Design Token System Generation
- [ ] Phase 4: Component-Based Section Assembly
- [ ] Phase 5: Automated Quality Auditor
- [ ] Phase 6: Pipeline Orchestration

## Key Design Decisions
- Build and validate one phase at a time before moving to the next
- Each phase's output is a structured data artifact the next phase can consume directly
- Fixed tokens (spacing, radii, shadows, breakpoints) are universal across all projects
- Variable tokens (colors, typography) are derived per project from intake data

## Tech Stack
- **Python** — Phases 2, 3, 5, 6 (color extraction, token generation, auditing, orchestration)
- **Next.js + shadcn/ui + Tailwind** — Phase 4 (component library and section assembly)
- **JSON Schema** — shared data contracts between phases

## Data Flow
```
intake.json (Phase 1 output)
  → color_candidates.json (Phase 2 output)
  → token_system.json (Phase 3 output)
  → assembled_sections/ (Phase 4 output)
  → audit_report.json (Phase 5 output)
```

## Working Principles
- Every decision reduces AI guessing — guessing is the enemy of consistency
- Constrained choices over open-ended fields wherever possible
- Each phase must be independently testable before the next phase begins
- No hardcoded colors, spacing, or font sizes in generated output — only tokens
