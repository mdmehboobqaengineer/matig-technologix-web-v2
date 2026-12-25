import Link from "next/link";
import Image from "next/image";
import { getPackages, getServices, getSettings, getTestimonials, getUseCases } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { CTA, JsonLd, Proof } from "@/components/ui";
import { BusinessEmailCards } from "@/components/business-emails";
import { PackageComparison, PackagesGrid, packageFaqs } from "@/components/packages";
import { PremiumIcon } from "@/components/premium-icons";
import { ServiceIcon } from "@/components/service-icon";
import { TestimonialGrid } from "@/components/testimonials";
import { UseCaseGrid } from "@/components/use-cases";
import { UpworkButton } from "@/components/social-bar";

export const metadata = pageMeta(
  "Packages — Zendesk Support, Lead Generation & Dedicated Team",
  "MATIG Technologix packages: CX Starter, Support + Growth and Dedicated Team. Zendesk support, returns, refunds, 17TRACK tracking, B2B lead generation and automation. Start with a free CX audit and small paid pilot.",
  "/packages",
);
export const revalidate = 60;

const pilotSteps = [
  ["1", "Free CX & growth audit", "We review ticket types, returns/refund flow, tracking messages, lead funnel and manual work — then recommend the right package and pilot scope."],
  ["2", "Small paid pilot", "Real tickets, a sample verified lead list or one automation. You judge response quality, accuracy and reporting before committing."],
  ["3", "Custom monthly retainer", "Scale into CX Starter, Support + Growth or Dedicated Team with clear scope, weekly reporting and one project manager."],
] as const;

export default async function Page() {
  const [packages, services, settings, testimonials, useCases] = await Promise.all([
    getPackages(), getServices(), getSettings(), getTestimonials(), getUseCases(),
  ]);
  const bookHref = settings.bookingUrl || "/contact?type=book_call";
  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "MATIG Technologix Packages",
    itemListElement: packages.slice(0, 3).map((pkg: any, i: number) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: pkg.title,
        description: pkg.description || pkg.outcome || "",
        provider: { "@type": "Organization", name: "MATIG Technologix", url: "https://matigtechnologix.online" },
        areaServed: ["USA", "UK", "Australia", "Canada", "Europe", "UAE"],
      },
    })),
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: packageFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return <>
    <JsonLd data={itemListLd} />
    <JsonLd data={faqLd} />

    <section className="hero pkg-hero">
      <div className="wrap pkg-hero-grid">
        <div className="pkg-hero-copy">
          <div className="pkg-hero-logo">
            <Image src={settings.logo} alt="MATIG Technologix logo" width={170} height={121} priority />
          </div>
          <p className="eyebrow">Packages · Support · Grow · Build</p>
          <h1>Recurring teams, clear scope.</h1>
          <p className="lead">
            Choose CX support, support plus growth, or a dedicated team across Shopify,
            development and automation. Start with a free audit and small paid pilot —
            pricing is a custom monthly retainer matched to your real volume.
          </p>
          <div className="actions">
            <Link className="btn primary btn-lg pkg-audit-btn" href="/contact?type=cx_audit"><span>Get a Free CX Audit</span><span className="pkg-btn-arrow" aria-hidden="true">→</span></Link>
            <Link className="btn btn-lg" href={bookHref}>Book a Call</Link>
            <UpworkButton href={settings.upwork} label="View Upwork agency profile" />
          </div>
          <ul className="hero-checks">
            <li>202+ jobs · 100% Job Success</li>
            <li>500+ support tickets in 3 months</li>
            <li>Reply within one business day</li>
          </ul>
        </div>
        <div className="pkg-hero-visual">
          <figure className="pkg-hero-team">
            <Image
              src={settings.teamImage}
              alt="MATIG Technologix team members together at the company office"
              width={1280}
              height={625}
              priority
              sizes="(max-width:640px) 100vw, (max-width:1024px) 90vw, 620px"
            />
            <figcaption>Real specialists, one project manager — Muhammad Mehboob owns delivery.</figcaption>
          </figure>
          <div className="pkg-hero-chip pkg-hero-chip-a">
            <PremiumIcon name="success" tone="green" />
            <span><strong>100%</strong><small>Job Success on Upwork</small></span>
          </div>
          <div className="pkg-hero-chip pkg-hero-chip-b">
            <PremiumIcon name="pilot" tone="navy" />
            <span><strong>Small pilot first</strong><small>See real work before a retainer</small></span>
          </div>
        </div>
      </div>
    </section>

    <Proof items={settings.proof} />

    <section className="section pkg-section">
      <div className="wrap">
        <div className="section-head pkg-head">
          <p className="eyebrow">Choose your team</p>
          <h2>Three packages. One accountable team.</h2>
          <p className="section-sub">
            Every package includes clear scope, weekly reporting and a project manager.
            Request pricing for a custom monthly retainer — no invented fixed prices.
          </p>
        </div>
        <PackagesGrid packages={packages} priorityFirst />
        <div className="pkg-outcome-strip" aria-label="Every package includes">
          <span><strong>Small paid pilot first</strong> Real tickets, leads or automation</span>
          <span><strong>Weekly reporting</strong> Drivers, outcomes and next fixes</span>
          <span><strong>International coverage</strong> USA · UK · AU · CA · EU · UAE</span>
          <span><strong>Clear escalation</strong> Sensitive cases never sit silent</span>
        </div>
        <p className="section-sub center-note">
          Not sure which fits? <Link className="inline-link" href="/contact?type=cx_audit">Get a free CX audit</Link>{" "}
          and we will recommend the right starting scope.
        </p>
      </div>
    </section>

    <section className="section alt">
      <div className="wrap">
        <div className="section-head pkg-head">
          <p className="eyebrow">Compare packages</p>
          <h2>See exactly what changes as you scale.</h2>
          <p className="section-sub">Support is the foundation. Growth adds pipeline. Dedicated Team adds Shopify, development, automation and priority coverage.</p>
        </div>
        <PackageComparison packages={packages} />
      </div>
    </section>

    <section className="section">
      <div className="wrap">
        <div className="section-head pkg-head">
          <p className="eyebrow">How the pilot works</p>
          <h2>Prove the fit before the retainer.</h2>
        </div>
        <div className="grid steps-grid">
          {pilotSteps.map(([n, title, text]) => (
            <article className="card step-card pkg-step" key={n}>
              <span className="step-num" aria-hidden="true">{n}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="actions center-actions">
          <Link className="btn primary btn-lg pkg-audit-btn" href="/contact?type=cx_audit"><span>Claim my free audit</span><span className="pkg-btn-arrow" aria-hidden="true">→</span></Link>
          <Link className="btn btn-lg" href={bookHref}>Book a Call</Link>
        </div>
      </div>
    </section>

    <section className="section alt">
      <div className="wrap">
        <div className="section-head pkg-head">
          <p className="eyebrow">Add-ons &amp; services</p>
          <h2>Add capacity where the bottleneck is.</h2>
          <p className="section-sub">Any service can be added to a package or started as a focused pilot.</p>
        </div>
        <div className="pkg-addons">
          {services.slice(0, 6).map((service: any) => (
            <Link className="pkg-addon-card" href={`/services/${service.slug}`} key={service.slug}>
              <ServiceIcon name={service.slug} />
              <span>
                <strong>{service.title}</strong>
                <small>{service.result || service.short}</small>
              </span>
              <span className="pkg-addon-arrow" aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="wrap">
        <div className="section-head pkg-head">
          <p className="eyebrow">Use cases</p>
          <h2>Outcomes behind the packages.</h2>
          <p className="section-sub">Result-first support, growth and automation stories. Explore any card for the full challenge and solution.</p>
        </div>
        <UseCaseGrid items={useCases} />
        <div className="actions center-actions">
          <Link className="btn" href="/use-cases">See all use cases →</Link>
        </div>
      </div>
    </section>

    <section className="section alt testimonials-section">
      <div className="wrap">
        <div className="section-head testimonials-head">
          <p className="eyebrow">Verified testimonials</p>
          <h2>Clients stay because communication is clear.</h2>
          <p className="section-sub">
            Original verified Upwork reviews only — 202+ jobs, 7,172 hours, $60K+ earned and 100% Job Success.
          </p>
        </div>
        <TestimonialGrid items={testimonials.slice(0, 3)} variant="home" upworkUrl={settings.upwork} />
        <div className="actions center-actions testimonials-home-action">
          <Link className="btn btn-proof" href="/testimonials">Read client proof <span className="btn-proof-arrow" aria-hidden="true">→</span></Link>
          <UpworkButton href={settings.upwork} label="View Upwork agency profile" />
        </div>
      </div>
    </section>

    <section className="section">
      <div className="wrap faq-wrap">
        <div className="section-head">
          <p className="eyebrow">Package FAQ</p>
          <h2>Pricing and pilot questions, answered.</h2>
        </div>
        {packageFaqs.map((f) => (
          <details className="faq-item" key={f.q}>
            <summary>{f.q}<span aria-hidden="true">+</span></summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>

    <section className="section alt">
      <div className="wrap">
        <div className="section-head pkg-head">
          <p className="eyebrow">Business emails</p>
          <h2>Prefer email? Talk to the right person.</h2>
          <p className="section-sub">General inquiries, partnerships or project delivery — we reply within one business day.</p>
        </div>
        <BusinessEmailCards compact />
      </div>
    </section>

    <CTA />
  </>;
}
