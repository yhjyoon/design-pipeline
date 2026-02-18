# Phase 3: Design Token System Generation

**Status:** Not started

**Problem:** Design systems are rebuilt from scratch per project. Non-color tokens reinvented each time. Color tokens hand-picked, causing contrast failures.

**Goal:** Generate a complete, WCAG AA-compliant token system from a primary color + secondary color + font pairing. Fixed tokens are universal; variable tokens are derived per project.

**Input:** `color_candidates.json` (Phase 2) + `intake.json` brand preferences
**Output:** `token_system.json` — consumed by Phase 4
