import Link from "next/link";
import Image from "next/image";
import { ServiceIcon } from "@/components/service-icon";

export type ServiceItem = {
  slug: string; title: string; pillar: string; short: string; body?: string; bullets?: string[];
  outcome?: string; result?: string; audience?: string; deliverables?: string[]; process?: string[];
  tools?: string[]; image?: string;
};

const pillarCopy: Record<string, { label: string; title: string; text: string; icon: string }> = {
  Support: { label: "Support", title: "Support customers", text: "Zendesk, returns, refunds, tracking and Shopify operations handled as one calm customer system.", icon: "support" },
  Grow: { label: "Grow", title: "Win new customers", text: "Verified B2B prospects and LinkedIn outreach that give sales real conversations.", icon: "grow" },
  Build: { label: "Build", title: "Build & automate", text: "Development and automation that remove the manual work behind repeat tickets.", icon: "build" },
};

export function ServiceCard({ service, priority = false }: { service: ServiceItem; priority?: boolean }) {
  const bullets = (service.deliverables?.length ? service.deliverables : service.bullets || []).slice(0, 3);
  return (
    <article className={`svc-card svc-card--${service.pillar.toLowerCase()}`}>
      <Link className="svc-card-media" href={`/services/${service.slug}`} aria-label={`Explore ${service.title}`}>
        {service.image && (
          <Image
            src={service.image}
            alt={`${service.title} graphic by MATIG Technologix`}
            width={1200}
            height={760}
            priority={priority}
            loading={priority ? undefined : "lazy"}
            sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 430px"
          />
        )}
        <span className="svc-card-shade" aria-hidden="true" />
        <span className="svc-pillar-badge">{service.pillar}</span>
        {service.result && <span className="svc-result-badge">{service.result}</span>}
      </Link>
      <div className="svc-card-body">
        <div className="svc-card-title-row">
          <ServiceIcon name={service.slug} />
          <div>
            <h3>{service.title}</h3>
            {service.audience && <p className="svc-audience">{service.audience}</p>}
          </div>
        </div>
        <p className="svc-outcome">{service.outcome || service.short}</p>
        {bullets.length > 0 && (
          <ul className="svc-checks">
            {bullets.map((b) => <li key={b}>{b}</li>)}
          </ul>
        )}
        {service.tools?.length ? (
          <div className="svc-tools" aria-label={`${service.title} tools`}>
            {service.tools.slice(0, 4).map((tool) => <span key={tool}>{tool}</span>)}
          </div>
        ) : null}
        <div className="svc-card-actions">
          <Link className="btn svc-explore" href={`/services/${service.slug}`}>Explore service <span aria-hidden="true">→</span></Link>
          <Link className="svc-audit-link" href={`/contact?type=cx_audit&service=${service.slug}`}>Free audit</Link>
        </div>
      </div>
    </article>
  );
}

export function ServicesGrid({ services }: { services: ServiceItem[] }) {
  return (
    <div className="svc-grid">
      {services.map((service, i) => <ServiceCard key={service.slug} service={service} priority={i === 0} />)}
    </div>
  );
}

export function ServicePillars({ services }: { services: ServiceItem[] }) {
  return (
    <div className="svc-pillars">
      {Object.values(pillarCopy).map((pillar) => {
        const items = services.filter((s) => s.pillar === pillar.label);
        return (
          <article className={`svc-pillar svc-pillar--${pillar.label.toLowerCase()}`} key={pillar.label}>
            <ServiceIcon name={pillar.icon} variant="pillar" />
            <span className="tag">{pillar.label}</span>
            <h3>{pillar.title}</h3>
            <p>{pillar.text}</p>
            <div className="svc-pillar-links">
              {items.map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.title} <span aria-hidden="true">→</span></Link>)}
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function ServicesSection({ services, heading = true }: { services: ServiceItem[]; heading?: boolean }) {
  return (
    <section className="section svc-section" id="services">
      <div className="wrap">
        {heading && (
          <div className="section-head svc-head">
            <p className="eyebrow">Support · Grow · Build</p>
            <h2>Services built around results, not tasks.</h2>
            <p className="section-sub">Pick one service or combine them into a dedicated monthly team. Every service starts with a free audit, a small paid pilot, clear scope and weekly reporting.</p>
            <div className="actions">
              <Link className="btn primary btn-lg" href="/contact?type=cx_audit">Get a Free CX Audit</Link>
              <Link className="btn btn-lg" href="/packages">View Packages</Link>
              <Link className="btn btn-lg" href="/services">All Services</Link>
            </div>
          </div>
        )}
        <ServicePillars services={services} />
        <ServicesGrid services={services} />
      </div>
    </section>
  );
}
