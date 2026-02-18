import {
  validateStep1,
  validateStep2,
  validateStep4,
  detectConflicts,
} from "../validate";
import { EMPTY_FORM_STATE } from "../types";
import type { IntakeFormState } from "../types";

function makeState(overrides: Partial<IntakeFormState>): IntakeFormState {
  return { ...EMPTY_FORM_STATE, ...overrides };
}

describe("validateStep1 (Business Identity)", () => {
  it("fails when name is empty", () => {
    const state = makeState({
      business: {
        name: "",
        type: "service",
        industry: "HVAC",
        description: "A business that does things in the world.",
        target_audience: ["homeowners"],
        differentiators: ["fast"],
      },
    });
    const errors = validateStep1(state.business);
    expect(errors.name).toBeTruthy();
  });

  it("fails when description is too short", () => {
    const state = makeState({
      business: {
        name: "Acme",
        type: "service",
        industry: "HVAC",
        description: "Too short.",
        target_audience: ["homeowners"],
        differentiators: ["fast"],
      },
    });
    const errors = validateStep1(state.business);
    expect(errors.description).toBeTruthy();
  });

  it("fails when target_audience is empty", () => {
    const state = makeState({
      business: {
        name: "Acme",
        type: "service",
        industry: "HVAC",
        description: "A business that does things for people who need things done.",
        target_audience: [],
        differentiators: ["fast"],
      },
    });
    const errors = validateStep1(state.business);
    expect(errors.target_audience).toBeTruthy();
  });

  it("passes with valid data", () => {
    const errors = validateStep1({
      name: "Acme HVAC",
      type: "service",
      industry: "HVAC",
      description: "We install and repair heating and cooling systems for homeowners.",
      target_audience: ["homeowners"],
      differentiators: ["fast service"],
    });
    expect(Object.keys(errors)).toHaveLength(0);
  });
});

describe("validateStep2 (Brand Personality)", () => {
  it("fails when tone is empty", () => {
    const errors = validateStep2({
      tone: [],
      visual_style: ["clean_minimal"],
      color_approach: "start_from_scratch",
      avoid_styles: [],
      reference_sites_liked: [],
      reference_sites_disliked: [],
    });
    expect(errors.tone).toBeTruthy();
  });

  it("fails when color_approach is specify_manually but no hex provided", () => {
    const errors = validateStep2({
      tone: ["professional"],
      visual_style: ["clean_minimal"],
      color_approach: "specify_manually",
      avoid_styles: [],
      reference_sites_liked: [],
      reference_sites_disliked: [],
    });
    expect(errors.specified_colors).toBeTruthy();
  });

  it("passes when specify_manually has a valid hex", () => {
    const errors = validateStep2({
      tone: ["professional"],
      visual_style: ["clean_minimal"],
      color_approach: "specify_manually",
      specified_colors: { primary: "#1A2B3C" },
      avoid_styles: [],
      reference_sites_liked: [],
      reference_sites_disliked: [],
    });
    expect(errors.specified_colors).toBeUndefined();
  });
});

describe("validateStep4 (Site Requirements)", () => {
  it("fails when primary_cta text is empty", () => {
    const errors = validateStep4({
      pages: ["home"],
      primary_cta: { text: "", action: "contact_form" },
      conversion_goals: ["form_submission"],
      features: [],
    });
    expect(errors.primary_cta_text).toBeTruthy();
  });

  it("fails when conversion_goals is empty", () => {
    const errors = validateStep4({
      pages: ["home"],
      primary_cta: { text: "Get Quote", action: "contact_form" },
      conversion_goals: [],
      features: [],
    });
    expect(errors.conversion_goals).toBeTruthy();
  });
});

describe("detectConflicts", () => {
  it("warns when color_approach is derive_from_logo but no logo", () => {
    const state: IntakeFormState = {
      ...EMPTY_FORM_STATE,
      brand: { ...EMPTY_FORM_STATE.brand, color_approach: "derive_from_logo" },
      assets: { ...EMPTY_FORM_STATE.assets, has_logo: false },
    };
    const warnings = detectConflicts(state);
    expect(warnings.some((w) => w.includes("logo"))).toBe(true);
  });

  it("no warnings when data is consistent", () => {
    const state: IntakeFormState = {
      ...EMPTY_FORM_STATE,
      brand: { ...EMPTY_FORM_STATE.brand, color_approach: "derive_from_logo" },
      assets: { ...EMPTY_FORM_STATE.assets, has_logo: true },
    };
    const warnings = detectConflicts(state);
    expect(warnings).toHaveLength(0);
  });
});
