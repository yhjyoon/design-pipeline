#!/usr/bin/env python3
"""
Phase 1: Structured Client Intake
Interactive CLI — guides through all intake sections and saves intake.json

Usage:
    python run_intake.py
    python run_intake.py --output path/to/output.json
"""

import json
import sys
import argparse
from datetime import date
from pathlib import Path

try:
    import questionary
    from rich.console import Console
    from rich.panel import Panel
except ImportError:
    print("Missing dependencies. Run: pip install -r requirements.txt")
    sys.exit(1)

console = Console()


# ─────────────────────────────────────────────
# Helpers
# ─────────────────────────────────────────────

def section_header(number: int, title: str, subtitle: str = ""):
    console.print()
    body = f"[bold white]Section {number}: {title}[/bold white]"
    if subtitle:
        body += f"\n[dim]{subtitle}[/dim]"
    console.print(Panel(body, border_style="blue", padding=(0, 2)))
    console.print()


def optional_text(prompt: str) -> str | None:
    """Ask a text question. Returns None if blank."""
    answer = questionary.text(prompt + " (or Enter to skip)").ask()
    return answer.strip() if answer and answer.strip() else None


def comma_list(prompt: str, min_items: int = 1) -> list[str]:
    """Collect a comma-separated list, validate min_items."""
    while True:
        raw = questionary.text(prompt).ask()
        items = [i.strip() for i in raw.split(",") if i.strip()]
        if len(items) >= min_items:
            return items
        console.print(f"[red]Please enter at least {min_items} item(s).[/red]")


# ─────────────────────────────────────────────
# Section collectors
# ─────────────────────────────────────────────

def collect_business() -> dict:
    section_header(1, "Business Identity", "Who they are, what they do, who they serve.")

    name = questionary.text("Business name:").ask().strip()
    tagline = optional_text("Tagline or slogan")
    business_type = questionary.select(
        "Type of business:",
        choices=["service", "product", "professional_services", "retail", "restaurant", "nonprofit", "other"]
    ).ask()
    industry = questionary.text("Industry (e.g. HVAC, Legal, Landscaping):").ask().strip()
    description = questionary.text(
        "Describe the business in 1–3 sentences:"
    ).ask().strip()
    target_audience = comma_list(
        "Who are their main customers? (separate multiple with commas):"
    )
    differentiators = comma_list(
        "What makes them different from competitors? (up to 5, separate with commas):",
        min_items=1
    )[:5]

    console.print("\n[dim]Location[/dim]")
    city = questionary.text("  City:").ask().strip()
    state = questionary.text("  State/Province:").ask().strip()
    service_area = questionary.select(
        "  Service area reach:",
        choices=["local", "regional", "national", "international"]
    ).ask()

    return {
        "name": name,
        "tagline": tagline,
        "type": business_type,
        "industry": industry,
        "description": description,
        "target_audience": target_audience,
        "differentiators": differentiators,
        "location": {"city": city, "state": state, "service_area": service_area}
    }


def collect_brand() -> dict:
    section_header(2, "Brand Personality",
                   "How do they want to be perceived? These are constrained choices — no open-ended answers.")

    tone = questionary.checkbox(
        "Select 1–3 tones that describe how the brand should feel:",
        choices=["professional", "friendly", "bold", "minimal", "luxurious",
                 "playful", "authoritative", "approachable", "innovative", "traditional"]
    ).ask()
    while not (1 <= len(tone) <= 3):
        console.print("[red]Choose between 1 and 3 options.[/red]")
        tone = questionary.checkbox(
            "Select 1–3 tones:",
            choices=["professional", "friendly", "bold", "minimal", "luxurious",
                     "playful", "authoritative", "approachable", "innovative", "traditional"]
        ).ask()

    visual_style = questionary.checkbox(
        "Select 1–2 visual styles:",
        choices=["clean_minimal", "bold_graphic", "warm_organic", "corporate_formal",
                 "modern_tech", "classic_timeless", "vibrant_energetic"]
    ).ask()
    while not (1 <= len(visual_style) <= 2):
        console.print("[red]Choose between 1 and 2 options.[/red]")
        visual_style = questionary.checkbox(
            "Select 1–2 visual styles:",
            choices=["clean_minimal", "bold_graphic", "warm_organic", "corporate_formal",
                     "modern_tech", "classic_timeless", "vibrant_energetic"]
        ).ask()

    color_approach = questionary.select(
        "How should we approach colors for this project?",
        choices=[
            questionary.Choice("Derive from their logo", value="derive_from_logo"),
            questionary.Choice("Derive from their current website", value="derive_from_website"),
            questionary.Choice("I'll specify the exact colors (hex)", value="specify_manually"),
            questionary.Choice("Start from scratch — no existing brand colors", value="start_from_scratch"),
        ]
    ).ask()

    specified_colors = None
    if color_approach == "specify_manually":
        primary = questionary.text("  Primary color (hex, e.g. #1A2B3C):").ask().strip()
        secondary = optional_text("  Secondary color (hex)")
        specified_colors = {"primary": primary}
        if secondary:
            specified_colors["secondary"] = secondary

    avoid_styles = questionary.checkbox(
        "Select any styles to AVOID:",
        choices=["dark_mode", "bright_colors", "heavy_gradients", "drop_shadows",
                 "heavy_animations", "serif_fonts", "script_fonts", "all_caps", "busy_patterns"]
    ).ask()

    reference_liked = []
    if questionary.confirm("Do you have websites the client likes (for reference)?").ask():
        console.print("[dim]Enter one at a time. Press Enter on a blank URL to stop.[/dim]")
        while True:
            url = questionary.text("  URL:").ask().strip()
            if not url:
                break
            reason = questionary.text("  Why do they like it?:").ask().strip()
            reference_liked.append({"url": url, "reason": reason})

    reference_disliked = []
    if questionary.confirm("Do you have websites the client does NOT like?").ask():
        console.print("[dim]Enter one at a time. Press Enter on a blank URL to stop.[/dim]")
        while True:
            url = questionary.text("  URL:").ask().strip()
            if not url:
                break
            reason = questionary.text("  Why don't they like it?:").ask().strip()
            reference_disliked.append({"url": url, "reason": reason})

    result = {
        "tone": tone,
        "visual_style": visual_style,
        "color_approach": color_approach,
        "avoid_styles": avoid_styles,
        "reference_sites_liked": reference_liked,
        "reference_sites_disliked": reference_disliked,
    }
    if specified_colors:
        result["specified_colors"] = specified_colors

    return result


def collect_content() -> dict:
    section_header(3, "Content",
                   "What goes on the website. Capture real content here — no placeholders.")

    headline = questionary.text("Homepage hero headline (the big line at the top):").ask().strip()
    subheadline = questionary.text("Subheadline (supporting text under the headline):").ask().strip()
    about_text = optional_text("About the business (1–3 paragraph summary)")

    # Services
    console.print("\n[dim]Services / Products — Enter one at a time. Blank name to stop.[/dim]")
    services = []
    while True:
        svc_name = questionary.text("  Service or product name (or Enter to stop):").ask().strip()
        if not svc_name:
            if not services:
                console.print("[red]At least one service is required.[/red]")
                continue
            break
        svc_desc = questionary.text("  Brief description:").ask().strip()
        svc_price = optional_text("  Price or price range")
        services.append({"name": svc_name, "description": svc_desc, "price": svc_price})

    # Testimonials
    testimonials = []
    if questionary.confirm("Do they have customer testimonials?").ask():
        console.print("[dim]Enter one at a time. Blank text to stop.[/dim]")
        while True:
            text = questionary.text("  Testimonial text (or Enter to stop):").ask().strip()
            if not text:
                break
            author = questionary.text("  Author name:").ask().strip()
            company = optional_text("  Author company")
            testimonials.append({"text": text, "author_name": author, "author_company": company})

    # Social proof stats
    social_proof = None
    if questionary.confirm("Do they have key stats to highlight (years in business, clients served, etc.)?").ask():
        social_proof = {}
        years = questionary.text("  Years in business (number, or Enter to skip):").ask().strip()
        if years.isdigit():
            social_proof["years_in_business"] = int(years)
        clients = questionary.text("  Customers/clients served (number, or Enter to skip):").ask().strip()
        if clients.isdigit():
            social_proof["clients_served"] = int(clients)
        stat1_val = questionary.text("  Stat 1 value (e.g. '99%' or '500+', or Enter to skip):").ask().strip()
        if stat1_val:
            stat1_label = questionary.text("  Stat 1 label (e.g. 'Customer Satisfaction'):").ask().strip()
            social_proof["stat_1"] = {"value": stat1_val, "label": stat1_label}
        stat2_val = questionary.text("  Stat 2 value (or Enter to skip):").ask().strip()
        if stat2_val:
            stat2_label = questionary.text("  Stat 2 label:").ask().strip()
            social_proof["stat_2"] = {"value": stat2_val, "label": stat2_label}

    return {
        "headline": headline,
        "subheadline": subheadline,
        "about_text": about_text,
        "services": services,
        "testimonials": testimonials,
        "social_proof": social_proof
    }


def collect_site() -> dict:
    section_header(4, "Site Requirements", "Pages, features, CTAs, and conversion goals.")

    extra_pages = questionary.checkbox(
        "Which pages does the site need? (home is always included)",
        choices=["about", "services", "products", "portfolio", "contact",
                 "pricing", "blog", "faq", "team"]
    ).ask()
    pages = ["home"] + extra_pages

    console.print("\n[dim]Primary CTA — the most important action on the site[/dim]")
    primary_text = questionary.text("  Button label (e.g. 'Get a Free Quote'):").ask().strip()
    primary_action = questionary.select(
        "  What does that button do?",
        choices=["phone_call", "contact_form", "email", "booking", "quote_request", "purchase", "download"]
    ).ask()

    secondary_cta = None
    if questionary.confirm("Is there a secondary CTA (lower priority)?").ask():
        sec_text = questionary.text("  Button label:").ask().strip()
        sec_action = questionary.select(
            "  What does it do?",
            choices=["phone_call", "contact_form", "email", "booking",
                     "quote_request", "purchase", "download", "learn_more"]
        ).ask()
        secondary_cta = {"text": sec_text, "action": sec_action}

    conversion_goals = questionary.checkbox(
        "What counts as a successful visit? (select all that apply)",
        choices=["phone_call", "form_submission", "email_signup", "purchase",
                 "quote_request", "appointment_booking", "download"]
    ).ask()
    while not conversion_goals:
        console.print("[red]Select at least one conversion goal.[/red]")
        conversion_goals = questionary.checkbox(
            "Conversion goals:",
            choices=["phone_call", "form_submission", "email_signup", "purchase",
                     "quote_request", "appointment_booking", "download"]
        ).ask()

    features = questionary.checkbox(
        "Which features does the site need?",
        choices=["contact_form", "newsletter_signup", "gallery", "testimonials_section",
                 "pricing_table", "booking_system", "map_embed", "social_feed", "search"]
    ).ask()

    result = {
        "pages": pages,
        "primary_cta": {"text": primary_text, "action": primary_action},
        "conversion_goals": conversion_goals,
        "features": features
    }
    if secondary_cta:
        result["secondary_cta"] = secondary_cta

    return result


def collect_assets() -> dict:
    section_header(5, "Existing Assets", "What do they already have? This drives Phase 2 (color extraction).")

    has_logo = questionary.confirm("Do they have a logo?").ask()
    logo_files = []
    logo_formats = []
    if has_logo:
        logo_formats = questionary.checkbox(
            "  What logo formats are available?",
            choices=["svg", "png_transparent", "png_white", "png_color", "ai", "eps", "jpg"]
        ).ask()
        logo_path = questionary.text("  Path to logo file(s), comma-separated (or Enter to add later):").ask().strip()
        if logo_path:
            logo_files = [p.strip() for p in logo_path.split(",") if p.strip()]

    has_brand_guidelines = questionary.confirm("Do they have brand guidelines (PDF or style guide)?").ask()
    brand_guidelines_file = None
    if has_brand_guidelines:
        brand_guidelines_file = optional_text("  Path to brand guidelines file")

    has_current_website = questionary.confirm("Do they have a current website?").ask()
    current_website_url = None
    if has_current_website:
        current_website_url = questionary.text("  Current website URL:").ask().strip()

    has_photography = questionary.confirm("Do they have professional photography?").ask()
    photography_files = []
    if has_photography:
        photo_path = questionary.text("  Path to photo folder or files (or Enter to add later):").ask().strip()
        if photo_path:
            photography_files = [photo_path]

    has_video = questionary.confirm("Do they have video content?").ask()

    return {
        "has_logo": has_logo,
        "logo_files": logo_files,
        "logo_formats": logo_formats,
        "has_brand_guidelines": has_brand_guidelines,
        "brand_guidelines_file": brand_guidelines_file,
        "has_current_website": has_current_website,
        "current_website_url": current_website_url,
        "has_photography": has_photography,
        "photography_files": photography_files,
        "has_video": has_video
    }


def collect_pain_points() -> dict:
    section_header(6, "Pain Points", "What's broken today, and what must change.")

    current_problems = questionary.checkbox(
        "What are the problems with their current situation?",
        choices=["looks_outdated", "not_mobile_friendly", "slow_loading", "hard_to_navigate",
                 "poor_seo", "no_online_presence", "not_converting", "hard_to_update",
                 "embarrassing_to_share"]
    ).ask()
    must_change = optional_text("What MUST change from the current situation")
    must_keep = optional_text("Is there anything that MUST be kept from the current brand or site")
    additional_notes = optional_text("Any other notes, constraints, or special requirements")

    return {
        "current_problems": current_problems,
        "must_change": must_change,
        "must_keep": must_keep,
        "additional_notes": additional_notes
    }


# ─────────────────────────────────────────────
# Conflict detection
# ─────────────────────────────────────────────

def check_conflicts(intake: dict) -> list[str]:
    """Returns a list of conflict descriptions. Empty list = no conflicts."""
    warnings = []

    brand = intake.get("brand", {})
    assets = intake.get("assets", {})
    site = intake.get("site", {})
    content = intake.get("content", {})

    if brand.get("color_approach") == "derive_from_logo" and not assets.get("has_logo"):
        warnings.append(
            "COLOR: color_approach is 'derive_from_logo' but no logo exists. "
            "Change color_approach to 'start_from_scratch' or provide a logo."
        )

    if brand.get("color_approach") == "derive_from_website" and not assets.get("has_current_website"):
        warnings.append(
            "COLOR: color_approach is 'derive_from_website' but no current website exists."
        )

    if "playful" in brand.get("tone", []) and "corporate_formal" in brand.get("visual_style", []):
        warnings.append(
            "BRAND: 'playful' tone + 'corporate_formal' visual style is contradictory. Confirm with client."
        )

    if "luxurious" in brand.get("tone", []) and "vibrant_energetic" in brand.get("visual_style", []):
        warnings.append(
            "BRAND: 'luxurious' tone + 'vibrant_energetic' style rarely work together. Confirm with client."
        )

    if "services" in site.get("pages", []) and not content.get("services"):
        warnings.append(
            "CONTENT GAP: Services page is requested but no services were captured."
        )

    if "portfolio" in site.get("pages", []) and not assets.get("has_photography"):
        warnings.append(
            "CONTENT GAP: Portfolio page is requested but no photography assets exist."
        )

    if "testimonials_section" in site.get("features", []) and not content.get("testimonials"):
        warnings.append(
            "CONTENT GAP: Testimonials section is enabled but no testimonials were captured."
        )

    return warnings


# ─────────────────────────────────────────────
# Main
# ─────────────────────────────────────────────

def run_intake(output_path: Path | None = None):
    console.print()
    console.print(Panel(
        "[bold]Web Design Production Pipeline[/bold]\n"
        "[dim]Phase 1: Structured Client Intake[/dim]\n\n"
        "This session takes 30–60 minutes.\n"
        "Work through each section with the client. Answers are saved at the end.\n"
        "You can always edit the output JSON file afterward.",
        title="Welcome",
        border_style="blue",
        padding=(1, 2)
    ))

    intake = {
        "meta": {
            "intake_date": date.today().isoformat(),
            "intake_version": "1.0"
        },
        "business": collect_business(),
        "brand": collect_brand(),
        "content": collect_content(),
        "site": collect_site(),
        "assets": collect_assets(),
        "pain_points": collect_pain_points()
    }

    # Check for conflicts
    conflicts = check_conflicts(intake)
    if conflicts:
        console.print()
        console.print(Panel(
            "\n".join(f"  [yellow]⚠[/yellow]  {c}" for c in conflicts),
            title="[yellow]Conflicts Detected — Review Before Proceeding[/yellow]",
            border_style="yellow",
            padding=(0, 2)
        ))
        if not questionary.confirm(
            "Save anyway? (you can fix conflicts by editing the JSON file)"
        ).ask():
            console.print("[red]Intake not saved.[/red]")
            return

    # Determine output path
    if output_path is None:
        client_id = intake["business"]["name"].lower()
        client_id = "".join(c if c.isalnum() else "_" for c in client_id).strip("_")
        output_path = Path(f"{client_id}_intake.json")

    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(intake, f, indent=2, ensure_ascii=False)

    console.print()
    console.print(Panel(
        f"[green]Intake complete and saved.[/green]\n\n"
        f"File: [bold]{output_path}[/bold]\n\n"
        f"Next step:\n"
        f"[dim]python ../02-color-extraction/extract_colors.py {output_path}[/dim]\n\n"
        f"Or validate this file:\n"
        f"[dim]python validate_intake.py {output_path}[/dim]",
        title="Done",
        border_style="green",
        padding=(1, 2)
    ))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Phase 1: Structured Client Intake")
    parser.add_argument("--output", "-o", help="Output file path (default: <client_name>_intake.json)")
    args = parser.parse_args()
    run_intake(Path(args.output) if args.output else None)
