// components/intake/Step5Assets.tsx
"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import type { Assets, LogoFormat } from "@/lib/types";

interface Props {
  data: Partial<Assets>;
  onChange: (data: Partial<Assets>) => void;
  onNext: () => void;
  onBack: () => void;
}

const LOGO_FORMATS: { value: LogoFormat; label: string }[] = [
  { value: "svg", label: "SVG" },
  { value: "png_transparent", label: "PNG (transparent)" },
  { value: "png_white", label: "PNG (white)" },
  { value: "png_color", label: "PNG (color)" },
  { value: "ai", label: "Adobe Illustrator (.ai)" },
  { value: "eps", label: "EPS" },
  { value: "jpg", label: "JPG" },
];

function toggleFormat(arr: LogoFormat[], val: LogoFormat): LogoFormat[] {
  return arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val];
}

export function Step5Assets({ data, onChange, onNext, onBack }: Props) {
  function update<K extends keyof Assets>(field: K, value: Assets[K]) {
    onChange({ ...data, [field]: value });
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold">Existing Assets</h2>
        <p className="text-muted-foreground mt-1">What do they already have? Toggle what applies.</p>
      </div>

      {/* Logo */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <Checkbox id="has_logo" checked={data.has_logo ?? false} onCheckedChange={(v) => update("has_logo", !!v)} />
          <Label htmlFor="has_logo" className="cursor-pointer font-medium">They have a logo</Label>
        </div>
        {data.has_logo && (
          <div className="space-y-4 pl-6 border-l-2 border-border">
            <div className="space-y-2">
              <Label className="text-xs">Logo file formats available</Label>
              <div className="flex flex-wrap gap-2">
                {LOGO_FORMATS.map((f) => {
                  const checked = (data.logo_formats ?? []).includes(f.value);
                  return (
                    <label key={f.value} className={cn("px-3 py-1.5 rounded-full border text-sm cursor-pointer transition-colors",
                      checked ? "border-primary bg-primary/10" : "border-border hover:border-muted-foreground"
                    )}>
                      <input type="checkbox" className="sr-only" checked={checked} onChange={() => update("logo_formats", toggleFormat(data.logo_formats ?? [], f.value))} />
                      {f.label}
                    </label>
                  );
                })}
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Logo file path or folder <span className="text-muted-foreground text-xs">(optional)</span></Label>
              <Input value={(data.logo_files ?? [])[0] ?? ""} onChange={(e) => update("logo_files", e.target.value ? [e.target.value] : [])} placeholder="assets/logo.svg" className="font-mono text-sm" />
            </div>
          </div>
        )}
      </div>

      {/* Brand guidelines */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <Checkbox id="has_brand_guidelines" checked={data.has_brand_guidelines ?? false} onCheckedChange={(v) => update("has_brand_guidelines", !!v)} />
          <Label htmlFor="has_brand_guidelines" className="cursor-pointer font-medium">They have brand guidelines / style guide</Label>
        </div>
        {data.has_brand_guidelines && (
          <div className="pl-6 border-l-2 border-border">
            <div className="space-y-1.5">
              <Label className="text-xs">File path <span className="text-muted-foreground text-xs">(optional)</span></Label>
              <Input value={data.brand_guidelines_file ?? ""} onChange={(e) => update("brand_guidelines_file", e.target.value || null)} placeholder="assets/brand_guidelines.pdf" className="font-mono text-sm" />
            </div>
          </div>
        )}
      </div>

      {/* Current website */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <Checkbox id="has_current_website" checked={data.has_current_website ?? false} onCheckedChange={(v) => update("has_current_website", !!v)} />
          <Label htmlFor="has_current_website" className="cursor-pointer font-medium">They have a current website</Label>
        </div>
        {data.has_current_website && (
          <div className="pl-6 border-l-2 border-border">
            <div className="space-y-1.5">
              <Label className="text-xs">Current website URL</Label>
              <Input type="url" value={data.current_website_url ?? ""} onChange={(e) => update("current_website_url", e.target.value || null)} placeholder="https://www.example.com" />
            </div>
          </div>
        )}
      </div>

      {/* Photography */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <Checkbox id="has_photography" checked={data.has_photography ?? false} onCheckedChange={(v) => update("has_photography", !!v)} />
          <Label htmlFor="has_photography" className="cursor-pointer font-medium">They have photography / images</Label>
        </div>
        {data.has_photography && (
          <div className="pl-6 border-l-2 border-border">
            <div className="space-y-1.5">
              <Label className="text-xs">Photos folder path <span className="text-muted-foreground text-xs">(optional)</span></Label>
              <Input value={(data.photography_files ?? [])[0] ?? ""} onChange={(e) => update("photography_files", e.target.value ? [e.target.value] : [])} placeholder="assets/photos/" className="font-mono text-sm" />
            </div>
          </div>
        )}
      </div>

      {/* Video */}
      <div className="flex items-center gap-3">
        <Checkbox id="has_video" checked={data.has_video ?? false} onCheckedChange={(v) => update("has_video", !!v)} />
        <div>
          <Label htmlFor="has_video" className="cursor-pointer font-medium">They have video content</Label>
          <p className="text-xs text-muted-foreground">Promotional video, testimonials, etc.</p>
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="outline" className="flex-1" onClick={onBack}>← Back</Button>
        <Button className="flex-1" onClick={onNext}>Next: Pain Points →</Button>
      </div>
    </div>
  );
}
