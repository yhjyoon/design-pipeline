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
              <Label htmlFor="secondary_hex">Secondary color <span className="text-muted-foreground text-xs">(optional)</span></Label>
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
