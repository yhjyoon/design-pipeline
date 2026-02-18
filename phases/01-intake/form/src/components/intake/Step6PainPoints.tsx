// components/intake/Step6PainPoints.tsx
"use client";

import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import type { PainPoints, CurrentProblem } from "@/lib/types";

interface Props {
  data: Partial<PainPoints>;
  onChange: (data: Partial<PainPoints>) => void;
  onNext: () => void;
  onBack: () => void;
}

const PROBLEMS: { value: CurrentProblem; label: string; description: string }[] = [
  { value: "looks_outdated", label: "Looks outdated", description: "Design feels old or stale" },
  { value: "not_mobile_friendly", label: "Not mobile-friendly", description: "Broken or unusable on phones" },
  { value: "slow_loading", label: "Slow to load", description: "Takes too long to open" },
  { value: "hard_to_navigate", label: "Hard to navigate", description: "Visitors can't find what they need" },
  { value: "poor_seo", label: "Poor SEO", description: "Not showing up in search results" },
  { value: "no_online_presence", label: "No online presence", description: "Starting from scratch" },
  { value: "not_converting", label: "Not converting visitors", description: "Getting traffic but no calls/leads" },
  { value: "hard_to_update", label: "Hard to update", description: "Can't make changes without a developer" },
  { value: "embarrassing_to_share", label: "Embarrassing to share", description: "Wouldn't show it to a customer" },
];

function toggle(arr: CurrentProblem[], val: CurrentProblem): CurrentProblem[] {
  return arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val];
}

export function Step6PainPoints({ data, onChange, onNext, onBack }: Props) {
  function update<K extends keyof PainPoints>(field: K, value: PainPoints[K]) {
    onChange({ ...data, [field]: value });
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold">Pain Points</h2>
        <p className="text-muted-foreground mt-1">What's broken about the current situation? This shapes what we prioritize.</p>
      </div>

      {/* Current problems */}
      <div className="space-y-3">
        <Label>What's wrong with their current situation? <span className="text-muted-foreground text-xs">(select all that apply)</span></Label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {PROBLEMS.map((p) => {
            const checked = (data.current_problems ?? []).includes(p.value);
            return (
              <label key={p.value} className={cn("flex items-start gap-2 p-3 rounded-lg border cursor-pointer transition-colors",
                checked ? "border-primary bg-primary/5" : "border-border hover:border-muted-foreground"
              )}>
                <Checkbox className="mt-0.5" checked={checked} onCheckedChange={() => update("current_problems", toggle(data.current_problems ?? [], p.value))} />
                <div>
                  <div className="text-sm font-medium">{p.label}</div>
                  <div className="text-xs text-muted-foreground">{p.description}</div>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* Must change */}
      <div className="space-y-1.5">
        <Label htmlFor="must_change">What absolutely must change? <span className="text-muted-foreground text-xs">(optional)</span></Label>
        <p className="text-xs text-muted-foreground">In their own words — what's the biggest problem they need solved?</p>
        <Textarea id="must_change" value={data.must_change ?? ""} onChange={(e) => update("must_change", e.target.value || null)} rows={3} placeholder="The site must work on mobile — over 70% of our calls come from phones..." />
      </div>

      {/* Must keep */}
      <div className="space-y-1.5">
        <Label htmlFor="must_keep">What must stay the same? <span className="text-muted-foreground text-xs">(optional)</span></Label>
        <p className="text-xs text-muted-foreground">Anything sacred — logo, colors, tagline, existing content to preserve.</p>
        <Textarea id="must_keep" value={data.must_keep ?? ""} onChange={(e) => update("must_keep", e.target.value || null)} rows={3} placeholder="Our logo. The blue and orange color scheme..." />
      </div>

      {/* Additional notes */}
      <div className="space-y-1.5">
        <Label htmlFor="additional_notes">Anything else to know? <span className="text-muted-foreground text-xs">(optional)</span></Label>
        <p className="text-xs text-muted-foreground">Any context that doesn't fit elsewhere. Specific ideas, concerns, references.</p>
        <Textarea id="additional_notes" value={data.additional_notes ?? ""} onChange={(e) => update("additional_notes", e.target.value || null)} rows={4} placeholder="Mike is active on Facebook and posts regularly..." />
      </div>

      <div className="flex gap-3">
        <Button variant="outline" className="flex-1" onClick={onBack}>← Back</Button>
        <Button className="flex-1" onClick={onNext}>Complete Intake →</Button>
      </div>
    </div>
  );
}
