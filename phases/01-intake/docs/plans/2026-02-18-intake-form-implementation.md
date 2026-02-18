# Intake Form Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a Next.js multi-step web form that collects structured client intake data and outputs a validated `intake.json` file, deployable to GitHub Pages.

**Architecture:** Client-side only Next.js static export. React state holds form data, localStorage persists drafts, browser File API triggers JSON download. Six sequential steps with inline validation. Completion screen shows Brand Brief summary.

**Tech Stack:** Next.js 15 (App Router, TypeScript, static export), Tailwind CSS, shadcn/ui, localStorage, no backend.

---

## Parallel Build Tracks

This plan has three tracks that can run in parallel after Task 1 (scaffolding):

- **Track A** — Pure logic: types, storage, validation utilities (Tasks 2–4)
- **Track B** — UI foundation: shadcn/ui setup, StepIndicator (Tasks 5–6)
- **Track C** — Step components (Tasks 7–12, depend on Track A completing first)

Merge point: Task 13 (main intake page) depends on Tracks A, B, C all complete.

---

## Task 1: Scaffold Next.js Project

**Files:**
- Create: `phases/01-intake/form/` (entire Next.js project)

**Step 1: Run create-next-app**

```bash
cd "phases/01-intake"
npx create-next-app@latest form --typescript --tailwind --app --src-dir --import-alias "@/*" --yes
```

Expected: `phases/01-intake/form/` created with Next.js app structure.

**Step 2: Verify it runs**

```bash
cd phases/01-intake/form
npm run dev
```

Open `http://localhost:3000` — should see default Next.js page.

**Step 3: Configure static export in `next.config.ts`**

Replace the entire file with:

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // basePath set at deploy time for GitHub Pages
};

export default nextConfig;
```

**Step 4: Clean up default files**

Delete: `src/app/page.tsx` contents (replace with redirect below).

Replace `src/app/page.tsx` with:

```typescript
import { redirect } from "next/navigation";

export default function Home() {
  redirect("/intake");
}
```

Replace `src/app/globals.css` — keep only Tailwind directives:

```css
@import "tailwindcss";
```

**Step 5: Commit**

```bash
git add phases/01-intake/form/
git commit -m "scaffold next.js intake form project"
```

---

## Task 2: TypeScript Types (Track A)

**Files:**
- Create: `phases/01-intake/form/src/lib/types.ts`

**Step 1: Create types.ts — exact mirror of intake.schema.json**

```typescript
// lib/types.ts
// TypeScript types that mirror phases/01-intake/schema/intake.schema.json exactly.
// If the schema changes, update these types to match.

export type BusinessType =
  | "service" | "product" | "professional_services"
  | "retail" | "restaurant" | "nonprofit" | "other";

export type ServiceArea = "local" | "regional" | "national" | "international";

export interface BusinessLocation {
  city: string;
  state: string;
  country?: string;
  service_area: ServiceArea;
}

export interface BusinessIdentity {
  name: string;
  tagline?: string | null;
  type: BusinessType;
  industry: string;
  description: string;
  target_audience: string[];
  differentiators: string[];
  location?: BusinessLocation;
}

export type BrandTone =
  | "professional" | "friendly" | "bold" | "minimal" | "luxurious"
  | "playful" | "authoritative" | "approachable" | "innovative" | "traditional";

export type VisualStyle =
  | "clean_minimal" | "bold_graphic" | "warm_organic" | "corporate_formal"
  | "modern_tech" | "classic_timeless" | "vibrant_energetic";

export type ColorApproach =
  | "derive_from_logo" | "derive_from_website"
  | "specify_manually" | "start_from_scratch";

export type AvoidStyle =
  | "dark_mode" | "bright_colors" | "heavy_gradients" | "drop_shadows"
  | "heavy_animations" | "serif_fonts" | "script_fonts" | "all_caps" | "busy_patterns";

export interface BrandPersonality {
  tone: BrandTone[];
  visual_style: VisualStyle[];
  color_approach: ColorApproach;
  specified_colors?: { primary: string; secondary?: string };
  avoid_styles: AvoidStyle[];
  reference_sites_liked: Array<{ url: string; reason: string }>;
  reference_sites_disliked: Array<{ url: string; reason: string }>;
}

export interface Service {
  name: string;
  description: string;
  price?: string | null;
}

export interface Testimonial {
  text: string;
  author_name: string;
  author_company?: string | null;
  author_title?: string | null;
}

export interface SocialProof {
  years_in_business?: number;
  clients_served?: number;
  stat_1?: { value: string; label: string };
  stat_2?: { value: string; label: string };
}

export interface Content {
  headline: string;
  subheadline: string;
  about_text?: string | null;
  services: Service[];
  testimonials: Testimonial[];
  social_proof?: SocialProof | null;
}

export type PageType =
  | "home" | "about" | "services" | "products" | "portfolio"
  | "contact" | "pricing" | "blog" | "faq" | "team";

export type CTAAction =
  | "phone_call" | "contact_form" | "email" | "booking"
  | "quote_request" | "purchase" | "download";

export type CTAActionExtended = CTAAction | "learn_more";

export type ConversionGoal =
  | "phone_call" | "form_submission" | "email_signup" | "purchase"
  | "quote_request" | "appointment_booking" | "download";

export type SiteFeature =
  | "contact_form" | "newsletter_signup" | "gallery" | "testimonials_section"
  | "pricing_table" | "booking_system" | "map_embed" | "social_feed" | "search";

export interface SiteRequirements {
  pages: PageType[];
  primary_cta: { text: string; action: CTAAction };
  secondary_cta?: { text: string; action: CTAActionExtended };
  conversion_goals: ConversionGoal[];
  features: SiteFeature[];
}

export type LogoFormat =
  | "svg" | "png_transparent" | "png_white" | "png_color" | "ai" | "eps" | "jpg";

export interface Assets {
  has_logo: boolean;
  logo_files: string[];
  logo_formats: LogoFormat[];
  has_brand_guidelines: boolean;
  brand_guidelines_file?: string | null;
  has_current_website: boolean;
  current_website_url?: string | null;
  has_photography: boolean;
  photography_files: string[];
  has_video: boolean;
  video_files: string[];
}

export type CurrentProblem =
  | "looks_outdated" | "not_mobile_friendly" | "slow_loading"
  | "hard_to_navigate" | "poor_seo" | "no_online_presence"
  | "not_converting" | "hard_to_update" | "embarrassing_to_share";

export interface PainPoints {
  current_problems: CurrentProblem[];
  must_change?: string | null;
  must_keep?: string | null;
  additional_notes?: string | null;
}

export interface ClientIntake {
  meta: { intake_date: string; intake_version: string; client_id?: string };
  business: BusinessIdentity;
  brand: BrandPersonality;
  content: Content;
  site: SiteRequirements;
  assets: Assets;
  pain_points?: PainPoints;
}

// Partial form state — built up step by step
export interface IntakeFormState {
  meta: ClientIntake["meta"];
  business: Partial<BusinessIdentity>;
  brand: Partial<BrandPersonality>;
  content: Partial<Content>;
  site: Partial<SiteRequirements>;
  assets: Partial<Assets>;
  pain_points: Partial<PainPoints>;
}

export const EMPTY_FORM_STATE: IntakeFormState = {
  meta: { intake_date: "", intake_version: "1.0" },
  business: {},
  brand: { tone: [], visual_style: [], avoid_styles: [], reference_sites_liked: [], reference_sites_disliked: [] },
  content: { services: [], testimonials: [] },
  site: { pages: ["home"], conversion_goals: [], features: [] },
  assets: { has_logo: false, logo_files: [], logo_formats: [], has_brand_guidelines: false, has_current_website: false, has_photography: false, photography_files: [], has_video: false, video_files: [] },
  pain_points: { current_problems: [] },
};
```

**Step 2: Verify TypeScript compiles**

```bash
cd phases/01-intake/form
npx tsc --noEmit
```

Expected: No errors.

**Step 3: Commit**

```bash
git add phases/01-intake/form/src/lib/types.ts
git commit -m "add typescript types for intake form"
```

---

## Task 3: localStorage Utilities (Track A)

**Files:**
- Create: `phases/01-intake/form/src/lib/storage.ts`

**Step 1: Create storage.ts**

```typescript
// lib/storage.ts
// Saves and loads intake form draft from localStorage.
// Key is versioned so stale drafts from old schema versions don't cause issues.

import { IntakeFormState, EMPTY_FORM_STATE } from "./types";

const STORAGE_KEY = "intake_draft_v1";

export function saveDraft(state: IntakeFormState): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function loadDraft(): IntakeFormState | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as IntakeFormState;
  } catch {
    return null;
  }
}

export function clearDraft(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}

export function hasDraft(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(STORAGE_KEY) !== null;
}
```

**Step 2: Commit**

```bash
git add phases/01-intake/form/src/lib/storage.ts
git commit -m "add localStorage draft utilities"
```

---

## Task 4: Validation Utilities (Track A)

**Files:**
- Create: `phases/01-intake/form/src/lib/validate.ts`

**Step 1: Install Jest + React Testing Library**

```bash
cd phases/01-intake/form
npm install --save-dev jest @types/jest jest-environment-jsdom ts-jest
```

Add `jest.config.ts` at `phases/01-intake/form/jest.config.ts`:

```typescript
import type { Config } from "jest";

const config: Config = {
  testEnvironment: "node",
  transform: { "^.+\\.tsx?$": ["ts-jest", {}] },
  moduleNameMapper: { "^@/(.*)$": "<rootDir>/src/$1" },
};

export default config;
```

Add to `package.json` scripts: `"test": "jest"`.

**Step 2: Write failing tests first**

Create `phases/01-intake/form/src/lib/__tests__/validate.test.ts`:

```typescript
import {
  validateStep1,
  validateStep2,
  validateStep4,
  validateStep5,
  detectConflicts,
} from "../validate";
import { EMPTY_FORM_STATE } from "../types";
import type { IntakeFormState } from "../types";

function makeState(overrides: Partial<IntakeFormState>): IntakeFormState {
  return { ...EMPTY_FORM_STATE, ...overrides };
}

describe("validateStep1 (Business Identity)", () => {
  it("fails when name is empty", () => {
    const state = makeState({ business: { name: "", type: "service", industry: "HVAC", description: "A business that does things in the world.", target_audience: ["homeowners"], differentiators: ["fast"] } });
    const errors = validateStep1(state.business);
    expect(errors.name).toBeTruthy();
  });

  it("fails when description is too short", () => {
    const state = makeState({ business: { name: "Acme", type: "service", industry: "HVAC", description: "Too short.", target_audience: ["homeowners"], differentiators: ["fast"] } });
    const errors = validateStep1(state.business);
    expect(errors.description).toBeTruthy();
  });

  it("fails when target_audience is empty", () => {
    const state = makeState({ business: { name: "Acme", type: "service", industry: "HVAC", description: "A business that does things for people who need things done.", target_audience: [], differentiators: ["fast"] } });
    const errors = validateStep1(state.business);
    expect(errors.target_audience).toBeTruthy();
  });

  it("passes with valid data", () => {
    const errors = validateStep1({ name: "Acme HVAC", type: "service", industry: "HVAC", description: "We install and repair heating and cooling systems for homeowners.", target_audience: ["homeowners"], differentiators: ["fast service"] });
    expect(Object.keys(errors)).toHaveLength(0);
  });
});

describe("validateStep2 (Brand Personality)", () => {
  it("fails when tone is empty", () => {
    const errors = validateStep2({ tone: [], visual_style: ["clean_minimal"], color_approach: "start_from_scratch", avoid_styles: [], reference_sites_liked: [], reference_sites_disliked: [] });
    expect(errors.tone).toBeTruthy();
  });

  it("fails when color_approach is specify_manually but no hex provided", () => {
    const errors = validateStep2({ tone: ["professional"], visual_style: ["clean_minimal"], color_approach: "specify_manually", avoid_styles: [], reference_sites_liked: [], reference_sites_disliked: [] });
    expect(errors.specified_colors).toBeTruthy();
  });

  it("passes when specify_manually has a valid hex", () => {
    const errors = validateStep2({ tone: ["professional"], visual_style: ["clean_minimal"], color_approach: "specify_manually", specified_colors: { primary: "#1A2B3C" }, avoid_styles: [], reference_sites_liked: [], reference_sites_disliked: [] });
    expect(errors.specified_colors).toBeUndefined();
  });
});

describe("validateStep4 (Site Requirements)", () => {
  it("fails when primary_cta text is empty", () => {
    const errors = validateStep4({ pages: ["home"], primary_cta: { text: "", action: "contact_form" }, conversion_goals: ["form_submission"], features: [] });
    expect(errors.primary_cta_text).toBeTruthy();
  });

  it("fails when conversion_goals is empty", () => {
    const errors = validateStep4({ pages: ["home"], primary_cta: { text: "Get Quote", action: "contact_form" }, conversion_goals: [], features: [] });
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
```

**Step 3: Run tests — expect failures**

```bash
cd phases/01-intake/form
npm test
```

Expected: All tests FAIL with "Cannot find module '../validate'".

**Step 4: Create validate.ts**

```typescript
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
```

**Step 5: Run tests — expect all to pass**

```bash
npm test
```

Expected: All tests PASS.

**Step 6: Commit**

```bash
git add phases/01-intake/form/src/lib/validate.ts phases/01-intake/form/src/lib/__tests__/validate.test.ts phases/01-intake/form/jest.config.ts
git commit -m "add form validation utilities with tests"
```

---

## Task 5: Install shadcn/ui (Track B)

**Files:** Auto-generated `src/components/ui/`

**Step 1: Initialize shadcn/ui**

```bash
cd phases/01-intake/form
npx shadcn@latest init
```

When prompted:
- Style: **Default**
- Base color: **Slate** (professional, neutral — matches the dark/professional design direction)
- CSS variables: **Yes**

**Step 2: Install all components needed for the form**

```bash
npx shadcn@latest add button card input label select checkbox textarea badge progress separator
```

**Step 3: Verify components exist**

```bash
ls src/components/ui/
```

Expected: `button.tsx`, `card.tsx`, `input.tsx`, `label.tsx`, `select.tsx`, `checkbox.tsx`, `textarea.tsx`, `badge.tsx`, `progress.tsx`, `separator.tsx`

**Step 4: Commit**

```bash
git add src/components/ui/ src/lib/utils.ts components.json
git commit -m "install shadcn/ui components for intake form"
```

---

## Task 6: StepIndicator Component (Track B)

**Files:**
- Create: `src/components/intake/StepIndicator.tsx`

**Step 1: Create StepIndicator.tsx**

```typescript
// components/intake/StepIndicator.tsx
// Progress bar and step names shown at the top of every form step.

"use client";

import { cn } from "@/lib/utils";

const STEPS = [
  { number: 1, label: "Business" },
  { number: 2, label: "Brand" },
  { number: 3, label: "Content" },
  { number: 4, label: "Site" },
  { number: 5, label: "Assets" },
  { number: 6, label: "Pain Points" },
];

interface StepIndicatorProps {
  currentStep: number; // 1–6
}

export function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <div className="w-full mb-8">
      {/* Step labels */}
      <div className="flex justify-between mb-2">
        {STEPS.map((step) => (
          <div
            key={step.number}
            className={cn(
              "text-xs font-medium transition-colors",
              step.number < currentStep && "text-primary",
              step.number === currentStep && "text-foreground",
              step.number > currentStep && "text-muted-foreground"
            )}
          >
            <span className="hidden sm:inline">{step.label}</span>
            <span className="sm:hidden">{step.number}</span>
          </div>
        ))}
      </div>

      {/* Progress segments */}
      <div className="flex gap-1">
        {STEPS.map((step) => (
          <div
            key={step.number}
            className={cn(
              "h-1.5 flex-1 rounded-full transition-colors",
              step.number < currentStep && "bg-primary",
              step.number === currentStep && "bg-primary/60",
              step.number > currentStep && "bg-muted"
            )}
          />
        ))}
      </div>

      {/* Current step label */}
      <p className="text-sm text-muted-foreground mt-2">
        Step {currentStep} of {STEPS.length}
      </p>
    </div>
  );
}
```

**Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

**Step 3: Commit**

```bash
git add src/components/intake/StepIndicator.tsx
git commit -m "add StepIndicator progress component"
```

---

## Task 7: Step 1 — Business Identity (Track C)

**Files:**
- Create: `src/components/intake/Step1Business.tsx`

**Step 1: Create Step1Business.tsx**

```typescript
// components/intake/Step1Business.tsx
"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { X, Plus } from "lucide-react";
import type { BusinessIdentity, BusinessType, ServiceArea } from "@/lib/types";
import { validateStep1 } from "@/lib/validate";
import { useState } from "react";

interface Props {
  data: Partial<BusinessIdentity>;
  onChange: (data: Partial<BusinessIdentity>) => void;
  onNext: () => void;
}

const BUSINESS_TYPES: { value: BusinessType; label: string }[] = [
  { value: "service", label: "Service business" },
  { value: "product", label: "Product business" },
  { value: "professional_services", label: "Professional services (law, finance, consulting)" },
  { value: "retail", label: "Retail" },
  { value: "restaurant", label: "Restaurant / food" },
  { value: "nonprofit", label: "Non-profit" },
  { value: "other", label: "Other" },
];

const SERVICE_AREAS: { value: ServiceArea; label: string }[] = [
  { value: "local", label: "Local (one city/town)" },
  { value: "regional", label: "Regional (multiple cities/counties)" },
  { value: "national", label: "National" },
  { value: "international", label: "International" },
];

export function Step1Business({ data, onChange, onNext }: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [newAudience, setNewAudience] = useState("");
  const [newDiff, setNewDiff] = useState("");

  function update(field: keyof BusinessIdentity, value: unknown) {
    onChange({ ...data, [field]: value });
  }

  function addAudience() {
    if (!newAudience.trim()) return;
    update("target_audience", [...(data.target_audience ?? []), newAudience.trim()]);
    setNewAudience("");
  }

  function removeAudience(i: number) {
    update("target_audience", (data.target_audience ?? []).filter((_, idx) => idx !== i));
  }

  function addDiff() {
    if (!newDiff.trim() || (data.differentiators ?? []).length >= 5) return;
    update("differentiators", [...(data.differentiators ?? []), newDiff.trim()]);
    setNewDiff("");
  }

  function removeDiff(i: number) {
    update("differentiators", (data.differentiators ?? []).filter((_, idx) => idx !== i));
  }

  function handleNext() {
    const errs = validateStep1(data);
    setErrors(errs);
    if (Object.keys(errs).length === 0) onNext();
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Business Identity</h2>
        <p className="text-muted-foreground mt-1">Who they are, what they do, who they serve.</p>
      </div>

      {/* Name */}
      <div className="space-y-1.5">
        <Label htmlFor="name">Business name <span className="text-destructive">*</span></Label>
        <Input id="name" value={data.name ?? ""} onChange={(e) => update("name", e.target.value)} placeholder="Riverside HVAC" />
        {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
      </div>

      {/* Tagline */}
      <div className="space-y-1.5">
        <Label htmlFor="tagline">Tagline <span className="text-muted-foreground text-xs">(optional)</span></Label>
        <Input id="tagline" value={data.tagline ?? ""} onChange={(e) => update("tagline", e.target.value)} placeholder="Comfort you can count on." />
      </div>

      {/* Type */}
      <div className="space-y-1.5">
        <Label>Type of business <span className="text-destructive">*</span></Label>
        <Select value={data.type ?? ""} onValueChange={(v) => update("type", v as BusinessType)}>
          <SelectTrigger><SelectValue placeholder="Select type..." /></SelectTrigger>
          <SelectContent>
            {BUSINESS_TYPES.map((t) => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}
          </SelectContent>
        </Select>
        {errors.type && <p className="text-sm text-destructive">{errors.type}</p>}
      </div>

      {/* Industry */}
      <div className="space-y-1.5">
        <Label htmlFor="industry">Industry <span className="text-destructive">*</span></Label>
        <Input id="industry" value={data.industry ?? ""} onChange={(e) => update("industry", e.target.value)} placeholder="e.g. HVAC, Legal, Landscaping" />
        {errors.industry && <p className="text-sm text-destructive">{errors.industry}</p>}
      </div>

      {/* Description */}
      <div className="space-y-1.5">
        <Label htmlFor="description">Describe the business <span className="text-destructive">*</span></Label>
        <p className="text-xs text-muted-foreground">1–3 sentences. What do they do, for whom, and where?</p>
        <Textarea id="description" value={data.description ?? ""} onChange={(e) => update("description", e.target.value)} rows={3} placeholder="Riverside HVAC installs and repairs heating and cooling systems for homeowners in the Sacramento area." />
        {errors.description && <p className="text-sm text-destructive">{errors.description}</p>}
      </div>

      {/* Target audience */}
      <div className="space-y-1.5">
        <Label>Target audience <span className="text-destructive">*</span></Label>
        <p className="text-xs text-muted-foreground">Who are their customers? Add one segment at a time.</p>
        <div className="flex gap-2">
          <Input value={newAudience} onChange={(e) => setNewAudience(e.target.value)} placeholder="e.g. Homeowners aged 35–65" onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addAudience())} />
          <Button type="button" variant="outline" size="sm" onClick={addAudience}><Plus className="h-4 w-4" /></Button>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          {(data.target_audience ?? []).map((a, i) => (
            <Badge key={i} variant="secondary" className="gap-1">{a}<button onClick={() => removeAudience(i)}><X className="h-3 w-3" /></button></Badge>
          ))}
        </div>
        {errors.target_audience && <p className="text-sm text-destructive">{errors.target_audience}</p>}
      </div>

      {/* Differentiators */}
      <div className="space-y-1.5">
        <Label>What makes them different <span className="text-destructive">*</span></Label>
        <p className="text-xs text-muted-foreground">Up to 5 things that set them apart from competitors.</p>
        <div className="flex gap-2">
          <Input value={newDiff} onChange={(e) => setNewDiff(e.target.value)} placeholder="e.g. Same-day service guarantee" onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addDiff())} disabled={(data.differentiators ?? []).length >= 5} />
          <Button type="button" variant="outline" size="sm" onClick={addDiff} disabled={(data.differentiators ?? []).length >= 5}><Plus className="h-4 w-4" /></Button>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          {(data.differentiators ?? []).map((d, i) => (
            <Badge key={i} variant="secondary" className="gap-1">{d}<button onClick={() => removeDiff(i)}><X className="h-3 w-3" /></button></Badge>
          ))}
        </div>
        {errors.differentiators && <p className="text-sm text-destructive">{errors.differentiators}</p>}
      </div>

      {/* Location */}
      <div className="space-y-3">
        <Label>Location</Label>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="city" className="text-xs">City</Label>
            <Input id="city" value={data.location?.city ?? ""} onChange={(e) => update("location", { ...data.location, city: e.target.value })} placeholder="Sacramento" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="state" className="text-xs">State / Province</Label>
            <Input id="state" value={data.location?.state ?? ""} onChange={(e) => update("location", { ...data.location, state: e.target.value })} placeholder="CA" />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs">Service area reach</Label>
          <Select value={data.location?.service_area ?? ""} onValueChange={(v) => update("location", { ...data.location, service_area: v as ServiceArea })}>
            <SelectTrigger><SelectValue placeholder="How far do they serve?" /></SelectTrigger>
            <SelectContent>
              {SERVICE_AREAS.map((s) => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button className="w-full" onClick={handleNext}>Next: Brand Personality →</Button>
    </div>
  );
}
```

**Step 2: Install lucide-react (icons)**

```bash
npm install lucide-react
```

**Step 3: Verify compiles**

```bash
npx tsc --noEmit
```

**Step 4: Commit**

```bash
git add src/components/intake/Step1Business.tsx
git commit -m "add Step1 Business Identity form component"
```

---

## Task 8: Step 2 — Brand Personality (Track C)

**Files:**
- Create: `src/components/intake/Step2Brand.tsx`

```typescript
// components/intake/Step2Brand.tsx
"use client";

import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { BrandPersonality, BrandTone, VisualStyle, ColorApproach, AvoidStyle } from "@/lib/types";
import { validateStep2 } from "@/lib/validate";
import { useState } from "react";
import { X, Plus } from "lucide-react";

interface Props {
  data: Partial<BrandPersonality>;
  onChange: (data: Partial<BrandPersonality>) => void;
  onNext: () => void;
  onBack: () => void;
}

const TONES: { value: BrandTone; label: string; description: string }[] = [
  { value: "professional", label: "Professional", description: "Polished and credible" },
  { value: "friendly", label: "Friendly", description: "Warm and personable" },
  { value: "bold", label: "Bold", description: "Confident and direct" },
  { value: "minimal", label: "Minimal", description: "Clean and understated" },
  { value: "luxurious", label: "Luxurious", description: "Premium and refined" },
  { value: "playful", label: "Playful", description: "Fun and energetic" },
  { value: "authoritative", label: "Authoritative", description: "Expert and trustworthy" },
  { value: "approachable", label: "Approachable", description: "Easy and accessible" },
  { value: "innovative", label: "Innovative", description: "Forward-thinking" },
  { value: "traditional", label: "Traditional", description: "Classic and established" },
];

const VISUAL_STYLES: { value: VisualStyle; label: string }[] = [
  { value: "clean_minimal", label: "Clean / Minimal" },
  { value: "bold_graphic", label: "Bold / Graphic" },
  { value: "warm_organic", label: "Warm / Organic" },
  { value: "corporate_formal", label: "Corporate / Formal" },
  { value: "modern_tech", label: "Modern / Tech" },
  { value: "classic_timeless", label: "Classic / Timeless" },
  { value: "vibrant_energetic", label: "Vibrant / Energetic" },
];

const COLOR_APPROACHES: { value: ColorApproach; label: string; description: string }[] = [
  { value: "derive_from_logo", label: "Derive from logo", description: "We'll extract colors from their logo" },
  { value: "derive_from_website", label: "Derive from website", description: "We'll pull colors from their current site" },
  { value: "specify_manually", label: "Specify manually", description: "I'll enter exact hex colors" },
  { value: "start_from_scratch", label: "Start fresh", description: "No existing brand — generate from personality" },
];

const AVOID_STYLES: { value: AvoidStyle; label: string }[] = [
  { value: "dark_mode", label: "Dark mode" },
  { value: "bright_colors", label: "Bright colors" },
  { value: "heavy_gradients", label: "Heavy gradients" },
  { value: "drop_shadows", label: "Drop shadows" },
  { value: "heavy_animations", label: "Heavy animations" },
  { value: "serif_fonts", label: "Serif fonts" },
  { value: "script_fonts", label: "Script / handwritten fonts" },
  { value: "all_caps", label: "All caps text" },
  { value: "busy_patterns", label: "Busy patterns / textures" },
];

function toggle<T>(arr: T[], val: T): T[] {
  return arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val];
}

export function Step2Brand({ data, onChange, onNext, onBack }: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [newLikedUrl, setNewLikedUrl] = useState("");
  const [newLikedReason, setNewLikedReason] = useState("");

  function update(field: keyof BrandPersonality, value: unknown) {
    onChange({ ...data, [field]: value });
  }

  function handleNext() {
    const errs = validateStep2(data);
    setErrors(errs);
    if (Object.keys(errs).length === 0) onNext();
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold">Brand Personality</h2>
        <p className="text-muted-foreground mt-1">How do they want to be perceived? Choose from the options — no open-ended answers here.</p>
      </div>

      {/* Tone */}
      <div className="space-y-3">
        <Label>Brand tone <span className="text-destructive">*</span></Label>
        <p className="text-xs text-muted-foreground">Select 1–3 that describe how the brand should feel to visitors.</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {TONES.map((t) => {
            const selected = (data.tone ?? []).includes(t.value);
            return (
              <button key={t.value} type="button"
                onClick={() => update("tone", toggle(data.tone ?? [], t.value))}
                className={cn("p-3 rounded-lg border text-left transition-colors",
                  selected ? "border-primary bg-primary/10" : "border-border hover:border-muted-foreground"
                )}>
                <div className="font-medium text-sm">{t.label}</div>
                <div className="text-xs text-muted-foreground">{t.description}</div>
              </button>
            );
          })}
        </div>
        {errors.tone && <p className="text-sm text-destructive">{errors.tone}</p>}
      </div>

      {/* Visual style */}
      <div className="space-y-3">
        <Label>Visual style <span className="text-destructive">*</span></Label>
        <p className="text-xs text-muted-foreground">Select 1–2.</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {VISUAL_STYLES.map((s) => {
            const selected = (data.visual_style ?? []).includes(s.value);
            return (
              <button key={s.value} type="button"
                onClick={() => update("visual_style", toggle(data.visual_style ?? [], s.value))}
                className={cn("p-3 rounded-lg border text-sm font-medium transition-colors",
                  selected ? "border-primary bg-primary/10" : "border-border hover:border-muted-foreground"
                )}>
                {s.label}
              </button>
            );
          })}
        </div>
        {errors.visual_style && <p className="text-sm text-destructive">{errors.visual_style}</p>}
      </div>

      {/* Color approach */}
      <div className="space-y-3">
        <Label>Color approach <span className="text-destructive">*</span></Label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {COLOR_APPROACHES.map((c) => (
            <button key={c.value} type="button"
              onClick={() => update("color_approach", c.value)}
              className={cn("p-3 rounded-lg border text-left transition-colors",
                data.color_approach === c.value ? "border-primary bg-primary/10" : "border-border hover:border-muted-foreground"
              )}>
              <div className="font-medium text-sm">{c.label}</div>
              <div className="text-xs text-muted-foreground">{c.description}</div>
            </button>
          ))}
        </div>

        {/* Hex picker — only shown when specify_manually */}
        {data.color_approach === "specify_manually" && (
          <div className="space-y-2 p-4 bg-muted/40 rounded-lg">
            <div className="space-y-1.5">
              <Label htmlFor="primary_hex">Primary color (hex) <span className="text-destructive">*</span></Label>
              <div className="flex gap-2 items-center">
                <Input id="primary_hex" value={data.specified_colors?.primary ?? ""} onChange={(e) => update("specified_colors", { ...data.specified_colors, primary: e.target.value })} placeholder="#1A2B3C" className="font-mono" />
                {data.specified_colors?.primary && /^#[0-9A-Fa-f]{6}$/.test(data.specified_colors.primary) && (
                  <div className="w-8 h-8 rounded border" style={{ backgroundColor: data.specified_colors.primary }} />
                )}
              </div>
              {errors.specified_colors && <p className="text-sm text-destructive">{errors.specified_colors}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="secondary_hex">Secondary color (optional)</Label>
              <div className="flex gap-2 items-center">
                <Input id="secondary_hex" value={data.specified_colors?.secondary ?? ""} onChange={(e) => update("specified_colors", { ...data.specified_colors, secondary: e.target.value || undefined })} placeholder="#FF6B35" className="font-mono" />
                {data.specified_colors?.secondary && /^#[0-9A-Fa-f]{6}$/.test(data.specified_colors.secondary) && (
                  <div className="w-8 h-8 rounded border" style={{ backgroundColor: data.specified_colors.secondary }} />
                )}
              </div>
            </div>
          </div>
        )}
        {errors.color_approach && <p className="text-sm text-destructive">{errors.color_approach}</p>}
      </div>

      {/* Avoid styles */}
      <div className="space-y-3">
        <Label>Styles to avoid <span className="text-muted-foreground text-xs">(optional)</span></Label>
        <div className="flex flex-wrap gap-2">
          {AVOID_STYLES.map((s) => {
            const selected = (data.avoid_styles ?? []).includes(s.value);
            return (
              <button key={s.value} type="button"
                onClick={() => update("avoid_styles", toggle(data.avoid_styles ?? [], s.value))}
                className={cn("px-3 py-1.5 rounded-full border text-sm transition-colors",
                  selected ? "border-destructive bg-destructive/10 text-destructive" : "border-border hover:border-muted-foreground"
                )}>
                {s.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Reference sites liked */}
      <div className="space-y-3">
        <Label>Websites they like <span className="text-muted-foreground text-xs">(optional)</span></Label>
        <p className="text-xs text-muted-foreground">Add sites for visual reference. Include a note on what they like about each.</p>
        {(data.reference_sites_liked ?? []).map((site, i) => (
          <div key={i} className="flex gap-2 items-start p-3 bg-muted/40 rounded-lg">
            <div className="flex-1 text-sm">
              <div className="font-medium">{site.url}</div>
              <div className="text-muted-foreground">{site.reason}</div>
            </div>
            <button onClick={() => update("reference_sites_liked", (data.reference_sites_liked ?? []).filter((_, idx) => idx !== i))}><X className="h-4 w-4" /></button>
          </div>
        ))}
        <div className="space-y-2">
          <Input value={newLikedUrl} onChange={(e) => setNewLikedUrl(e.target.value)} placeholder="https://example.com" />
          <Input value={newLikedReason} onChange={(e) => setNewLikedReason(e.target.value)} placeholder="Why do they like it?" />
          <Button type="button" variant="outline" size="sm" onClick={() => {
            if (newLikedUrl.trim() && newLikedReason.trim()) {
              update("reference_sites_liked", [...(data.reference_sites_liked ?? []), { url: newLikedUrl.trim(), reason: newLikedReason.trim() }]);
              setNewLikedUrl(""); setNewLikedReason("");
            }
          }}><Plus className="h-4 w-4 mr-1" /> Add site</Button>
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="outline" className="flex-1" onClick={onBack}>← Back</Button>
        <Button className="flex-1" onClick={handleNext}>Next: Content →</Button>
      </div>
    </div>
  );
}
```

**Step 2: Commit**

```bash
git add src/components/intake/Step2Brand.tsx
git commit -m "add Step2 Brand Personality form component"
```

---

## Tasks 9–12: Steps 3–6 (Track C)

Steps 3–6 follow the same pattern as Steps 1–2. Each is a self-contained component with:
- Props: `data`, `onChange`, `onNext`, `onBack`
- Local `errors` state, calls `validateStepN` on Next
- Commit after each

**Step 3 (Content) key fields:**
- `headline` and `subheadline`: Input fields
- `about_text`: Textarea
- `services`: Repeating section (add/remove rows with name, description, price)
- `testimonials`: Repeating section (text, author_name, author_company)
- `social_proof`: Optional section with years_in_business, clients_served, stat_1, stat_2

**Step 4 (Site Requirements) key fields:**
- `pages`: Checkbox grid, "home" is checked and disabled
- `primary_cta`: Two inputs — button text + action dropdown
- `secondary_cta`: Toggle to show/hide secondary CTA fields
- `conversion_goals`: Checkbox list
- `features`: Checkbox list

**Step 5 (Assets) key fields:**
- `has_logo`: Toggle → shows logo format checkboxes + file path input
- `has_brand_guidelines`: Toggle → shows file path input
- `has_current_website`: Toggle → shows URL input
- `has_photography`: Toggle → shows folder path input
- `has_video`: Toggle only

**Step 6 (Pain Points) key fields:**
- `current_problems`: Checkbox grid
- `must_change`: Textarea
- `must_keep`: Textarea
- `additional_notes`: Textarea

Commit message format:
```bash
git commit -m "add Step{N} {Section} form component"
```

---

## Task 13: Main Intake Page

**Files:**
- Create: `src/app/intake/page.tsx`

This page owns all form state and orchestrates step navigation.

```typescript
// app/intake/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { StepIndicator } from "@/components/intake/StepIndicator";
import { Step1Business } from "@/components/intake/Step1Business";
import { Step2Brand } from "@/components/intake/Step2Brand";
import { Step3Content } from "@/components/intake/Step3Content";
import { Step4Site } from "@/components/intake/Step4Site";
import { Step5Assets } from "@/components/intake/Step5Assets";
import { Step6PainPoints } from "@/components/intake/Step6PainPoints";
import { detectConflicts } from "@/lib/validate";
import { saveDraft, loadDraft } from "@/lib/storage";
import { EMPTY_FORM_STATE } from "@/lib/types";
import type { IntakeFormState } from "@/lib/types";

export default function IntakePage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<IntakeFormState>(EMPTY_FORM_STATE);
  const [conflicts, setConflicts] = useState<string[]>([]);

  // Load draft on mount
  useEffect(() => {
    const draft = loadDraft();
    if (draft) setForm(draft);
    const today = new Date().toISOString().split("T")[0];
    setForm((prev) => ({ ...prev, meta: { ...prev.meta, intake_date: today } }));
  }, []);

  // Save draft on every form change
  useEffect(() => {
    saveDraft(form);
    setConflicts(detectConflicts(form));
  }, [form]);

  function updateSection<K extends keyof IntakeFormState>(key: K, value: IntakeFormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function next() {
    if (step < 6) setStep((s) => s + 1);
    else router.push("/intake/complete?data=" + encodeURIComponent(JSON.stringify(form)));
  }

  function back() {
    if (step > 1) setStep((s) => s - 1);
  }

  return (
    <main className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Client Intake</h1>
          <p className="text-muted-foreground">Web Design Production Pipeline</p>
        </div>

        <StepIndicator currentStep={step} />

        {/* Conflict warnings */}
        {conflicts.length > 0 && (
          <div className="mb-4 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg space-y-1">
            {conflicts.map((c, i) => (
              <p key={i} className="text-sm text-yellow-700 dark:text-yellow-400">⚠ {c}</p>
            ))}
          </div>
        )}

        <Card>
          <CardContent className="p-6">
            {step === 1 && <Step1Business data={form.business} onChange={(v) => updateSection("business", v)} onNext={next} />}
            {step === 2 && <Step2Brand data={form.brand} onChange={(v) => updateSection("brand", v)} onNext={next} onBack={back} />}
            {step === 3 && <Step3Content data={form.content} onChange={(v) => updateSection("content", v)} onNext={next} onBack={back} />}
            {step === 4 && <Step4Site data={form.site} onChange={(v) => updateSection("site", v)} onNext={next} onBack={back} />}
            {step === 5 && <Step5Assets data={form.assets} onChange={(v) => updateSection("assets", v)} onNext={next} onBack={back} />}
            {step === 6 && <Step6PainPoints data={form.pain_points} onChange={(v) => updateSection("pain_points", v)} onNext={next} onBack={back} />}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
```

**Note:** Step 6's `onNext` triggers submission. Pass the complete form via URL query param (small payload) or use a shared context/store. For larger payloads, use sessionStorage instead.

**Commit:**
```bash
git add src/app/intake/page.tsx
git commit -m "add main intake page with step orchestration"
```

---

## Task 14: Brand Brief Completion Page

**Files:**
- Create: `src/app/intake/complete/page.tsx`

```typescript
// app/intake/complete/page.tsx
"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { clearDraft } from "@/lib/storage";
import type { IntakeFormState } from "@/lib/types";
import { Download, Copy, CheckCircle } from "lucide-react";

function CompletePage() {
  const params = useSearchParams();
  const [form, setForm] = useState<IntakeFormState | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const data = params.get("data");
    if (data) {
      try { setForm(JSON.parse(decodeURIComponent(data))); } catch { /* ignore */ }
    }
  }, [params]);

  function downloadJSON() {
    if (!form) return;
    const clientId = (form.business.name ?? "client").toLowerCase().replace(/[^a-z0-9]/g, "_");
    const blob = new Blob([JSON.stringify(form, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `${clientId}_intake.json`;
    a.click();
    URL.revokeObjectURL(url);
    clearDraft();
  }

  function copyJSON() {
    if (!form) return;
    navigator.clipboard.writeText(JSON.stringify(form, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (!form) return <div className="min-h-screen flex items-center justify-center"><p>Loading...</p></div>;

  return (
    <main className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex justify-center"><CheckCircle className="h-12 w-12 text-green-500" /></div>
          <h1 className="text-3xl font-bold">Intake Complete</h1>
          <p className="text-muted-foreground">Here's the brand brief we captured. Download the JSON to start the pipeline.</p>
        </div>

        {/* Brand summary card */}
        <Card>
          <CardHeader>
            <CardTitle>{form.business.name}</CardTitle>
            {form.business.tagline && <p className="text-muted-foreground italic">"{form.business.tagline}"</p>}
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-xs uppercase font-medium text-muted-foreground mb-2">Brand Tone</p>
              <div className="flex flex-wrap gap-2">
                {(form.brand.tone ?? []).map((t) => <Badge key={t} variant="default">{t}</Badge>)}
              </div>
            </div>
            <div>
              <p className="text-xs uppercase font-medium text-muted-foreground mb-2">Visual Style</p>
              <div className="flex flex-wrap gap-2">
                {(form.brand.visual_style ?? []).map((s) => <Badge key={s} variant="secondary">{s.replace(/_/g, " ")}</Badge>)}
              </div>
            </div>
            {form.brand.color_approach && (
              <div>
                <p className="text-xs uppercase font-medium text-muted-foreground mb-2">Color Approach</p>
                <div className="flex items-center gap-3">
                  <Badge variant="outline">{form.brand.color_approach.replace(/_/g, " ")}</Badge>
                  {form.brand.specified_colors?.primary && (
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded border" style={{ backgroundColor: form.brand.specified_colors.primary }} />
                      <span className="text-sm font-mono">{form.brand.specified_colors.primary}</span>
                      {form.brand.specified_colors.secondary && (
                        <>
                          <div className="w-6 h-6 rounded border" style={{ backgroundColor: form.brand.specified_colors.secondary }} />
                          <span className="text-sm font-mono">{form.brand.specified_colors.secondary}</span>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            <Separator />

            <div>
              <p className="text-xs uppercase font-medium text-muted-foreground mb-2">Services ({form.content.services?.length ?? 0})</p>
              <ul className="space-y-1">
                {(form.content.services ?? []).map((s, i) => <li key={i} className="text-sm">• {s.name}</li>)}
              </ul>
            </div>

            <div>
              <p className="text-xs uppercase font-medium text-muted-foreground mb-2">Pages</p>
              <div className="flex flex-wrap gap-1">
                {(form.site.pages ?? []).map((p) => <Badge key={p} variant="outline" className="text-xs">{p}</Badge>)}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* What happens next */}
        <Card>
          <CardHeader><CardTitle className="text-base">What happens next</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3 text-sm">
              {[
                { step: "2", title: "Color Extraction", desc: "We extract the dominant colors from your logo or website." },
                { step: "3", title: "Design Token System", desc: "A complete, WCAG-accessible design system is generated from your brand colors." },
                { step: "4", title: "Site Assembly", desc: "Website sections are assembled from a token-aware component library using your content." },
                { step: "5", title: "Quality Audit", desc: "Automated checks catch contrast failures, missing CTAs, and broken layouts before human review." },
              ].map((item) => (
                <div key={item.step} className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center shrink-0">{item.step}</div>
                  <div><span className="font-medium">{item.title}:</span> {item.desc}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Download buttons */}
        <div className="flex gap-3">
          <Button className="flex-1" size="lg" onClick={downloadJSON}><Download className="h-4 w-4 mr-2" />Download intake.json</Button>
          <Button variant="outline" size="lg" onClick={copyJSON}>{copied ? <CheckCircle className="h-4 w-4 mr-2 text-green-500" /> : <Copy className="h-4 w-4 mr-2" />}{copied ? "Copied!" : "Copy JSON"}</Button>
        </div>
      </div>
    </main>
  );
}

export default function CompletePageWrapper() {
  return <Suspense><CompletePage /></Suspense>;
}
```

**Commit:**
```bash
git add src/app/intake/complete/page.tsx
git commit -m "add Brand Brief completion page with JSON download"
```

---

## Task 15: End-to-End Verification

**Step 1: Start dev server**

```bash
cd phases/01-intake/form
npm run dev
```

**Step 2: Fill out the form with Riverside HVAC data**

Open `http://localhost:3000/intake`. Using `phases/01-intake/sample/riverside_hvac_intake.json` as reference, fill out all 6 steps.

**Checklist:**
- [ ] Step 1: Validation blocks "Next" when name is empty
- [ ] Step 2: Tone cards highlight on click, hex picker appears only for "specify manually"
- [ ] Step 2: Color swatch renders live as hex is typed
- [ ] Step 3: Services can be added and removed
- [ ] Step 5: Logo format checkboxes only appear when "has logo" is toggled on
- [ ] Conflict warning appears when "derive from logo" is selected + logo is toggled off
- [ ] Refresh mid-form → draft is restored exactly
- [ ] Complete form → Brand Brief screen shows correct data
- [ ] Download button → `riverside_hvac_intake.json` downloads

**Step 3: Validate the downloaded JSON**

```bash
cd phases/01-intake
python validate_intake.py riverside_hvac_intake.json
```

Expected: Passes with no errors (warnings about missing file paths are OK).

**Step 4: Test mobile layout**

In Chrome DevTools, set viewport to 375px width. Verify all steps are usable.

---

## Task 16: Commit and Push

```bash
cd phases/01-intake/form
npm run build
```

Expected: Build succeeds, output in `out/` directory.

```bash
cd ../../../
git add phases/01-intake/
git commit -m "complete phase 1 next.js intake form

- 6-step multi-step form with inline validation
- localStorage draft saving and restore
- Brand Brief completion screen with JSON download
- Static export ready for GitHub Pages"

git push
```
