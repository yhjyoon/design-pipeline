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

  // Load draft on mount, set today's date
  useEffect(() => {
    const draft = loadDraft();
    const today = new Date().toISOString().split("T")[0];
    if (draft) {
      setForm({ ...draft, meta: { ...draft.meta, intake_date: today } });
    } else {
      setForm((prev) => ({ ...prev, meta: { ...prev.meta, intake_date: today } }));
    }
  }, []);

  // Save draft and detect conflicts on every form change
  useEffect(() => {
    saveDraft(form);
    setConflicts(detectConflicts(form));
  }, [form]);

  function updateSection<K extends keyof IntakeFormState>(key: K, value: IntakeFormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function next() {
    if (step < 6) {
      setStep((s) => s + 1);
      window.scrollTo(0, 0);
    } else {
      router.push("/intake/complete?data=" + encodeURIComponent(JSON.stringify(form)));
    }
  }

  function back() {
    if (step > 1) {
      setStep((s) => s - 1);
      window.scrollTo(0, 0);
    }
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

        {/* Conflict warnings — non-blocking yellow banner */}
        {conflicts.length > 0 && (
          <div className="mb-4 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg space-y-1">
            {conflicts.map((c, i) => (
              <p key={i} className="text-sm text-yellow-700 dark:text-yellow-400">⚠ {c}</p>
            ))}
          </div>
        )}

        <Card>
          <CardContent className="p-6">
            {step === 1 && (
              <Step1Business
                data={form.business}
                onChange={(v) => updateSection("business", v)}
                onNext={next}
              />
            )}
            {step === 2 && (
              <Step2Brand
                data={form.brand}
                onChange={(v) => updateSection("brand", v)}
                onNext={next}
                onBack={back}
              />
            )}
            {step === 3 && (
              <Step3Content
                data={form.content}
                onChange={(v) => updateSection("content", v)}
                onNext={next}
                onBack={back}
              />
            )}
            {step === 4 && (
              <Step4Site
                data={form.site}
                onChange={(v) => updateSection("site", v)}
                onNext={next}
                onBack={back}
              />
            )}
            {step === 5 && (
              <Step5Assets
                data={form.assets}
                onChange={(v) => updateSection("assets", v)}
                onNext={next}
                onBack={back}
              />
            )}
            {step === 6 && (
              <Step6PainPoints
                data={form.pain_points}
                onChange={(v) => updateSection("pain_points", v)}
                onNext={next}
                onBack={back}
              />
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
