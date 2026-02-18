// lib/validate.ts
// Step-level validators and conflict detector.
// Returns an object of { fieldName: errorMessage } — empty object = valid.

import type {
  BusinessIdentity, BrandPersonality, Content,
  SiteRequirements, Assets, IntakeFormState
} from "./types";

type Errors = Record<string, string>;

export function validateStep1(business: Partial<BusinessIdentity>): Errors {
  const errors: Errors = {};
  if (!business.name?.trim()) errors.name = "Business name is required.";
  if (!business.type) errors.type = "Business type is required.";
  if (!business.industry?.trim()) errors.industry = "Industry is required.";
  if (!business.description?.trim() || business.description.trim().length < 20)
    errors.description = "Please write at least 20 characters describing the business.";
  if (!business.target_audience?.length)
    errors.target_audience = "Add at least one target audience segment.";
  if (!business.differentiators?.length)
    errors.differentiators = "Add at least one differentiator.";
  return errors;
}

export function validateStep2(brand: Partial<BrandPersonality>): Errors {
  const errors: Errors = {};
  if (!brand.tone?.length) errors.tone = "Select at least one tone.";
  if ((brand.tone?.length ?? 0) > 3) errors.tone = "Select no more than 3 tones.";
  if (!brand.visual_style?.length) errors.visual_style = "Select at least one visual style.";
  if ((brand.visual_style?.length ?? 0) > 2) errors.visual_style = "Select no more than 2 styles.";
  if (!brand.color_approach) errors.color_approach = "Select a color approach.";
  if (brand.color_approach === "specify_manually") {
    const hex = brand.specified_colors?.primary;
    if (!hex || !/^#[0-9A-Fa-f]{6}$/.test(hex))
      errors.specified_colors = "Enter a valid primary hex color (e.g. #1A2B3C).";
  }
  return errors;
}

export function validateStep3(content: Partial<Content>): Errors {
  const errors: Errors = {};
  if (!content.headline?.trim()) errors.headline = "A hero headline is required.";
  if (!content.subheadline?.trim()) errors.subheadline = "A subheadline is required.";
  if (!content.services?.length) errors.services = "Add at least one service or product.";
  content.services?.forEach((svc, i) => {
    if (!svc.name?.trim()) errors[`service_${i}_name`] = "Service name is required.";
    if (!svc.description?.trim() || svc.description.length < 10)
      errors[`service_${i}_description`] = "Add a description (at least 10 characters).";
  });
  return errors;
}

export function validateStep4(site: Partial<SiteRequirements>): Errors {
  const errors: Errors = {};
  if (!site.primary_cta?.text?.trim()) errors.primary_cta_text = "Primary CTA button text is required.";
  if (!site.primary_cta?.action) errors.primary_cta_action = "Select what the primary CTA does.";
  if (!site.conversion_goals?.length) errors.conversion_goals = "Select at least one conversion goal.";
  return errors;
}

export function validateStep5(_assets: Partial<Assets>): Errors {
  // No required fields — all are boolean toggles with sensible defaults
  return {};
}

export function validateStep6(_pain_points: unknown): Errors {
  // All pain point fields are optional
  return {};
}

export function detectConflicts(state: IntakeFormState): string[] {
  const warnings: string[] = [];
  const { brand, assets, site, content } = state;

  if (brand.color_approach === "derive_from_logo" && !assets.has_logo)
    warnings.push("Color approach is set to 'derive from logo' but no logo is available. Change the color approach or confirm a logo will be provided.");

  if (brand.color_approach === "derive_from_website" && !assets.has_current_website)
    warnings.push("Color approach is set to 'derive from website' but no current website is listed.");

  if (site.pages?.includes("portfolio") && !assets.has_photography)
    warnings.push("Portfolio page selected but no photography assets are available.");

  if (site.features?.includes("testimonials_section") && !content.testimonials?.length)
    warnings.push("Testimonials section feature selected but no testimonials were added.");

  return warnings;
}
