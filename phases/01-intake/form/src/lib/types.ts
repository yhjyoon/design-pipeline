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
