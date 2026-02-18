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
