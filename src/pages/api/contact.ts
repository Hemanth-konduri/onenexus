import type { NextApiRequest, NextApiResponse } from "next";
import {
  type EmailMode,
  validateContactEmail,
  validateIndianMobile,
} from "@/lib/contactValidation";
import { escapeHtml, parseJsonBody, sendOneNexusEmail } from "@/lib/mailer";

type ContactRequestBody = {
  fullName?: string;
  mobileNumber?: string;
  whatsappNumber?: string;
  email?: string;
  emailMode?: EmailMode;
  businessName?: string;
  businessType?: "Planning to Start" | "Existing Business";
  serviceRequired?: string;
  selectedServices?: string[];
  details?: string;
  preferredTime?: string;
  consentAccepted?: boolean;
};

type ApiResponse = {
  success: boolean;
  message: string;
  referenceId?: string;
  deliveryMode?: "smtp" | "console";
  error?: string;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse>
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res
      .status(405)
      .json({ success: false, message: "Method not allowed. Use POST." });
  }

  try {
    const raw = parseJsonBody<ContactRequestBody>(req.body);
    if (!raw) {
      return res.status(400).json({
        success: false,
        message: "Invalid request payload",
        error: "Expected a JSON object in request body.",
      });
    }

    const fullName = String(raw.fullName ?? "").trim();
    const mobileNumber = String(raw.mobileNumber ?? "").trim();
    const whatsappNumber = String(raw.whatsappNumber ?? "").trim() || mobileNumber;
    const email = String(raw.email ?? "").trim();
    const emailMode: EmailMode =
      raw.emailMode === "personal" ? "personal" : "business";
    const businessName = String(raw.businessName ?? "").trim();
    const businessType =
      raw.businessType === "Existing Business"
        ? "Existing Business"
        : "Planning to Start";
    const serviceRequired = String(raw.serviceRequired ?? "").trim() || "General Enquiry";
    const preferredTime = String(raw.preferredTime ?? "").trim() || "Anytime";
    const details = String(raw.details ?? "").trim();
    const consentAccepted = raw.consentAccepted === true;

    if (fullName.length < 2) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        error: "Please enter your full name (at least 2 characters).",
      });
    }

    const mobileError = validateIndianMobile(mobileNumber, "Mobile number");
    if (mobileError) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        error: mobileError,
      });
    }

    const whatsappError = validateIndianMobile(whatsappNumber, "WhatsApp number");
    if (whatsappError) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        error: whatsappError,
      });
    }

    const emailError = validateContactEmail(email, emailMode);
    if (emailError) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        error: emailError,
      });
    }

    if (!details) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        error: "Please enter your business or idea details.",
      });
    }

    if (!consentAccepted) {
      return res.status(400).json({
        success: false,
        message: "Consent required",
        error:
          "Please confirm your consent under the DPDP Privacy Notice before submitting.",
      });
    }

    const consentTimestamp = new Date().toISOString();
    const formattedMobile = `+91 ${mobileNumber}`;
    const formattedWhatsapp = `+91 ${whatsappNumber}`;
    const emailModeLabel =
      emailMode === "personal"
        ? "Personal / Pre-Launch Email (No company domain yet)"
        : "Business Email";

    const referenceId = `NEX-${Date.now().toString(36).toUpperCase()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    const servicesList =
      Array.isArray(raw.selectedServices) && raw.selectedServices.length > 0
        ? raw.selectedServices.map((item) => String(item).trim()).filter(Boolean)
        : [serviceRequired];

    const servicesHtml = servicesList
      .map(
        (s) =>
          `<span style="display:inline-block; background:#2554E8; color:#FFFFFF; padding:4px 10px; margin:2px; font-size:12px; font-family:monospace; font-weight:bold;">${escapeHtml(s)}</span>`
      )
      .join("");

    const safeDetailsHtml = escapeHtml(details).replace(/\n/g, "<br />");

    const adminHtmlTemplate = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>New Business Enquiry — OneNexus</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #EFECE6; margin: 0; padding: 32px 16px; color: #151412; }
          .wrapper { max-width: 680px; margin: 0 auto; background: #FFFFFF; border: 1px solid #151412; }
          .header { background: #151412; padding: 28px 32px; text-align: left; border-bottom: 4px solid #2554E8; }
          .brand { font-size: 22px; font-weight: 900; color: #EFECE6; text-transform: uppercase; letter-spacing: 0.04em; }
          .badge { display: inline-block; background: #2554E8; color: #FFFFFF; font-family: monospace; font-size: 11px; font-weight: 800; padding: 4px 10px; margin-top: 10px; }
          .content { padding: 32px; }
          .data-table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
          .data-table td { padding: 10px 0; border-bottom: 1px solid #E4DFD5; font-size: 14px; }
          .data-table td.label { font-family: monospace; font-weight: 700; color: #282D3B; width: 35%; text-transform: uppercase; font-size: 11px; }
          .data-table td.value { font-weight: 600; color: #151412; }
          .brief-container { background: #F4F0EA; border: 1px solid #151412; border-left: 4px solid #2554E8; padding: 18px 20px; font-size: 14px; line-height: 1.6; color: #151412; }
          .footer { background: #EFECE6; padding: 18px; text-align: center; font-family: monospace; font-size: 11px; color: #282D3B; border-top: 1px solid #E4DFD5; }
        </style>
      </head>
      <body>
        <div class="wrapper">
          <div class="header">
            <div class="brand">OneNexus</div>
            <div class="badge">NEW ENQUIRY • #${escapeHtml(referenceId)}</div>
          </div>
          <div class="content">
            <table class="data-table">
              <tr>
                <td class="label">Full Name</td>
                <td class="value">${escapeHtml(fullName)}</td>
              </tr>
              <tr>
                <td class="label">Mobile Number</td>
                <td class="value">${escapeHtml(formattedMobile)}</td>
              </tr>
              <tr>
                <td class="label">WhatsApp Number</td>
                <td class="value">${escapeHtml(formattedWhatsapp)}</td>
              </tr>
              <tr>
                <td class="label">Email Address</td>
                <td class="value"><a href="mailto:${escapeHtml(email)}" style="color: #2554E8; text-decoration: none;">${escapeHtml(email)}</a></td>
              </tr>
              <tr>
                <td class="label">Email Type</td>
                <td class="value">${escapeHtml(emailModeLabel)}</td>
              </tr>
              <tr>
                <td class="label">Business Name</td>
                <td class="value">${escapeHtml(businessName || "Not provided")}</td>
              </tr>
              <tr>
                <td class="label">Business Type</td>
                <td class="value">${escapeHtml(businessType)}</td>
              </tr>
              <tr>
                <td class="label">Selected Services (${servicesList.length})</td>
                <td class="value">${servicesHtml}</td>
              </tr>
              <tr>
                <td class="label">Preferred Contact Time</td>
                <td class="value">${escapeHtml(preferredTime)}</td>
              </tr>
              <tr>
                <td class="label">DPDP Consent</td>
                <td class="value">Confirmed (${escapeHtml(consentTimestamp)})</td>
              </tr>
            </table>

            <div style="font-family: monospace; font-size: 11px; font-weight: 700; color: #282D3B; text-transform: uppercase; margin-bottom: 8px;">BUSINESS OR IDEA DETAILS:</div>
            <div class="brief-container">${safeDetailsHtml}</div>
          </div>
          <div class="footer">
            ONENEXUS • DIGITAL GROWTH PARTNER • ONENEXUSDIGI.COM
          </div>
        </div>
      </body>
    </html>
    `;

    const plainTextSummary = [
      `OneNexus New Enquiry (#${referenceId})`,
      `Full Name: ${fullName}`,
      `Mobile: ${formattedMobile}`,
      `WhatsApp: ${formattedWhatsapp}`,
      `Email: ${email} (${emailModeLabel})`,
      `Business Name: ${businessName || "Not provided"}`,
      `Business Type: ${businessType}`,
      `Selected Services: ${servicesList.join(", ")}`,
      `Preferred Contact Time: ${preferredTime}`,
      `DPDP Consent: Confirmed (${consentTimestamp})`,
      "",
      "Details:",
      details,
    ].join("\n");

    const deliveryMode = await sendOneNexusEmail({
      replyTo: email,
      subject: `[New Enquiry #${referenceId}] ${fullName} — ${servicesList.join(", ")}`,
      text: plainTextSummary,
      html: adminHtmlTemplate,
      consoleSummary: [
        `[ONENEXUS ENQUIRY SUBMISSION - TICKET #${referenceId}]`,
        `Name: ${fullName} | Email: ${email} | Mobile: ${formattedMobile}`,
        `Selected Services: ${servicesList.join(", ")} | Type: ${businessType}`,
        `Consent: ${consentTimestamp}`,
      ],
    });

    return res.status(200).json({
      success: true,
      message:
        "Enquiry submitted successfully. Our team will review your requirements and contact you shortly.",
      referenceId,
      deliveryMode,
    });
  } catch (err: unknown) {
    console.error("API /api/contact error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error submitting enquiry.",
      error:
        err instanceof Error
          ? err.message
          : "Failed to submit enquiry. Please email onenexus789@gmail.com directly.",
    });
  }
}
