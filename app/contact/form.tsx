"use client";
import { useState } from "react";
import CustomDropdown, { type CustomDropdownOption } from "@/components/custom-dropdown";
import type { DropdownIconName } from "@/components/dropdown-icons";
import {
  budgetLabel,
  budgetOptions,
  normalizeBudget,
  normalizePackage,
  packageLabel,
  packageOptions,
} from "@/lib/contact-options";

const serviceOptions: CustomDropdownOption[] = [
  { value: "", label: "Select a service", description: "Choose what you need most", icon: "headset" },
  { value: "zendesk-customer-support", label: "Zendesk Customer Support", description: "Tickets, replies and customer care", icon: "headset" },
  { value: "returns-refunds-management", label: "Returns & Refunds Management", description: "Returns, exchanges & refunds", icon: "returns" },
  { value: "order-tracking-17track", label: "Order Tracking with 17TRACK", description: "Proactive tracking, fewer WISMO tickets", icon: "tracking" },
  { value: "shopify-support", label: "Shopify Support", description: "Store, orders & customer operations", icon: "storefront" },
  { value: "b2b-lead-generation", label: "B2B Lead Generation", description: "Verified prospects & LinkedIn outreach", icon: "target" },
  { value: "development-automation", label: "Development & Automation", description: "Node.js, Python & Apps Script", icon: "code" },
];

const packageDropdownOptions: CustomDropdownOption[] = [
  { value: "", label: "Not sure / help me choose", description: "We’ll recommend the right scope", icon: "compass" },
  ...packageOptions.map((option): CustomDropdownOption => ({
    value: option.value,
    label: option.label,
    description:
      option.value === "cx-starter"
        ? "Zendesk, returns, refunds & tracking"
        : option.value === "support-growth"
          ? "Support, leads & LinkedIn outreach"
          : "Support, Shopify & automation",
    icon: (option.value === "cx-starter" ? "rocket" : option.value === "support-growth" ? "growth" : "team") satisfies DropdownIconName,
  })),
];

const budgetDescriptions: Record<string, string> = {
  "under-500": "Small pilot or focused support",
  "500-1000": "Starter monthly team scope",
  "1000-2500": "Ongoing support & growth",
  "2500-5000": "Dedicated specialists, priority coverage",
  "5000-plus": "Larger support, growth & build team",
  "not-sure": "Scope recommended after audit",
};

const budgetDropdownOptions: CustomDropdownOption[] = [
  { value: "", label: "Select a budget range", description: "Helps us scope your team", icon: "wallet" },
  ...budgetOptions.map((option): CustomDropdownOption => ({
    value: option.value,
    label: option.label,
    description: budgetDescriptions[option.value],
    icon:
      option.value === "under-500"
        ? "coin"
        : option.value === "500-1000"
          ? "wallet"
          : option.value === "1000-2500"
            ? "chart"
            : option.value === "2500-5000"
              ? "growth"
              : option.value === "5000-plus"
                ? "team"
                : ("compass" satisfies DropdownIconName),
  })),
];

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
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [packageValue, setPackageValue] = useState(() => normalizePackage(selectedPackage));
  const [budgetValue, setBudgetValue] = useState(() => normalizeBudget(selectedBudget));
  const [serviceValue, setServiceValue] = useState(service);
  const selected = packageOptions.find((option) => option.value === packageValue);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const body = Object.fromEntries(new FormData(form).entries());
    const errors: Record<string, string> = {};
    if (!String(body.name || "").trim()) errors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(body.email || "").trim())) errors.email = "Please enter a valid work email.";
    if (!String(body.message || "").trim()) errors.message = "Please write a short message.";
    setFieldErrors(errors);
    if (Object.keys(errors).length) {
      setState("error");
      setMsg("Please check the highlighted fields and try again.");
      return;
    }
    setState("sending");
    setMsg("Sending your message…");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) {
        if (data.fieldErrors && typeof data.fieldErrors === "object") setFieldErrors(data.fieldErrors);
        throw new Error(data.error || "We could not send your message. Please try again or email hello@matigtechnologix.online.");
      }
      setState("success");
      setMsg(
        packageValue
          ? `Thanks — your ${packageLabel(packageValue)} inquiry${budgetValue ? ` (${budgetLabel(budgetValue)})` : ""} is in our admin inbox. We will reply within one business day.`
          : "Thanks — your message is in our admin inbox. We will reply within one business day.",
      );
      form.reset();
      setFieldErrors({});
    } catch (error) {
      setState("error");
      setMsg(error instanceof Error ? error.message : "We could not send your message. Please try again or email hello@matigtechnologix.online.");
    }
  }

  return (
    <form className="form contact-form" onSubmit={submit} noValidate>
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
      <label>Your name<input name="name" required autoComplete="name" placeholder="Jane Smith" aria-invalid={Boolean(fieldErrors.name)} />{fieldErrors.name && <small className="field-error">{fieldErrors.name}</small>}</label>
      <label>Work email<input name="email" type="email" required autoComplete="email" placeholder="jane@yourstore.com" aria-invalid={Boolean(fieldErrors.email)} />{fieldErrors.email && <small className="field-error">{fieldErrors.email}</small>}</label>
      <label>Company<input name="company" autoComplete="organization" placeholder="Your brand or company" /></label>
      <label>Website<input name="website" type="text" inputMode="url" autoComplete="url" placeholder="yourstore.com" /></label>
      <CustomDropdown
        name="service"
        label="Service you need"
        icon="headset"
        value={serviceValue}
        placeholder="Select a service"
        options={serviceOptions}
        onChange={setServiceValue}
      />
      <label>Country<input name="country" autoComplete="country-name" placeholder="United States" /></label>

      <fieldset className="full package-budget">
        <legend>Package &amp; budget</legend>
        <p>Pick a package and monthly budget — we’ll recommend the right scope.</p>
        <div className="package-budget-grid">
          <div>
            <CustomDropdown
              name="package"
              label="Selected package"
              icon="layers"
              value={packageValue}
              placeholder="Not sure / help me choose"
              options={packageDropdownOptions}
              onChange={(value) => setPackageValue(normalizePackage(value))}
              describedBy="package-help"
            />
            <small id="package-help">Auto-selected · change anytime.</small>
          </div>
          <div>
            <CustomDropdown
              name="budget"
              label="Monthly budget"
              icon="wallet"
              value={budgetValue}
              placeholder="Select a budget range"
              options={budgetDropdownOptions}
              onChange={(value) => setBudgetValue(normalizeBudget(value))}
            />
            <small>Optional · “Not sure yet” is fine.</small>
          </div>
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
        <textarea name="message" required rows={4} placeholder="Tell us your ticket volume, tools (Zendesk, Shopify…), and what success looks like." aria-invalid={Boolean(fieldErrors.message)} />
        {fieldErrors.message && <small className="field-error">{fieldErrors.message}</small>}
      </label>
      <input name="honeypot" tabIndex={-1} autoComplete="off" style={{ display: "none" }} aria-hidden="true" />
      <div className="full contact-submit-row">
        <button className="btn primary contact-submit" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : packageValue ? `Request ${packageLabel(packageValue)} pricing` : "Send message"}<span className="contact-submit-arrow" aria-hidden="true">→</span>
        </button>
        <p className="contact-privacy">No spam, ever. Your details are only used to reply to this inquiry.</p>
        {msg && <p className={`contact-status is-${state}`} role="status" aria-live="polite">{msg}</p>}
      </div>
    </form>
  );
}
