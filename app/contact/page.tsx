import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import ContactForm from "./form";
import { getSettings } from "@/lib/content";
import { BusinessEmailCards } from "@/components/business-emails";
import { mailto } from "@/lib/site";

export const metadata = pageMeta("Contact", "Contact MATIG for Zendesk support, returns, refunds, tracking, lead generation or automation.", "/contact");
export const revalidate = 60;

export default async function Page({ searchParams }: { searchParams: Promise<{ service?: string; type?: string }> }) {
  const q = await searchParams;
  const settings = await getSettings();
  const wa = String(settings.whatsapp || "").replace(/[^0-9]/g, "");
  const titles: Record<string, [string, string]> = {
    cx_audit: ["Get your free CX audit.", "Tell us about your store and ticket volume. We will map the fastest support, returns, tracking and growth wins — no obligation."],
    book_call: ["Book a call with MATIG.", "Tell us what you need and we will reply within one business day to schedule a time that suits your timezone."],
    package: ["Request package pricing.", "Tell us your ticket volume and goals and we will recommend the right monthly scope and team size."],
  };
  const [title, sub] = titles[q.type || ""] || ["Tell us what you need.", "Your message goes straight to the MATIG admin inbox. We reply within one business day."];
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
            <ContactForm service={q.service || ""} type={q.type || "contact"} />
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
