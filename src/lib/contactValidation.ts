export type EmailMode = "business" | "personal";

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const PERSONAL_EMAIL_DOMAINS = new Set<string>([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "yahoo.co.in",
  "yahoo.in",
  "ymail.com",
  "hotmail.com",
  "outlook.com",
  "live.com",
  "msn.com",
  "icloud.com",
  "me.com",
  "mac.com",
  "rediffmail.com",
  "proton.me",
  "protonmail.com",
  "aol.com",
  "zoho.com",
  "gmx.com",
  "mail.com",
]);

/**
 * Extracts the lowercase domain part of an email address if present.
 */
export function getEmailDomain(email: string): string {
  const parts = email.trim().toLowerCase().split("@");
  return parts.length === 2 ? parts[1] : "";
}

export function isPersonalEmailDomain(email: string): boolean {
  const domain = getEmailDomain(email);
  return domain ? PERSONAL_EMAIL_DOMAINS.has(domain) : false;
}

/**
 * Strictly validates an Indian 10-digit mobile number containing digits only (no letters, spaces, +91, or symbols).
 */
export function validateIndianMobile(
  raw: string,
  fieldLabel = "Mobile number"
): string | null {
  const value = raw.trim();

  if (!value) {
    return `Please enter your ${fieldLabel.toLowerCase()}.`;
  }

  if (/[^0-9]/.test(value)) {
    return `${fieldLabel} must contain digits (0–9) only — remove any letters, spaces, +91, or symbols.`;
  }

  if (value.length !== 10) {
    return `${fieldLabel} must be exactly 10 digits (entered ${value.length} of 10).`;
  }

  if (!/^[6-9]\d{9}$/.test(value)) {
    return `Invalid Indian ${fieldLabel.toLowerCase()} — it must be 10 digits starting with 6, 7, 8, or 9.`;
  }

  return null;
}

/**
 * Validates business email (rejecting free/personal domains) or explicit personal pre-launch fallback.
 */
export function validateContactEmail(
  raw: string,
  mode: EmailMode = "business"
): string | null {
  const email = raw.trim().toLowerCase();

  if (!email) {
    return "Please enter your email address.";
  }

  if (!EMAIL_REGEX.test(email)) {
    return "Please enter a valid email address (e.g. name@yourcompany.com).";
  }

  if (mode === "business" && isPersonalEmailDomain(email)) {
    return "Please enter a business email (company domain), or switch to the Personal Email option if you don't have one yet.";
  }

  return null;
}
