// Server-only new-lead email notification via the Resend HTTP API.
// No SDK dependency and no secret ever reaches the browser or the repo:
// RESEND_API_KEY is read from the server environment (Vercel env vars).
// A missing key or a Resend failure must never lose a lead — the contact
// route saves to Supabase first and treats this email as best-effort.
import { packageLabel } from "@/lib/contact-options";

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
    ["Monthly budget", lead.budget || ""],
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
      ([label, value]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#64748B;font-weight:600;vertical-align:top;white-space:nowrap">${escapeHtml(label)}</td><td style="padding:6px 0;color:#183153">${escapeHtml(value)}</td></tr>`,
    )
    .join("");
  const html = `<!doctype html>
<html><body style="margin:0;padding:24px;background:#F3F7FF;font-family:Arial,Helvetica,sans-serif">
  <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #E2EAF5;border-radius:14px;padding:28px">
    <p style="margin:0 0 4px;color:#12A83B;font-weight:700;letter-spacing:.08em;font-size:12px">MATIG TECHNOLOGIX</p>
    <h1 style="margin:0 0 16px;color:#062B8A;font-size:22px">New website lead</h1>
    <table style="border-collapse:collapse;font-size:15px">${htmlRows}</table>
    <h2 style="margin:22px 0 8px;color:#062B8A;font-size:16px">Message</h2>
    <p style="margin:0;color:#183153;font-size:15px;line-height:1.65;white-space:pre-wrap">${escapeHtml(lead.message)}</p>
    <p style="margin:24px 0 0">
      <a href="${escapeHtml(adminUrl)}" style="display:inline-block;background:#12A83B;color:#ffffff;text-decoration:none;font-weight:700;padding:12px 20px;border-radius:999px">Open admin inbox</a>
    </p>
    <p style="margin:14px 0 0;color:#64748B;font-size:13px">Reply directly to this email to answer ${escapeHtml(lead.name)} — replies go to ${escapeHtml(lead.email)}.</p>
  </div>
</body></html>`;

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
