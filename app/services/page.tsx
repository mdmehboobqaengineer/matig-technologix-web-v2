import Link from "next/link";
import Image from "next/image";
import { getServices, getPackages, getTestimonials, getUseCases, getFaqs, getSettings } from "@/lib/content";
import { packageContactHref } from "@/lib/contact-options";
import { pageMeta } from "@/lib/seo";
import { CTA, JsonLd, Proof } from "@/components/ui";
import { ServicesGrid, ServicePillars } from "@/components/services";
import { SkillsStrip } from "@/components/skills-strip";
import { TestimonialGrid } from "@/components/testimonials";
import { UseCaseGrid } from "@/components/use-cases";
import { BusinessEmailCards } from "@/components/business-emails";
import { cloudinaryAssets } from "@/lib/assets";

export const metadata = pageMeta(
  "Zendesk Support, Shopify, Lead Generation & Automation Services",
  "MATIG Technologix services: Zendesk customer support, returns and refunds, 17TRACK order tracking, Shopify support, B2B lead generation, and Node.js/Python/Google Apps Script automation.",
  "/services",
);
export const revalidate = 60;

const steps = [
  ["1", "Free audit", "We review tickets, returns, tracking, store friction and growth data to find the fastest wins."],
  ["2", "Small paid pilot", "Start with real tickets, a sample lead list or one automation before any long-term commitment."],
  ["3", "Monthly team", "Scale into a recurring Support, Grow or Build package with weekly reporting and clear ownership."],
];

export default async function Page() {
  const [services, packages, testimonials, useCases, faqs, settings] = await Promise.all([
    getServices(), getPackages(), getTestimonials(), getUseCases(), getFaqs(), getSettings(),
  ]);
  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "MATIG Technologix Services",
    itemListElement: services.map((s: any, i: number) => ({
      "@type": "ListItem", position: i + 1, name: s.title,
      url: `${settings.url || "https://matigtechnologix.online"}/services/${s.slug}`,
    })),
  };
  const faqLd = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqs.map((f: any) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return <>
    <JsonLd data={itemListLd} />
    <JsonLd data={faqLd} />

    <section className="hero svc-hero">
      <div className="wrap svc-hero-grid">
        <div>
          <p className="hero-badge"><span className="pulse-dot" aria-hidden="true" />Support · Grow · Build</p>
          <h1>One team to support customers, win leads and automate operations.</h1>
          <p className="lead">Zendesk customer support, returns and refunds, 17TRACK tracking, Shopify support, B2B lead generation and development/automation — managed as one accountable monthly team.</p>
          <div className="actions">
            <Link className="btn primary btn-lg" href="/contact?type=cx_audit">Get a Free CX Audit</Link>
            <Link className="btn btn-lg" href="/packages">View Packages</Link>
            <Link className="btn btn-lg" href="/use-cases">See Results</Link>
          </div>
          <ul className="hero-checks">
            <li>202+ jobs delivered</li>
            <li>100% Job Success</li>
            <li>500+ tickets in 3 months</li>
            <li>Small paid pilot first</li>
          </ul>
        </div>
        <div className="svc-hero-visual">
          <Image src={services[0]?.image || cloudinaryAssets.serviceZendeskSupport} alt="Zendesk customer support dashboard graphic by MATIG Technologix" width={1200} height={760} priority sizes="(max-width:900px) 100vw, 620px" />
          <div className="svc-hero-chip svc-hero-chip-a"><strong>500+</strong><span>Support tickets in 3 months</span></div>
          <div className="svc-hero-chip svc-hero-chip-b"><strong>100%</strong><span>Job Success on Upwork</span></div>
        </div>
      </div>
    </section>

    <Proof items={settings.proof} />
    <SkillsStrip />

    <section className="section svc-section">
      <div className="wrap">
        <div className="section-head svc-head">
          <p className="eyebrow">Choose your outcome</p>
          <h2>Support. Grow. Build.</h2>
          <p className="section-sub">Start where the pain is biggest. Combine services later into one dedicated team with one project manager and one weekly report.</p>
        </div>
        <ServicePillars services={services} />
        <ServicesGrid services={services} />
      </div>
    </section>

    <section className="section alt">
      <div className="wrap">
        <div className="section-head"><p className="eyebrow">How it works</p><h2>Audit first. Pilot second. Retainer when it works.</h2></div>
        <div className="grid steps-grid">
          {steps.map(([n, t, d]) => <article className="card step-card" key={n}><span className="step-num" aria-hidden="true">{n}</span><h3>{t}</h3><p>{d}</p></article>)}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="wrap">
        <div className="section-head"><p className="eyebrow">Packages</p><h2>Turn services into a monthly team.</h2><p className="section-sub">Clear scope, recurring delivery and reporting — without hiring three separate teams.</p></div>
        <div className="grid packages-grid">
          {packages.map((p: any, i: number) => (
            <article className={`card package-card${i === 1 ? " is-featured" : ""}`} key={p.title}>
              {i === 1 && <span className="featured-badge">Most popular</span>}
              <span className="tag">{p.price}</span><h3>{p.title}</h3>
              {p.description && <p>{p.description}</p>}
              <ul className="check-list">{p.features.map((f: string) => <li key={f}>{f}</li>)}</ul>
              <Link className={`btn pkg-request-btn${i === 1 ? " is-featured" : ""}`} href={packageContactHref(p.slug || p.title)}><span>Request pricing</span><span className="pkg-btn-arrow" aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="section alt">
      <div className="wrap">
        <div className="section-head"><p className="eyebrow">Proof</p><h2>Results behind the services.</h2><p className="section-sub">Explore outcome-first use cases, then read original verified client testimonials.</p></div>
        <UseCaseGrid items={useCases} />
        <div className="actions center-actions"><Link className="btn" href="/use-cases">See all use cases →</Link><Link className="btn" href="/testimonials">Read testimonials →</Link></div>
      </div>
    </section>

    <section className="section testimonials-section">
      <div className="wrap">
        <div className="section-head testimonials-head"><p className="eyebrow">Verified testimonials</p><h2>Clients stay because communication is clear.</h2></div>
        <TestimonialGrid items={testimonials.slice(0, 3)} variant="home" upworkUrl={settings.upwork} />
      </div>
    </section>

    <section className="section alt">
      <div className="wrap faq-wrap">
        <div className="section-head"><p className="eyebrow">FAQ</p><h2>Service questions, answered.</h2></div>
        {faqs.map((f: any) => <details className="faq-item" key={f.q}><summary>{f.q}<span aria-hidden="true">+</span></summary><p>{f.a}</p></details>)}
      </div>
    </section>

    <section className="section">
      <div className="wrap">
        <div className="section-head"><p className="eyebrow">Business emails</p><h2>Prefer email? Talk to the right person.</h2></div>
        <BusinessEmailCards compact />
      </div>
    </section>

    <CTA />
  </>;
}
