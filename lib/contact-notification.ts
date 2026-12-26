// Server-only new-lead email notification via the Resend HTTP API.
// No SDK dependency and no secret ever reaches the browser or the repo:
// RESEND_API_KEY is read from the server environment (Vercel env vars).
// A missing key or a Resend failure must never lose a lead — the contact
// route saves to Supabase first and treats this email as best-effort.
import { budgetLabel, packageLabel } from "@/lib/contact-options";

export type ContactLead = {
  type?: string | null;
  name: string;
  email: string;
  company?: string | null;
  website?: string | null;
  country?: string | null;
  service?: string | null;
  package?: string | null;
  budget?: string | null;
  budget_note?: string | null;
  message: string;
  source_page?: string | null;
  priority?: string | null;
};

export type NotificationResult =
  | { status: "sent" }
  | { status: "not_configured" }
  | { status: "failed"; reason: string };

const DEFAULT_RECIPIENTS = "hello@matigtechnologix.online,mehboob@matigtechnologix.online";
const DEFAULT_FROM = "MATIG Technologix <hello@matigtechnologix.online>";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SERVICE_LABELS: Record<string, string> = {
  "zendesk-customer-support": "Zendesk Customer Support",
  "returns-refunds-management": "Returns & Refunds Management",
  "order-tracking-17track": "Order Tracking with 17TRACK",
  "shopify-support": "Shopify Support",
  "b2b-lead-generation": "B2B Lead Generation",
  "development-automation": "Development & Automation",
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function recipients(): string[] {
  const raw = process.env.CONTACT_NOTIFICATION_EMAIL || DEFAULT_RECIPIENTS;
  const list = raw
    .split(/[,;]/)
    .map((part) => part.trim())
    .filter((part) => EMAIL_RE.test(part));
  return list.length ? list : DEFAULT_RECIPIENTS.split(",");
}

export async function sendContactNotification(
  lead: ContactLead,
  options: { origin?: string; stored?: boolean } = {},
): Promise<NotificationResult> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn(
      "[contact] RESEND_API_KEY is not configured; lead saved to admin inbox only, no email notification sent.",
    );
    return { status: "not_configured" };
  }

  const from = process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM;
  const service = lead.service ? SERVICE_LABELS[lead.service] || lead.service : "";
  const pkg = lead.package ? packageLabel(lead.package) : "";
  const adminUrl = `${(options.origin || process.env.NEXT_PUBLIC_SITE_URL || "https://matig-technologix-web-v2.vercel.app").replace(/\/$/, "")}/admin/messages`;

  const subjectBits = [pkg ? `${pkg} package` : service || lead.type || "Contact form", lead.company || lead.name]
    .filter(Boolean)
    .join(" — ");
  const subject = `New MATIG lead: ${subjectBits}`;

  const rows: Array<[string, string]> = [
    ["Name", lead.name],
    ["Company", lead.company || ""],
    ["Email", lead.email],
    ["Website", lead.website || ""],
    ["Country", lead.country || ""],
    ["Inquiry type", lead.type || ""],
    ["Service", service],
    ["Package", pkg],
    ["Monthly budget", lead.budget ? budgetLabel(lead.budget) : ""],
    ["Budget note", lead.budget_note || ""],
    ["Priority", lead.priority || ""],
    ["Source page", lead.source_page || ""],
    ["Saved in admin inbox", options.stored === false ? "No — Supabase not configured, this email is the only copy" : "Yes"],
  ].filter(([, value]) => value) as Array<[string, string]>;

  const text = [
    "New lead from the MATIG Technologix website.",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Message:",
    lead.message,
    "",
    `Reply directly to this email to answer ${lead.name} (${lead.email}).`,
    `Open the admin inbox: ${adminUrl}`,
  ].join("\n");

  const htmlRows = rows
    .map(
      ([label, value], index) =>
        `<tr style="background:${index % 2 ? "#ffffff" : "#F8FAFF"}"><td style="padding:10px 14px;color:#64748B;font-weight:700;vertical-align:top;white-space:nowrap;border-bottom:1px solid #E2EAF5">${escapeHtml(label)}</td><td style="padding:10px 14px;color:#183153;vertical-align:top;border-bottom:1px solid #E2EAF5;word-break:break-word">${escapeHtml(value)}</td></tr>`,
    )
    .join("");
  const logoUrl = "https://res.cloudinary.com/llal1jyw/image/upload/matig-logo.png";
  const html = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>New MATIG Technologix lead</title></head>
<body style="margin:0;padding:0;background:#EEF4FF;font-family:Arial,Helvetica,sans-serif;color:#183153">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0">New website lead for MATIG Technologix</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EEF4FF;padding:28px 14px">
    <tr><td align="center">
      <table role="presentation" width="640" cellpadding="0" cellspacing="0" style="width:100%;max-width:640px;background:#ffffff;border:1px solid #DCE7F5;border-radius:18px;overflow:hidden;box-shadow:0 12px 34px rgba(6,43,138,.10)">
        <tr>
          <td style="padding:24px 28px 18px;background:#ffffff;text-align:left">
            <img src="${logoUrl}" alt="MATIG Technologix" width="210" style="display:block;width:210px;max-width:72%;height:auto;border:0;outline:none;text-decoration:none">
          </td>
        </tr>
        <tr>
          <td style="padding:24px 28px;background:#062B8A;background:linear-gradient(120deg,#062B8A 0%,#0B4DB8 58%,#12A83B 130%)">
            <p style="margin:0 0 7px;color:#B9F5C8;font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase">Support · Grow · Build</p>
            <h1 style="margin:0;color:#ffffff;font-size:28px;line-height:1.2">New website lead</h1>
            <p style="margin:9px 0 0;color:#E7F0FF;font-size:15px;line-height:1.55">A new inquiry has arrived through the MATIG Technologix website.</p>
          </td>
        </tr>
        <tr>
          <td style="padding:26px 28px 8px">
            <h2 style="margin:0 0 14px;color:#062B8A;font-size:18px">Lead details</h2>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #E2EAF5;border-radius:12px;border-collapse:separate;border-spacing:0;overflow:hidden;font-size:14px;line-height:1.5">${htmlRows}</table>
            <h2 style="margin:24px 0 10px;color:#062B8A;font-size:18px">Message</h2>
            <div style="padding:16px 18px;background:#F3F7FF;border-left:4px solid #12A83B;border-radius:10px;color:#183153;font-size:15px;line-height:1.7;white-space:pre-wrap">${escapeHtml(lead.message)}</div>
            <p style="margin:26px 0 8px">
              <a href="${escapeHtml(adminUrl)}" style="display:inline-block;background:#12A83B;background:linear-gradient(120deg,#0B4DB8,#12A83B);color:#ffffff;text-decoration:none;font-weight:700;font-size:15px;padding:13px 22px;border-radius:999px">Open admin inbox&nbsp;&rarr;</a>
            </p>
            <p style="margin:12px 0 20px;color:#64748B;font-size:13px;line-height:1.6">Reply directly to this email to answer ${escapeHtml(lead.name)} — replies go to ${escapeHtml(lead.email)}.</p>
          </td>
        </tr>
        <tr>
          <td style="padding:18px 28px;background:#F8FAFF;border-top:1px solid #E2EAF5;color:#64748B;font-size:12px;line-height:1.6">
            <strong style="color:#062B8A">MATIG Technologix</strong> · eCommerce Customer Operations &amp; Technology Team<br>
            Support · Grow · Build
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: recipients(),
        reply_to: lead.email,
        subject,
        text,
        html,
      }),
      signal: controller.signal,
    });
    if (!res.ok) {
      // Log status only — never the lead's details or the API key.
      console.error(`[contact] Resend notification failed with HTTP ${res.status}; lead is still saved in the admin inbox.`);
      return { status: "failed", reason: `resend_http_${res.status}` };
    }
    return { status: "sent" };
  } catch (error) {
    const reason = error instanceof Error && error.name === "AbortError" ? "resend_timeout" : "resend_network";
    console.error(`[contact] Resend notification failed (${reason}); lead is still saved in the admin inbox.`);
    return { status: "failed", reason };
  } finally {
    clearTimeout(timeout);
  }
}
