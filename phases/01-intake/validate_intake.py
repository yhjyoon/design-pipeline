#!/usr/bin/env python3
"""
Phase 1: Intake Validator
Validates an intake.json file against the schema and checks for logical conflicts.

Usage:
    python validate_intake.py <intake.json>

Exit codes:
    0 = passed (no errors, warnings are advisory only)
    1 = failed (schema errors or blocking conflicts)
"""

import json
import sys
from pathlib import Path

try:
    import jsonschema
    from rich.console import Console
    from rich.table import Table
    from rich.panel import Panel
except ImportError:
    print("Missing dependencies. Run: pip install -r requirements.txt")
    sys.exit(1)

console = Console()
SCHEMA_PATH = Path(__file__).parent / "schema" / "intake.schema.json"


def load_json(path: Path) -> dict:
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def validate_schema(intake: dict, schema: dict) -> list[str]:
    """Returns list of schema error messages."""
    errors = []
    validator = jsonschema.Draft7Validator(schema)
    for error in sorted(validator.iter_errors(intake), key=lambda e: list(e.path)):
        location = " > ".join(str(p) for p in error.path) or "root"
        errors.append(f"[{location}] {error.message}")
    return errors


def check_conflicts(intake: dict) -> list[tuple[str, str]]:
    """
    Returns list of (severity, message) tuples.
    severity is 'blocking' or 'warning'.
    """
    issues = []

    brand = intake.get("brand", {})
    assets = intake.get("assets", {})
    site = intake.get("site", {})
    content = intake.get("content", {})

    # Blocking conflicts (pipeline cannot proceed without resolving)
    if brand.get("color_approach") == "derive_from_logo" and not assets.get("has_logo"):
        issues.append(("blocking",
            "color_approach is 'derive_from_logo' but has_logo is false. "
            "Phase 2 cannot run. Change color_approach or provide a logo."))

    if brand.get("color_approach") == "derive_from_website" and not assets.get("has_current_website"):
        issues.append(("blocking",
            "color_approach is 'derive_from_website' but has_current_website is false."))

    if brand.get("color_approach") == "specify_manually" and not brand.get("specified_colors"):
        issues.append(("blocking",
            "color_approach is 'specify_manually' but no specified_colors were provided."))

    if not content.get("services"):
        issues.append(("blocking", "No services captured. At least one service is required."))

    # Warnings (should be reviewed but don't block the pipeline)
    if "services" in site.get("pages", []) and not content.get("services"):
        issues.append(("warning",
            "Services page requested but no services content captured."))

    if "portfolio" in site.get("pages", []) and not assets.get("has_photography"):
        issues.append(("warning",
            "Portfolio page requested but no photography assets exist."))

    if "testimonials_section" in site.get("features", []) and not content.get("testimonials"):
        issues.append(("warning",
            "Testimonials section enabled but no testimonials were captured."))

    if "playful" in brand.get("tone", []) and "corporate_formal" in brand.get("visual_style", []):
        issues.append(("warning",
            "'playful' tone + 'corporate_formal' visual style is contradictory. Confirm with client."))

    if "luxurious" in brand.get("tone", []) and "vibrant_energetic" in brand.get("visual_style", []):
        issues.append(("warning",
            "'luxurious' tone + 'vibrant_energetic' style rarely work together. Confirm with client."))

    if assets.get("has_logo") and not assets.get("logo_files"):
        issues.append(("warning",
            "has_logo is true but no logo_files paths were provided. Add file paths before Phase 2."))

    if not content.get("testimonials"):
        issues.append(("warning",
            "No testimonials captured. Social proof increases conversion rates significantly."))

    return issues


def validate(intake_path: str):
    path = Path(intake_path)

    if not path.exists():
        console.print(f"[red]File not found: {path}[/red]")
        sys.exit(1)

    if not SCHEMA_PATH.exists():
        console.print(f"[red]Schema not found: {SCHEMA_PATH}[/red]")
        sys.exit(1)

    intake = load_json(path)
    schema = load_json(SCHEMA_PATH)

    console.print()
    console.print(Panel(
        f"Validating: [bold]{path}[/bold]",
        border_style="blue",
        padding=(0, 2)
    ))

    # ── Schema validation ──
    schema_errors = validate_schema(intake, schema)
    if schema_errors:
        console.print(f"\n[red]✗ Schema validation: {len(schema_errors)} error(s)[/red]")
        table = Table(show_header=True, header_style="bold red")
        table.add_column("Location / Error", style="red")
        for e in schema_errors:
            table.add_row(e)
        console.print(table)
    else:
        console.print("\n[green]✓ Schema validation passed[/green]")

    # ── Conflict checks ──
    issues = check_conflicts(intake)
    blocking = [msg for sev, msg in issues if sev == "blocking"]
    warnings = [msg for sev, msg in issues if sev == "warning"]

    if blocking:
        console.print(f"\n[red]✗ Blocking conflicts: {len(blocking)}[/red]")
        table = Table(show_header=True, header_style="bold red")
        table.add_column("Blocking Issue — must resolve before pipeline can run", style="red")
        for b in blocking:
            table.add_row(b)
        console.print(table)
    else:
        console.print("[green]✓ No blocking conflicts[/green]")

    if warnings:
        console.print(f"\n[yellow]⚠ Warnings: {len(warnings)} (advisory, not blocking)[/yellow]")
        table = Table(show_header=True, header_style="bold yellow")
        table.add_column("Warning — review before proceeding", style="yellow")
        for w in warnings:
            table.add_row(w)
        console.print(table)

    # ── Summary ──
    console.print()
    has_errors = schema_errors or blocking
    if not has_errors and not warnings:
        console.print(Panel(
            "[green]✓ This intake is valid and ready for Phase 2.[/green]",
            border_style="green", padding=(0, 2)
        ))
    elif not has_errors:
        console.print(Panel(
            "[yellow]Intake is valid with warnings. Review warnings above, then proceed to Phase 2.[/yellow]",
            border_style="yellow", padding=(0, 2)
        ))
        console.print(f"\nNext step: [dim]python ../02-color-extraction/extract_colors.py {path}[/dim]")
    else:
        console.print(Panel(
            "[red]Intake has errors. Fix the issues above before proceeding.[/red]",
            border_style="red", padding=(0, 2)
        ))
        sys.exit(1)


if __name__ == "__main__":
    if len(sys.argv) < 2:
        console.print("Usage: python validate_intake.py <intake.json>")
        sys.exit(1)
    validate(sys.argv[1])
