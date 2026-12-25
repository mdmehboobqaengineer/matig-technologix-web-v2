"use client";
import { useState } from "react";
import {
  budgetOptions,
  normalizeBudget,
  normalizePackage,
  packageLabel,
  packageOptions,
} from "@/lib/contact-options";

export default function ContactForm({
  service,
  type,
  selectedPackage = "",
  selectedBudget = "",
}: {
  service: string;
  type: string;
  selectedPackage?: string;
  selectedBudget?: string;
}) {
  const [msg, setMsg] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [packageValue, setPackageValue] = useState(() => normalizePackage(selectedPackage));
  const [budgetValue, setBudgetValue] = useState(() => normalizeBudget(selectedBudget));
  const selected = packageOptions.find((option) => option.value === packageValue);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const body = Object.fromEntries(new FormData(form).entries());
    setState("sending");
    setMsg("Sending your message…");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!r.ok) throw new Error("failed");
      setState("success");
      setMsg(
        packageValue
          ? `Thanks — your ${packageLabel(packageValue)} inquiry${budgetValue ? ` (${budgetValue})` : ""} is in our admin inbox. We will reply within one business day.`
          : "Thanks — your message is in our admin inbox. We will reply within one business day.",
      );
      form.reset();
    } catch {
      setState("error");
      setMsg("Something went wrong. Please email hello@matigtechnologix.online directly.");
    }
  }

  return (
    <form className="form contact-form" onSubmit={submit}>
      <input type="hidden" name="type" value={packageValue && type === "contact" ? "package" : type} />
      {selected && (
        <div className="full selected-package" role="status">
          <span className="selected-package-check" aria-hidden="true">✓</span>
          <span>
            <strong>Selected package: {selected.label}</strong>
            <small>{selected.summary}. You can change it below.</small>
          </span>
        </div>
      )}
      <label>Your name<input name="name" required autoComplete="name" placeholder="Jane Smith" /></label>
      <label>Work email<input name="email" type="email" required autoComplete="email" placeholder="jane@yourstore.com" /></label>
      <label>Company<input name="company" autoComplete="organization" placeholder="Your brand or company" /></label>
      <label>Website<input name="website" type="url" placeholder="https://yourstore.com" /></label>
      <label>Service you need
        <span className="select-wrap">
          <select name="service" defaultValue={service}>
            <option value="">Select a service</option>
            <option value="zendesk-customer-support">Zendesk Customer Support</option>
            <option value="returns-refunds-management">Returns &amp; Refunds Management</option>
            <option value="order-tracking-17track">Order Tracking with 17TRACK</option>
            <option value="shopify-support">Shopify Support</option>
            <option value="b2b-lead-generation">B2B Lead Generation</option>
            <option value="development-automation">Development &amp; Automation</option>
          </select>
        </span>
      </label>
      <label>Country<input name="country" autoComplete="country-name" placeholder="United States" /></label>

      <fieldset className="full package-budget">
        <legend>Package &amp; budget</legend>
        <p>Choose the package you need and a monthly budget range. This helps us recommend the right team size and scope.</p>
        <div className="package-budget-grid">
          <label>Selected package
            <span className="select-wrap">
              <select
                name="package"
                value={packageValue}
                onChange={(event) => setPackageValue(normalizePackage(event.target.value))}
                aria-describedby="package-help"
              >
                <option value="">Not sure / help me choose</option>
                {packageOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </span>
            <small id="package-help">Auto-selected when you click a package. You can change it anytime.</small>
          </label>
          <label>Monthly budget
            <span className="select-wrap">
              <select
                name="budget"
                value={budgetValue}
                onChange={(event) => setBudgetValue(normalizeBudget(event.target.value))}
              >
                <option value="">Select a budget range</option>
                {budgetOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </span>
            <small>Optional — choose “Not sure yet” if you want our recommendation.</small>
          </label>
          <label className="full">Custom budget note <span className="optional-label">(optional)</span>
            <input
              name="budget_note"
              maxLength={160}
              placeholder="Example: pilot first, then $1,500/mo if results are good"
            />
          </label>
        </div>
      </fieldset>

      <label className="full">How can we help?
        <textarea name="message" required rows={5} placeholder="Tell us your ticket volume, tools (Zendesk, Shopify…), and what success looks like." />
      </label>
      <input name="honeypot" tabIndex={-1} autoComplete="off" style={{ display: "none" }} aria-hidden="true" />
      <div className="full contact-submit-row">
        <button className="btn primary contact-submit" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : packageValue ? `Request ${packageLabel(packageValue)} pricing →` : "Send message →"}
        </button>
        <p className="contact-privacy">No spam, ever. Your details are only used to reply to this inquiry.</p>
        {msg && <p className={`contact-status is-${state}`} role="status" aria-live="polite">{msg}</p>}
      </div>
    </form>
  );
}
