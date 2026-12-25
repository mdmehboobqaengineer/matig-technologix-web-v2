import Link from "next/link";
import Image from "next/image";
import { PremiumIcon, type PremiumIconName } from "@/components/premium-icons";
import { packageContactHref } from "@/lib/contact-options";

export type PackageItem = {
  slug?: string;
  title: string;
  price: string;
  description?: string;
  bestFor?: string;
  outcome?: string;
  features: string[];
  tools?: string[];
  image?: string;
  featured?: boolean;
};

const packageMeta: Record<string, { icon: PremiumIconName; tone: "navy" | "green" | "violet"; kicker: string; result: string }> = {
  "cx-starter": { icon: "tickets", tone: "navy", kicker: "Support essentials", result: "500+ tickets handled in 3 months" },
  "support-growth": { icon: "revenue", tone: "green", kicker: "Support + pipeline", result: "202+ jobs · 100% Job Success" },
  "dedicated-team": { icon: "team", tone: "violet", kicker: "Your remote team", result: "7,172 hours delivered" },
};

export function PackageCard({ pkg, index, priority = false }: { pkg: PackageItem; index: number; priority?: boolean }) {
  const featured = pkg.featured || index === 1;
  const meta = packageMeta[pkg.slug || ""] || packageMeta["cx-starter"];
  const contactHref = packageContactHref(pkg.slug || pkg.title);
  return (
    <article className={`pkg-card${featured ? " is-featured" : ""}`}>
      <div className="pkg-media">
        {pkg.image && (
          <Image
            src={pkg.image}
            alt={`${pkg.title} package graphic by MATIG Technologix`}
            width={1200}
            height={760}
            priority={priority}
            loading={priority ? undefined : "lazy"}
            sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 430px"
          />
        )}
        <span className="pkg-media-shade" aria-hidden="true" />
        <span className="pkg-kicker">{meta.kicker}</span>
        {featured && <span className="pkg-featured-badge">★ Most popular</span>}
        <span className="pkg-result-badge">{meta.result}</span>
      </div>
      <div className="pkg-body">
        <div className="pkg-title-row">
          <PremiumIcon name={meta.icon} tone={meta.tone} />
          <div>
            <h3>{pkg.title}</h3>
            <p className="pkg-price">{pkg.price}</p>
          </div>
        </div>
        {pkg.description && <p className="pkg-description">{pkg.description}</p>}
        {pkg.bestFor && (
          <p className="pkg-best-for"><strong>Best for:</strong> {pkg.bestFor}</p>
        )}
        {pkg.outcome && <p className="pkg-outcome">{pkg.outcome}</p>}
        <ul className="pkg-checks">
          {pkg.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
        {pkg.tools?.length ? (
          <div className="pkg-tools" aria-label={`${pkg.title} tools`}>
            {pkg.tools.map((tool) => <span key={tool}>{tool}</span>)}
          </div>
        ) : null}
        <div className="pkg-actions">
          <Link className={`btn btn-lg pkg-request-btn${featured ? " is-featured" : ""}`} href={contactHref}>
            <span>Request pricing</span><span className="pkg-btn-arrow" aria-hidden="true">→</span>
          </Link>
          <Link className="btn pkg-pilot-btn" href={packageContactHref(pkg.slug || pkg.title, { type: "cx_audit" })}>
            <span className="pkg-pilot-icon" aria-hidden="true">✓</span><span>Start with a small paid pilot</span><span className="pkg-btn-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export function PackagesGrid({ packages, priorityFirst = false }: { packages: PackageItem[]; priorityFirst?: boolean }) {
  return (
    <div className="pkg-grid">
      {packages.slice(0, 3).map((pkg, i) => (
        <PackageCard key={pkg.slug || pkg.title} pkg={pkg} index={i} priority={priorityFirst && i === 1} />
      ))}
    </div>
  );
}

export function PackagesSection({ packages }: { packages: PackageItem[] }) {
  return (
    <section className="section alt pkg-section" id="packages">
      <div className="wrap">
        <div className="section-head pkg-head">
          <p className="eyebrow">Packages · Support · Grow · Build</p>
          <h2>Recurring teams, clear scope.</h2>
          <p className="section-sub">
            Start with a free CX audit and a small paid pilot, then move to the custom monthly
            retainer that matches your ticket, growth and automation volume. No invented prices —
            pricing is scoped to your real workload.
          </p>
          <div className="actions">
            <Link className="btn primary btn-lg pkg-audit-btn" href="/contact?type=cx_audit"><span>Get a Free CX Audit</span><span className="pkg-btn-arrow" aria-hidden="true">→</span></Link>
            <Link className="btn btn-lg" href="/packages">Compare packages</Link>
          </div>
        </div>
        <PackagesGrid packages={packages} />
        <div className="pkg-outcome-strip" aria-label="Every package includes">
          <span><strong>Small paid pilot first</strong> See real work before a retainer</span>
          <span><strong>Weekly reporting</strong> Ticket drivers, leads and next fixes</span>
          <span><strong>One project manager</strong> Clear ownership and communication</span>
          <span><strong>Reply in 1 business day</strong> hello@matigtechnologix.online</span>
        </div>
      </div>
    </section>
  );
}

const comparisonRows: [string, string, string, string][] = [
  ["Zendesk tickets, returns & refunds", "Included", "Included", "Included"],
  ["17TRACK tracking + WISMO prevention", "Included", "Included", "Included"],
  ["B2B lead generation", "Add-on", "Included", "Included"],
  ["LinkedIn outreach + CRM enrichment", "Add-on", "Included", "Included"],
  ["Shopify store operations", "Add-on", "Add-on", "Included"],
  ["Development & automation", "Add-on", "Add-on", "Included"],
  ["Priority coverage & escalation owner", "Standard", "Standard", "Priority"],
  ["Weekly reporting + project manager", "Included", "Included", "Included"],
  ["How pricing works", "Custom retainer", "Custom retainer", "Custom retainer"],
];

export function PackageComparison({ packages }: { packages: PackageItem[] }) {
  const plans = packages.slice(0, 3);
  return (
    <div className="pkg-compare-wrap">
      <table className="pkg-compare">
        <thead>
          <tr>
            <th scope="col">Compare what is included</th>
            {plans.map((pkg, i) => (
              <th scope="col" key={pkg.slug || pkg.title} className={i === 1 ? "pkg-compare-featured" : undefined}>
                {pkg.title}{i === 1 ? " ★" : ""}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comparisonRows.map(([label, ...values]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {values.map((value, i) => (
                <td key={`${label}-${i}`} className={i === 1 ? "pkg-compare-featured" : undefined}>
                  <span className={value === "Included" ? "pkg-yes" : value === "Priority" ? "pkg-priority" : "pkg-addon"}>
                    {value === "Included" ? "✓ Included" : value}
                  </span>
                </td>
              ))}
            </tr>
          ))}
          <tr className="pkg-compare-cta">
            <th scope="row">Next step</th>
            {plans.map((pkg, i) => (
              <td key={pkg.slug || pkg.title} className={i === 1 ? "pkg-compare-featured" : undefined}>
                <Link className={`btn pkg-request-btn pkg-request-btn--compact${i === 1 ? " is-featured" : ""}`} href={packageContactHref(pkg.slug || pkg.title)}>
                  <span>Request pricing</span><span className="pkg-btn-arrow" aria-hidden="true">→</span>
                </Link>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export const packageFaqs = [
  {
    q: "Why is there no fixed price on the packages page?",
    a: "Ticket volume, coverage hours, lead volume and automation scope vary by brand. MATIG scopes a custom monthly retainer after a free CX audit, so you only pay for the team size you actually need. Request pricing and we reply within one business day.",
  },
  {
    q: "Can we start with a small paid pilot?",
    a: "Yes — that is how most clients start. We begin with real Zendesk tickets, a sample lead list or one automation, with clear reporting, before any monthly retainer commitment.",
  },
  {
    q: "Which package should a Shopify brand choose?",
    a: "CX Starter covers Zendesk tickets, returns, refunds and 17TRACK tracking. Choose Support + Growth if you also need B2B leads and LinkedIn outreach. Choose Dedicated Team when you need Shopify operations, development or automation capacity beside support.",
  },
  {
    q: "What reporting do we receive each week?",
    a: "Ticket drivers, response quality, returns/refund status, tracking exceptions, lead delivery and next fixes — summarized clearly by your project manager so you always know what changed and what is next.",
  },
  {
    q: "Can we add services later?",
    a: "Yes. Lead generation, Shopify support, QA/API testing and development/automation can be added as add-ons or by moving to Support + Growth or Dedicated Team as volume grows.",
  },
];
