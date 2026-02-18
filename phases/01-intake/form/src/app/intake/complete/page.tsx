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
      try {
        setForm(JSON.parse(decodeURIComponent(data)));
      } catch {
        // ignore parse errors
      }
    }
  }, [params]);

  function downloadJSON() {
    if (!form) return;
    const clientId = (form.business.name ?? "client")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "_");
    const blob = new Blob([JSON.stringify(form, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${clientId}_intake.json`;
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

  if (!form) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading brand brief...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <CheckCircle className="h-12 w-12 text-green-500" />
          </div>
          <h1 className="text-3xl font-bold">Intake Complete</h1>
          <p className="text-muted-foreground">
            Here&apos;s the brand brief we captured. Download the JSON to start the pipeline.
          </p>
        </div>

        {/* Brand summary card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">{form.business.name}</CardTitle>
            {form.business.tagline && (
              <p className="text-muted-foreground italic">&ldquo;{form.business.tagline}&rdquo;</p>
            )}
            {form.business.industry && (
              <p className="text-sm text-muted-foreground">{form.business.industry} · {form.business.type?.replace(/_/g, " ")}</p>
            )}
          </CardHeader>
          <CardContent className="space-y-5">
            {(form.brand.tone ?? []).length > 0 && (
              <div>
                <p className="text-xs uppercase font-medium tracking-wide text-muted-foreground mb-2">Brand Tone</p>
                <div className="flex flex-wrap gap-2">
                  {(form.brand.tone ?? []).map((t) => (
                    <Badge key={t} variant="default">{t}</Badge>
                  ))}
                </div>
              </div>
            )}

            {(form.brand.visual_style ?? []).length > 0 && (
              <div>
                <p className="text-xs uppercase font-medium tracking-wide text-muted-foreground mb-2">Visual Style</p>
                <div className="flex flex-wrap gap-2">
                  {(form.brand.visual_style ?? []).map((s) => (
                    <Badge key={s} variant="secondary">{s.replace(/_/g, " ")}</Badge>
                  ))}
                </div>
              </div>
            )}

            {form.brand.color_approach && (
              <div>
                <p className="text-xs uppercase font-medium tracking-wide text-muted-foreground mb-2">Color Approach</p>
                <div className="flex items-center gap-3 flex-wrap">
                  <Badge variant="outline">{form.brand.color_approach.replace(/_/g, " ")}</Badge>
                  {form.brand.specified_colors?.primary && (
                    <div className="flex items-center gap-2">
                      <div
                        className="w-6 h-6 rounded border"
                        style={{ backgroundColor: form.brand.specified_colors.primary }}
                      />
                      <span className="text-sm font-mono">{form.brand.specified_colors.primary}</span>
                      {form.brand.specified_colors.secondary && (
                        <>
                          <div
                            className="w-6 h-6 rounded border"
                            style={{ backgroundColor: form.brand.specified_colors.secondary }}
                          />
                          <span className="text-sm font-mono">{form.brand.specified_colors.secondary}</span>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            <Separator />

            {(form.content.services ?? []).length > 0 && (
              <div>
                <p className="text-xs uppercase font-medium tracking-wide text-muted-foreground mb-2">
                  Services ({form.content.services?.length ?? 0})
                </p>
                <ul className="space-y-1">
                  {(form.content.services ?? []).map((s, i) => (
                    <li key={i} className="text-sm">• {s.name}</li>
                  ))}
                </ul>
              </div>
            )}

            {(form.site.pages ?? []).length > 0 && (
              <div>
                <p className="text-xs uppercase font-medium tracking-wide text-muted-foreground mb-2">Pages</p>
                <div className="flex flex-wrap gap-1">
                  {(form.site.pages ?? []).map((p) => (
                    <Badge key={p} variant="outline" className="text-xs">{p}</Badge>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* What happens next */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">What happens next</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-sm">
              {[
                {
                  step: "2",
                  title: "Color Extraction",
                  desc: "We extract the dominant colors from your logo or website.",
                },
                {
                  step: "3",
                  title: "Design Token System",
                  desc: "A complete, WCAG-accessible design system is generated from your brand colors.",
                },
                {
                  step: "4",
                  title: "Site Assembly",
                  desc: "Website sections are assembled from a token-aware component library using your content.",
                },
                {
                  step: "5",
                  title: "Quality Audit",
                  desc: "Automated checks catch contrast failures, missing CTAs, and broken layouts before human review.",
                },
              ].map((item) => (
                <div key={item.step} className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <span className="font-medium">{item.title}:</span> {item.desc}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Download buttons */}
        <div className="flex gap-3">
          <Button className="flex-1" size="lg" onClick={downloadJSON}>
            <Download className="h-4 w-4 mr-2" />
            Download intake.json
          </Button>
          <Button variant="outline" size="lg" onClick={copyJSON}>
            {copied ? (
              <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
            ) : (
              <Copy className="h-4 w-4 mr-2" />
            )}
            {copied ? "Copied!" : "Copy JSON"}
          </Button>
        </div>
      </div>
    </main>
  );
}

export default function CompletePageWrapper() {
  return (
    <Suspense>
      <CompletePage />
    </Suspense>
  );
}
