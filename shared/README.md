# Shared

JSON schemas and data contracts shared between pipeline phases.

Each phase reads from and writes to structured JSON files. The schemas here define what each file must look like, so phases can be developed and tested independently.

Files added here as each phase is built:
- `intake.schema.json` — Phase 1 output schema
- `color_candidates.schema.json` — Phase 2 output schema
- `token_system.schema.json` — Phase 3 output schema
