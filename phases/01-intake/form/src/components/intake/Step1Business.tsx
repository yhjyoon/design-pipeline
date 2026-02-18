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
            <Input id="city" value={data.location?.city ?? ""} onChange={(e) => update("location", { ...data.location, city: e.target.value, state: data.location?.state ?? "", service_area: data.location?.service_area ?? "local" })} placeholder="Sacramento" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="state" className="text-xs">State / Province</Label>
            <Input id="state" value={data.location?.state ?? ""} onChange={(e) => update("location", { ...data.location, city: data.location?.city ?? "", state: e.target.value, service_area: data.location?.service_area ?? "local" })} placeholder="CA" />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs">Service area reach</Label>
          <Select value={data.location?.service_area ?? ""} onValueChange={(v) => update("location", { ...data.location, city: data.location?.city ?? "", state: data.location?.state ?? "", service_area: v as ServiceArea })}>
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
