import { NextResponse } from "next/server";
import { supabaseInsert } from "@/lib/supabase";
import { budgetLabel, normalizeBudget, normalizePackage, packageLabel } from "@/lib/contact-options";
import { sendContactNotification } from "@/lib/contact-notification";

const validTypes = ["contact", "free_sample", "cx_audit", "book_call", "package"];
const validServices = new Set([
  "zendesk-customer-support",
  "returns-refunds-management",
  "order-tracking-17track",
  "shopify-support",
  "b2b-lead-generation",
  "development-automation",
]);

function clean(value: unknown, max = 200) {
  const text = String(value || "").trim().slice(0, max);
  return text || null;
}

export async function POST(req: Request) {
  let b: any;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  if (b.honeypot) return NextResponse.json({ ok: true });

  const name = String(b.name || "").trim().slice(0, 120);
  const email = String(b.email || "").trim().slice(0, 200);
  const message = String(b.message || "").trim().slice(0, 5000);
  const fieldErrors: Record<string, string> = {};
  if (!name) fieldErrors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fieldErrors.email = "Please enter a valid work email.";
  if (!message) fieldErrors.message = "Please write a short message.";
  if (Object.keys(fieldErrors).length) {
    return NextResponse.json({ error: "Please check the highlighted fields and try again.", fieldErrors }, { status: 400 });
  }

  const selectedPackage = normalizePackage(b.package) || normalizePackage(b.service);
  const budget = normalizeBudget(b.budget);
  if (b.package && !selectedPackage) {
    return NextResponse.json({ error: "Please choose a valid package.", fieldErrors: { package: "Please choose a valid package." } }, { status: 400 });
  }
  if (b.budget && !budget) {
    return NextResponse.json({ error: "Please choose a valid monthly budget range.", fieldErrors: { budget: "Please choose a valid monthly budget range." } }, { status: 400 });
  }

  const service = validServices.has(String(b.service || "")) ? String(b.service) : null;
  const type = validTypes.includes(b.type) ? b.type : selectedPackage ? "package" : "contact";
  const budgetNote = clean(b.budget_note, 160);
  const sourceParams = new URLSearchParams();
  if (type !== "contact") sourceParams.set("type", type);
  if (selectedPackage) sourceParams.set("package", selectedPackage);
  if (service) sourceParams.set("service", service);
  if (budget) sourceParams.set("budget", budget);
  const sourcePage = `/contact${sourceParams.toString() ? `?${sourceParams.toString()}` : ""}`;

  const row = {
    type,
    name,
    email,
    company: clean(b.company),
    website: (() => { const site = clean(b.website, 300); return site && !/^https?:\/\//i.test(site) ? `https://${site}` : site; })(),
    country: clean(b.country, 100),
    service,
    package: selectedPackage || null,
    budget: budget || null,
    budget_note: budgetNote,
    message,
    source_page: sourcePage,
    status: "new",
    priority: selectedPackage ? "high" : "medium",
  };

  let result = await supabaseInsert("contact_messages", row);

  // Keep the lead safe if production has not run the package/budget_note
  // migration yet: retry with legacy columns and preserve the selections in
  // the message/source page. Parent should still run supabase/schema.sql.
  if (!result.ok && result.reason !== "supabase_not_configured") {
    const selection = [
      selectedPackage ? `Selected package: ${packageLabel(selectedPackage)} (${selectedPackage})` : "",
      budget ? `Monthly budget: ${budgetLabel(budget)} (${budget})` : "",
      budgetNote ? `Budget note: ${budgetNote}` : "",
    ].filter(Boolean).join("\n");
    const preservedMessage = selection ? `${selection}\n\n${message}` : message;
    const { package: _package, budget: _budget, budget_note: _budgetNote, ...legacyRow } = row;
    result = await supabaseInsert("contact_messages", { ...legacyRow, message: preservedMessage });
    if (!result.ok) {
      // Last-resort core columns only, so a schema/constraint mismatch never loses a lead.
      result = await supabaseInsert("contact_messages", {
        type: "contact", name, email, company: row.company, website: row.website,
        country: row.country, service: null, message: preservedMessage,
        source_page: sourcePage, status: "new", priority: row.priority,
      });
    }
  }

  if (!result.ok && result.reason !== "supabase_not_configured") {
    return NextResponse.json({ error: "We could not save your message right now. Please try again or email hello@matigtechnologix.online." }, { status: 502 });
  }

  // Best-effort email alert to the MATIG inboxes after the lead is saved.
  // A missing RESEND_API_KEY or a Resend failure never fails the submission:
  // the lead stays in /admin/messages either way.
  let origin = "";
  try {
    origin = new URL(req.url).origin;
  } catch {
    origin = "";
  }
  const notification = await sendContactNotification(row, { origin, stored: result.ok });

  return NextResponse.json({
    ok: true,
    stored: result.ok,
    fallback: !result.ok,
    package: selectedPackage || null,
    budget: budget || null,
    notification: notification.status,
  });
}
