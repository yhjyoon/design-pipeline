// lib/storage.ts
// Saves and loads intake form draft from localStorage.
// Key is versioned so stale drafts from old schema versions don't cause issues.

import { IntakeFormState, EMPTY_FORM_STATE } from "./types";

const STORAGE_KEY = "intake_draft_v1";

export function saveDraft(state: IntakeFormState): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function loadDraft(): IntakeFormState | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as IntakeFormState;
  } catch {
    return null;
  }
}

export function clearDraft(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}

export function hasDraft(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(STORAGE_KEY) !== null;
}

// Suppress unused import warning — EMPTY_FORM_STATE is the reset value consumers use
export { EMPTY_FORM_STATE };
