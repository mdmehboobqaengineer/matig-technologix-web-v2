import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import ContactForm from "./form";
import { getSettings } from "@/lib/content";
import { BusinessEmailCards } from "@/components/business-emails";
import { mailto } from "@/lib/site";
import { normalizeBudget, normalizePackage, packageLabel } from "@/lib/contact-options";

export const metadata = pageMeta("Contact", "Contact MATIG for Zendesk support, returns, refunds, tracking, lead generation or automation.", "/contact");
export const revalidate = 60;

export default async function Page({ searchParams }: { searchParams: Promise<{ service?: string; type?: string; package?: string; budget?: string }> }) {
  const q = await searchParams;
  const settings = await getSettings();
  const wa = String(settings.whatsapp || "").replace(/[^0-9]/g, "");
  const titles: Record<string, [string, string]> = {
    cx_audit: ["Get your free CX audit.", "Tell us about your store and ticket volume. We will map the fastest support, returns, tracking and growth wins — no obligation."],
    book_call: ["Book a call with MATIG.", "Tell us what you need and we will reply within one business day to schedule a time that suits your timezone."],
    package: ["Request package pricing.", "Tell us your ticket volume and goals and we will recommend the right monthly scope and team size."],
  };
  const selectedPackage = normalizePackage(q.package) || normalizePackage(q.service);
  const selectedBudget = normalizeBudget(q.budget);
  const validServices = new Set(["zendesk-customer-support","returns-refunds-management","order-tracking-17track","shopify-support","b2b-lead-generation","development-automation"]);
  const selectedService = q.service && validServices.has(q.service) ? q.service : "";
  const [baseTitle, baseSub] = titles[q.type || ""] || ["Tell us what you need.", "Your message goes straight to the MATIG admin inbox. We reply within one business day."];
  const title = selectedPackage ? `Request ${packageLabel(selectedPackage)} pricing.` : baseTitle;
  const sub = selectedPackage
    ? `You selected ${packageLabel(selectedPackage)}. Add your monthly budget and goals below — we will recommend the right scope and team size within one business day.`
    : baseSub;
  return (
    <section className="contact-section">
      <div className="wrap">
        <div className="contact-grid">
          <div className="contact-intro">
            <p className="eyebrow contact-eyebrow">Contact · Support · Grow · Build</p>
            <h1>{title}</h1>
            <p className="lead contact-lead">{sub}</p>
            <ul className="contact-points">
              <li><strong>202+ jobs</strong><span>100% Job Success on Upwork</span></li>
              <li><strong>Small paid pilot</strong><span>See real work before a monthly commitment</span></li>
              <li><strong>One accountable team</strong><span>Zendesk · Shopify · 17TRACK · Leads · Automation</span></li>
            </ul>
            <div className="contact-intro-actions">
              <a className="btn primary" href={mailto(settings.email)}>Email {settings.email}</a>
              {wa ? <a className="btn contact-ghost" href={`https://wa.me/${wa}`}>WhatsApp us</a> : <Link className="btn contact-ghost" href="/packages">View packages</Link>}
            </div>
            <p className="contact-response"><span aria-hidden="true" /> Typically replies within 1 business day</p>
          </div>
          <div className="contact-card">
            <div className="contact-card-head">
              <p className="eyebrow">Start here</p>
              <h2>Tell us about your goals</h2>
              <p>Two minutes is enough. We will reply with next steps, not a sales script.</p>
            </div>
            <ContactForm service={selectedService} type={q.type || (selectedPackage ? "package" : "contact")} selectedPackage={selectedPackage} selectedBudget={selectedBudget} />
          </div>
        </div>
        <div className="contact-emails">
          <div className="section-head">
            <p className="eyebrow">Business emails</p>
            <h2>Prefer email? Talk to the right person.</h2>
            <p className="section-sub">Choose an inbox below — copy the address or tap to open your email app with the subject already filled in.</p>
          </div>
          <BusinessEmailCards compact />
        </div>
      </div>
    </section>
  );
}
