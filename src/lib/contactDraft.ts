import type { EmailMode } from "@/lib/contactValidation";

export const CONTACT_DRAFT_STORAGE_KEY = "onenexus_contact_draft_v1";
export const CONTACT_DRAFT_TTL_MS = 30 * 60 * 1000; // 30 minutes

export interface PersistedContactFormState {
  fullName: string;
  mobileNumber: string;
  whatsappNumber: string;
  email: string;
  emailMode: EmailMode;
  businessName: string;
  businessType: "Planning to Start" | "Existing Business";
  serviceRequired: string;
  details: string;
  preferredTime: string;
  consentAccepted: boolean;
}

export interface ContactDraftPayload {
  formData: PersistedContactFormState;
  stepIndex: number;
  maxUnlockedStep: number;
  expiresAt: number;
}

export function loadContactDraft(): ContactDraftPayload | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.sessionStorage.getItem(CONTACT_DRAFT_STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<ContactDraftPayload>;
    if (
      !parsed ||
      typeof parsed !== "object" ||
      !parsed.formData ||
      typeof parsed.stepIndex !== "number" ||
      typeof parsed.maxUnlockedStep !== "number" ||
      typeof parsed.expiresAt !== "number"
    ) {
      window.sessionStorage.removeItem(CONTACT_DRAFT_STORAGE_KEY);
      return null;
    }

    if (Date.now() > parsed.expiresAt) {
      window.sessionStorage.removeItem(CONTACT_DRAFT_STORAGE_KEY);
      return null;
    }

    return parsed as ContactDraftPayload;
  } catch {
    return null;
  }
}

export function saveContactDraft(
  formData: PersistedContactFormState,
  stepIndex: number,
  maxUnlockedStep: number
): void {
  if (typeof window === "undefined") return;

  try {
    const payload: ContactDraftPayload = {
      formData,
      stepIndex,
      maxUnlockedStep,
      expiresAt: Date.now() + CONTACT_DRAFT_TTL_MS,
    };
    window.sessionStorage.setItem(
      CONTACT_DRAFT_STORAGE_KEY,
      JSON.stringify(payload)
    );
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function clearContactDraft(): void {
  if (typeof window === "undefined") return;

  try {
    window.sessionStorage.removeItem(CONTACT_DRAFT_STORAGE_KEY);
  } catch {
    // Ignore storage access errors
  }
}
