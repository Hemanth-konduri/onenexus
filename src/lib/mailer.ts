import nodemailer from "nodemailer";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function parseJsonBody<T extends object>(rawBody: unknown): T | null {
  if (!rawBody) return null;
  if (typeof rawBody === "string") {
    try {
      const parsed: unknown = JSON.parse(rawBody);
      return typeof parsed === "object" && parsed !== null
        ? (parsed as T)
        : null;
    } catch {
      return null;
    }
  }
  return typeof rawBody === "object" ? (rawBody as T) : null;
}

interface SendOneNexusEmailOptions {
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
  consoleSummary: string[];
}

export async function sendOneNexusEmail({
  replyTo,
  subject,
  text,
  html,
  consoleSummary,
}: SendOneNexusEmailOptions): Promise<"smtp" | "console"> {
  const recipientEmail =
    process.env.CONTACT_NOTIFICATION_EMAIL || "onenexus789@gmail.com";

  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const smtpPort = Number.parseInt(process.env.SMTP_PORT || "465", 10);

  const hasValidSmtpCredentials = Boolean(
    smtpUser &&
      smtpPass &&
      smtpUser !== "your-email@gmail.com" &&
      smtpPass !== "your-app-password-here"
  );

  if (hasValidSmtpCredentials) {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number.isNaN(smtpPort) ? 465 : smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"OneNexus Desk" <${smtpUser}>`,
      to: [recipientEmail],
      replyTo,
      subject,
      text,
      html,
    });

    return "smtp";
  }

  console.log(`\n======================================================`);
  for (const line of consoleSummary) {
    console.log(line);
  }
  console.log(`======================================================\n`);

  return "console";
}
