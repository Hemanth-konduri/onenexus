import type { NextApiRequest, NextApiResponse } from "next";
import { validateContactEmail, validateIndianMobile } from "@/lib/contactValidation";
import { escapeHtml, parseJsonBody, sendOneNexusEmail } from "@/lib/mailer";

export type PrivacyRequestType = "erasure" | "withdrawal" | "correction";

interface PrivacyErasureBody {
  requestType?: PrivacyRequestType;
  email?: string;
  mobileNumber?: string;
  referenceId?: string;
  details?: string;
}

interface PrivacyErasureResponse {
  success: boolean;
  message: string;
  ticketId?: string;
  deliveryMode?: "smtp" | "console";
  error?: string;
}

const REQUEST_LABELS: Record<PrivacyRequestType, string> = {
  erasure: "Data Erasure (Delete All Personal Details)",
  withdrawal: "Consent Withdrawal",
  correction: "Data Correction / Update",
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<PrivacyErasureResponse>
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res
      .status(405)
      .json({ success: false, message: "Method not allowed. Use POST." });
  }

  try {
    const raw = parseJsonBody<PrivacyErasureBody>(req.body);
    if (!raw) {
      return res.status(400).json({
        success: false,
        message: "Invalid request payload",
        error: "Expected a JSON object in request body.",
      });
    }

    const requestType: PrivacyRequestType =
      raw.requestType === "withdrawal" || raw.requestType === "correction"
        ? raw.requestType
        : "erasure";

    const email = String(raw.email ?? "").trim();
    const mobileNumber = String(raw.mobileNumber ?? "").trim();
    const referenceId = String(raw.referenceId ?? "").trim();
    const details = String(raw.details ?? "").trim();

    // Allow either business or personal email for DPDP rights requests
    const emailError = validateContactEmail(email, "personal");
    if (emailError) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        error: emailError,
      });
    }

    if (mobileNumber) {
      const mobileError = validateIndianMobile(mobileNumber, "Mobile number");
      if (mobileError) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          error: mobileError,
        });
      }
    }

    const ticketId = `DPDP-${Date.now().toString(36).toUpperCase()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    const submittedAt = new Date().toISOString();
    const requestLabel = REQUEST_LABELS[requestType];

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8" />
          <title>DPDP Act Rights Request — OneNexus</title>
        </head>
        <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background:#EFECE6; padding:32px 16px; color:#151412;">
          <div style="max-width:640px; margin:0 auto; background:#FFFFFF; border:1px solid #151412;">
            <div style="background:#151412; padding:24px 28px; border-bottom:4px solid #2554E8; color:#EFECE6;">
              <div style="font-size:20px; font-weight:900; text-transform:uppercase;">OneNexus Privacy Desk</div>
              <div style="display:inline-block; margin-top:8px; padding:4px 10px; background:#2554E8; color:#FFFFFF; font-family:monospace; font-size:11px; font-weight:bold;">DPDP ACT REQUEST • #${escapeHtml(ticketId)}</div>
            </div>
            <div style="padding:28px;">
              <p style="font-size:14px; line-height:1.6; margin-top:0;">A Data Principal has submitted a request under India's <strong>Digital Personal Data Protection Act, 2023</strong>. Please locate and process matching email threads or records across OneNexus systems.</p>
              <table style="width:100%; border-collapse:collapse; margin:20px 0; font-size:13px;">
                <tr>
                  <td style="padding:10px 0; border-bottom:1px solid #E4DFD5; font-family:monospace; font-weight:bold; color:#282D3B; width:36%;">REQUEST TYPE</td>
                  <td style="padding:10px 0; border-bottom:1px solid #E4DFD5; font-weight:700;">${escapeHtml(requestLabel)}</td>
                </tr>
                <tr>
                  <td style="padding:10px 0; border-bottom:1px solid #E4DFD5; font-family:monospace; font-weight:bold; color:#282D3B;">REGISTERED EMAIL</td>
                  <td style="padding:10px 0; border-bottom:1px solid #E4DFD5;">${escapeHtml(email)}</td>
                </tr>
                <tr>
                  <td style="padding:10px 0; border-bottom:1px solid #E4DFD5; font-family:monospace; font-weight:bold; color:#282D3B;">MOBILE (+91)</td>
                  <td style="padding:10px 0; border-bottom:1px solid #E4DFD5;">${escapeHtml(mobileNumber ? `+91 ${mobileNumber}` : "Not supplied")}</td>
                </tr>
                <tr>
                  <td style="padding:10px 0; border-bottom:1px solid #E4DFD5; font-family:monospace; font-weight:bold; color:#282D3B;">ENQUIRY REF ID</td>
                  <td style="padding:10px 0; border-bottom:1px solid #E4DFD5;">${escapeHtml(referenceId || "Not supplied")}</td>
                </tr>
                <tr>
                  <td style="padding:10px 0; border-bottom:1px solid #E4DFD5; font-family:monospace; font-weight:bold; color:#282D3B;">TIMESTAMP (UTC)</td>
                  <td style="padding:10px 0; border-bottom:1px solid #E4DFD5;">${escapeHtml(submittedAt)}</td>
                </tr>
              </table>
              ${
                details
                  ? `<div style="background:#F4F0EA; border:1px solid #151412; border-left:4px solid #2554E8; padding:16px; font-size:13px; line-height:1.5;"><strong>Notes:</strong><br />${escapeHtml(details).replace(/\n/g, "<br />")}</div>`
                  : ""
              }
            </div>
          </div>
        </body>
      </html>
    `;

    const text = [
      `OneNexus DPDP Act Rights Request (#${ticketId})`,
      `Request Type: ${requestLabel}`,
      `Email: ${email}`,
      `Mobile: ${mobileNumber ? `+91 ${mobileNumber}` : "Not supplied"}`,
      `Reference ID: ${referenceId || "Not supplied"}`,
      `Timestamp (UTC): ${submittedAt}`,
      details ? `\nNotes:\n${details}` : "",
    ].join("\n");

    const deliveryMode = await sendOneNexusEmail({
      replyTo: email,
      subject: `[DPDP ${requestType.toUpperCase()} #${ticketId}] ${email}`,
      text,
      html,
      consoleSummary: [
        `[ONENEXUS DPDP RIGHTS REQUEST - TICKET #${ticketId}]`,
        `Type: ${requestLabel} | Email: ${email}`,
        `Mobile: ${mobileNumber || "N/A"} | Ref: ${referenceId || "N/A"}`,
      ],
    });

    return res.status(200).json({
      success: true,
      message:
        "Your data request has been logged. We will erase or update matching enquiry records and confirm via email.",
      ticketId,
      deliveryMode,
    });
  } catch (err: unknown) {
    console.error("API /api/privacy-erasure error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error processing privacy request.",
      error:
        err instanceof Error
          ? err.message
          : "Unable to log request right now. Please email onenexus789@gmail.com directly.",
    });
  }
}
