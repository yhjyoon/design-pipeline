# Phase 5: Automated Quality Auditor

**Status:** Not started

**Problem:** Review and refinement takes ~2 weeks. Many issues are systematic and predictable.

**Goal:** Automatically check generated output for contrast failures, hardcoded values, missing CTAs, placeholder content, and responsive layout issues. Produce a structured report before human review.

**Input:** Assembled output from Phase 4
**Output:** `audit_report.json` — pass/fail per check with actionable failure descriptions
