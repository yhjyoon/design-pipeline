// components/intake/Step4Site.tsx
"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import type { SiteRequirements, PageType, CTAAction, CTAActionExtended, ConversionGoal, SiteFeature } from "@/lib/types";
import { validateStep4 } from "@/lib/validate";
import { useState } from "react";

interface Props {
  data: Partial<SiteRequirements>;
  onChange: (data: Partial<SiteRequirements>) => void;
  onNext: () => void;
  onBack: () => void;
}

const PAGES: { value: PageType; label: string }[] = [
  { value: "home", label: "Home" },
  { value: "about", label: "About" },
  { value: "services", label: "Services" },
  { value: "products", label: "Products" },
  { value: "portfolio", label: "Portfolio" },
  { value: "contact", label: "Contact" },
  { value: "pricing", label: "Pricing" },
  { value: "blog", label: "Blog" },
  { value: "faq", label: "FAQ" },
  { value: "team", label: "Team" },
];

const CTA_ACTIONS: { value: CTAAction; label: string }[] = [
  { value: "phone_call", label: "Phone call" },
  { value: "contact_form", label: "Contact form" },
  { value: "email", label: "Email" },
  { value: "booking", label: "Book appointment" },
  { value: "quote_request", label: "Request a quote" },
  { value: "purchase", label: "Purchase" },
  { value: "download", label: "Download" },
];

const CTA_ACTIONS_EXTENDED: { value: CTAActionExtended; label: string }[] = [
  ...CTA_ACTIONS,
  { value: "learn_more", label: "Learn more" },
];

const CONVERSION_GOALS: { value: ConversionGoal; label: string }[] = [
  { value: "phone_call", label: "Phone calls" },
  { value: "form_submission", label: "Form submissions" },
  { value: "email_signup", label: "Email sign-ups" },
  { value: "purchase", label: "Purchases" },
  { value: "quote_request", label: "Quote requests" },
  { value: "appointment_booking", label: "Appointment bookings" },
  { value: "download", label: "Downloads" },
];

const FEATURES: { value: SiteFeature; label: string }[] = [
  { value: "contact_form", label: "Contact form" },
  { value: "newsletter_signup", label: "Newsletter sign-up" },
  { value: "gallery", label: "Photo gallery" },
  { value: "testimonials_section", label: "Testimonials section" },
  { value: "pricing_table", label: "Pricing table" },
  { value: "booking_system", label: "Online booking" },
  { value: "map_embed", label: "Map embed" },
  { value: "social_feed", label: "Social media feed" },
  { value: "search", label: "Site search" },
];

function toggleArray<T>(arr: T[], val: T): T[] {
  return arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val];
}

export function Step4Site({ data, onChange, onNext, onBack }: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showSecondaryCTA, setShowSecondaryCTA] = useState(!!data.secondary_cta);

  function update<K extends keyof SiteRequirements>(field: K, value: SiteRequirements[K]) {
    onChange({ ...data, [field]: value });
  }

  function togglePage(page: PageType) {
    if (page === "home") return; // locked
    const pages = data.pages ?? ["home"];
    update("pages", toggleArray(pages, page));
  }

  function handleNext() {
    const errs = validateStep4(data);
    setErrors(errs);
    if (Object.keys(errs).length === 0) onNext();
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold">Site Requirements</h2>
        <p className="text-muted-foreground mt-1">What pages and features does the site need?</p>
      </div>

      {/* Pages */}
      <div className="space-y-3">
        <Label>Pages to include</Label>
        <p className="text-xs text-muted-foreground">Home is always required.</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {PAGES.map((p) => {
            const isHome = p.value === "home";
            const checked = (data.pages ?? ["home"]).includes(p.value);
            return (
              <label key={p.value} className={cn("flex items-center gap-2 p-2.5 rounded-lg border cursor-pointer transition-colors",
                checked ? "border-primary bg-primary/5" : "border-border",
                isHome && "opacity-60 cursor-not-allowed"
              )}>
                <Checkbox checked={checked} onCheckedChange={() => togglePage(p.value)} disabled={isHome} />
                <span className="text-sm">{p.label}</span>
                {isHome && <span className="text-xs text-muted-foreground ml-auto">required</span>}
              </label>
            );
          })}
        </div>
      </div>

      {/* Primary CTA */}
      <div className="space-y-3">
        <Label>Primary call-to-action <span className="text-destructive">*</span></Label>
        <p className="text-xs text-muted-foreground">The main action button on the site. What do you want visitors to do?</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label className="text-xs">Button text</Label>
            <Input value={data.primary_cta?.text ?? ""} onChange={(e) => update("primary_cta", { ...data.primary_cta, text: e.target.value, action: data.primary_cta?.action ?? "contact_form" })} placeholder="Request Service Today" />
            {errors.primary_cta_text && <p className="text-sm text-destructive">{errors.primary_cta_text}</p>}
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">What it does</Label>
            <Select value={data.primary_cta?.action ?? ""} onValueChange={(v) => update("primary_cta", { ...data.primary_cta, action: v as CTAAction, text: data.primary_cta?.text ?? "" })}>
              <SelectTrigger><SelectValue placeholder="Select action..." /></SelectTrigger>
              <SelectContent>
                {CTA_ACTIONS.map((a) => <SelectItem key={a.value} value={a.value}>{a.label}</SelectItem>)}
              </SelectContent>
            </Select>
            {errors.primary_cta_action && <p className="text-sm text-destructive">{errors.primary_cta_action}</p>}
          </div>
        </div>
      </div>

      {/* Secondary CTA */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <Checkbox id="secondary_cta_toggle" checked={showSecondaryCTA} onCheckedChange={(v) => {
            setShowSecondaryCTA(!!v);
            if (!v) update("secondary_cta", undefined);
          }} />
          <Label htmlFor="secondary_cta_toggle" className="cursor-pointer">Add a secondary CTA button <span className="text-muted-foreground text-xs">(optional)</span></Label>
        </div>
        {showSecondaryCTA && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pl-6">
            <div className="space-y-1.5">
              <Label className="text-xs">Button text</Label>
              <Input value={data.secondary_cta?.text ?? ""} onChange={(e) => update("secondary_cta", { ...data.secondary_cta, text: e.target.value, action: data.secondary_cta?.action ?? "learn_more" })} placeholder="Call (916) 555-0182" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">What it does</Label>
              <Select value={data.secondary_cta?.action ?? ""} onValueChange={(v) => update("secondary_cta", { ...data.secondary_cta, action: v as CTAActionExtended, text: data.secondary_cta?.text ?? "" })}>
                <SelectTrigger><SelectValue placeholder="Select action..." /></SelectTrigger>
                <SelectContent>
                  {CTA_ACTIONS_EXTENDED.map((a) => <SelectItem key={a.value} value={a.value}>{a.label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
        )}
      </div>

      {/* Conversion goals */}
      <div className="space-y-3">
        <Label>Conversion goals <span className="text-destructive">*</span></Label>
        <p className="text-xs text-muted-foreground">What counts as a win? Select all that apply.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {CONVERSION_GOALS.map((g) => {
            const checked = (data.conversion_goals ?? []).includes(g.value);
            return (
              <label key={g.value} className={cn("flex items-center gap-2 p-2.5 rounded-lg border cursor-pointer transition-colors",
                checked ? "border-primary bg-primary/5" : "border-border"
              )}>
                <Checkbox checked={checked} onCheckedChange={() => update("conversion_goals", toggleArray(data.conversion_goals ?? [], g.value))} />
                <span className="text-sm">{g.label}</span>
              </label>
            );
          })}
        </div>
        {errors.conversion_goals && <p className="text-sm text-destructive">{errors.conversion_goals}</p>}
      </div>

      {/* Features */}
      <div className="space-y-3">
        <Label>Site features <span className="text-muted-foreground text-xs">(optional)</span></Label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {FEATURES.map((f) => {
            const checked = (data.features ?? []).includes(f.value);
            return (
              <label key={f.value} className={cn("flex items-center gap-2 p-2.5 rounded-lg border cursor-pointer transition-colors",
                checked ? "border-primary bg-primary/5" : "border-border"
              )}>
                <Checkbox checked={checked} onCheckedChange={() => update("features", toggleArray(data.features ?? [], f.value))} />
                <span className="text-sm">{f.label}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="outline" className="flex-1" onClick={onBack}>← Back</Button>
        <Button className="flex-1" onClick={handleNext}>Next: Assets →</Button>
      </div>
    </div>
  );
}
