// components/intake/Step3Content.tsx
"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { X, Plus } from "lucide-react";
import type { Content, Service, Testimonial } from "@/lib/types";
import { validateStep3 } from "@/lib/validate";
import { useState } from "react";

interface Props {
  data: Partial<Content>;
  onChange: (data: Partial<Content>) => void;
  onNext: () => void;
  onBack: () => void;
}

function emptyService(): Service {
  return { name: "", description: "", price: "" };
}

function emptyTestimonial(): Testimonial {
  return { text: "", author_name: "", author_company: "", author_title: "" };
}

export function Step3Content({ data, onChange, onNext, onBack }: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  function update<K extends keyof Content>(field: K, value: Content[K]) {
    onChange({ ...data, [field]: value });
  }

  function updateService(i: number, field: keyof Service, value: string) {
    const services = [...(data.services ?? [])];
    services[i] = { ...services[i], [field]: value };
    update("services", services);
  }

  function addService() {
    update("services", [...(data.services ?? []), emptyService()]);
  }

  function removeService(i: number) {
    update("services", (data.services ?? []).filter((_, idx) => idx !== i));
  }

  function updateTestimonial(i: number, field: keyof Testimonial, value: string) {
    const testimonials = [...(data.testimonials ?? [])];
    testimonials[i] = { ...testimonials[i], [field]: value };
    update("testimonials", testimonials);
  }

  function addTestimonial() {
    update("testimonials", [...(data.testimonials ?? []), emptyTestimonial()]);
  }

  function removeTestimonial(i: number) {
    update("testimonials", (data.testimonials ?? []).filter((_, idx) => idx !== i));
  }

  function handleNext() {
    const errs = validateStep3(data);
    setErrors(errs);
    if (Object.keys(errs).length === 0) onNext();
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold">Content</h2>
        <p className="text-muted-foreground mt-1">The words that will appear on the site. Enter what you have — this can be refined later.</p>
      </div>

      {/* Headline */}
      <div className="space-y-1.5">
        <Label htmlFor="headline">Hero headline <span className="text-destructive">*</span></Label>
        <p className="text-xs text-muted-foreground">The main headline visitors see first. Bold and benefit-focused.</p>
        <Input id="headline" value={data.headline ?? ""} onChange={(e) => update("headline", e.target.value)} placeholder="Sacramento's Most Trusted HVAC Service" />
        {errors.headline && <p className="text-sm text-destructive">{errors.headline}</p>}
      </div>

      {/* Subheadline */}
      <div className="space-y-1.5">
        <Label htmlFor="subheadline">Subheadline <span className="text-destructive">*</span></Label>
        <p className="text-xs text-muted-foreground">Supporting line that expands on the headline.</p>
        <Textarea id="subheadline" value={data.subheadline ?? ""} onChange={(e) => update("subheadline", e.target.value)} rows={2} placeholder="Same-day repairs, flat-rate pricing, and a 5-year warranty." />
        {errors.subheadline && <p className="text-sm text-destructive">{errors.subheadline}</p>}
      </div>

      {/* About text */}
      <div className="space-y-1.5">
        <Label htmlFor="about_text">About text <span className="text-muted-foreground text-xs">(optional)</span></Label>
        <p className="text-xs text-muted-foreground">2–4 paragraphs for the About page or section. Tell their story.</p>
        <Textarea id="about_text" value={data.about_text ?? ""} onChange={(e) => update("about_text", e.target.value)} rows={6} placeholder="Founded in 2003..." />
      </div>

      {/* Services */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <Label>Services / Products <span className="text-destructive">*</span></Label>
            <p className="text-xs text-muted-foreground mt-0.5">Add at least one.</p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={addService}><Plus className="h-4 w-4 mr-1" /> Add</Button>
        </div>
        {errors.services && <p className="text-sm text-destructive">{errors.services}</p>}
        {(data.services ?? []).map((svc, i) => (
          <Card key={i}>
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">Service {i + 1}</span>
                <button type="button" onClick={() => removeService(i)}><X className="h-4 w-4 text-muted-foreground" /></button>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Name <span className="text-destructive">*</span></Label>
                <Input value={svc.name} onChange={(e) => updateService(i, "name", e.target.value)} placeholder="AC Repair" />
                {errors[`service_${i}_name`] && <p className="text-sm text-destructive">{errors[`service_${i}_name`]}</p>}
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Description <span className="text-destructive">*</span></Label>
                <Textarea value={svc.description} onChange={(e) => updateService(i, "description", e.target.value)} rows={2} placeholder="Fast diagnosis and repair for all makes and models." />
                {errors[`service_${i}_description`] && <p className="text-sm text-destructive">{errors[`service_${i}_description`]}</p>}
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Price / starting price <span className="text-muted-foreground text-xs">(optional)</span></Label>
                <Input value={svc.price ?? ""} onChange={(e) => updateService(i, "price", e.target.value)} placeholder="From $89 diagnostic" />
              </div>
            </CardContent>
          </Card>
        ))}
        {(data.services ?? []).length === 0 && (
          <button type="button" onClick={addService} className="w-full border-2 border-dashed border-border rounded-lg p-6 text-sm text-muted-foreground hover:border-muted-foreground transition-colors">
            + Add your first service or product
          </button>
        )}
      </div>

      {/* Testimonials */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <Label>Testimonials <span className="text-muted-foreground text-xs">(optional)</span></Label>
            <p className="text-xs text-muted-foreground mt-0.5">Add real customer quotes.</p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={addTestimonial}><Plus className="h-4 w-4 mr-1" /> Add</Button>
        </div>
        {(data.testimonials ?? []).map((t, i) => (
          <Card key={i}>
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">Testimonial {i + 1}</span>
                <button type="button" onClick={() => removeTestimonial(i)}><X className="h-4 w-4 text-muted-foreground" /></button>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Quote</Label>
                <Textarea value={t.text} onChange={(e) => updateTestimonial(i, "text", e.target.value)} rows={3} placeholder="The technician explained everything clearly..." />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-xs">Author name</Label>
                  <Input value={t.author_name} onChange={(e) => updateTestimonial(i, "author_name", e.target.value)} placeholder="Sandra K." />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Company <span className="text-muted-foreground text-xs">(optional)</span></Label>
                  <Input value={t.author_company ?? ""} onChange={(e) => updateTestimonial(i, "author_company", e.target.value)} placeholder="Rosario's Kitchen" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Social proof */}
      <div className="space-y-3">
        <Label>Social proof stats <span className="text-muted-foreground text-xs">(optional)</span></Label>
        <p className="text-xs text-muted-foreground">Numbers that build trust. Shown as stat blocks.</p>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label className="text-xs">Years in business</Label>
            <Input type="number" value={data.social_proof?.years_in_business ?? ""} onChange={(e) => update("social_proof", { ...data.social_proof, years_in_business: parseInt(e.target.value) || undefined })} placeholder="22" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Customers served</Label>
            <Input type="number" value={data.social_proof?.clients_served ?? ""} onChange={(e) => update("social_proof", { ...data.social_proof, clients_served: parseInt(e.target.value) || undefined })} placeholder="3000" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label className="text-xs">Custom stat 1 — value</Label>
            <Input value={data.social_proof?.stat_1?.value ?? ""} onChange={(e) => update("social_proof", { ...data.social_proof, stat_1: { ...data.social_proof?.stat_1, value: e.target.value, label: data.social_proof?.stat_1?.label ?? "" } })} placeholder="5-Year" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Custom stat 1 — label</Label>
            <Input value={data.social_proof?.stat_1?.label ?? ""} onChange={(e) => update("social_proof", { ...data.social_proof, stat_1: { ...data.social_proof?.stat_1, label: e.target.value, value: data.social_proof?.stat_1?.value ?? "" } })} placeholder="Labor Warranty" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label className="text-xs">Custom stat 2 — value</Label>
            <Input value={data.social_proof?.stat_2?.value ?? ""} onChange={(e) => update("social_proof", { ...data.social_proof, stat_2: { ...data.social_proof?.stat_2, value: e.target.value, label: data.social_proof?.stat_2?.label ?? "" } })} placeholder="98%" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Custom stat 2 — label</Label>
            <Input value={data.social_proof?.stat_2?.label ?? ""} onChange={(e) => update("social_proof", { ...data.social_proof, stat_2: { ...data.social_proof?.stat_2, label: e.target.value, value: data.social_proof?.stat_2?.value ?? "" } })} placeholder="Same-Day Fix Rate" />
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="outline" className="flex-1" onClick={onBack}>← Back</Button>
        <Button className="flex-1" onClick={handleNext}>Next: Site Requirements →</Button>
      </div>
    </div>
  );
}
