import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/site";
import { getServices, getPackages, getTestimonials, getUseCases, getSettings } from "@/lib/content";
import { packageContactHref } from "@/lib/contact-options";
import { pageMeta } from "@/lib/seo";
import { CTA, JsonLd, Proof } from "@/components/ui";
import { ServiceCard } from "@/components/services";
import { ServiceIcon } from "@/components/service-icon";
import { TestimonialGrid } from "@/components/testimonials";
import { UseCaseGrid } from "@/components/use-cases";
import { BusinessEmailCards } from "@/components/business-emails";

export const revalidate = 60;

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((s: any) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const services = await getServices();
  const s = services.find((x: any) => x.slug === slug);
  return s ? pageMeta(s.seoTitle || `${s.title} Services`, s.seoDescription || s.short, `/services/${s.slug}`) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [services, packages, testimonials, useCases, settings] = await Promise.all([
    getServices(), getPackages(), getTestimonials(), getUseCases(), getSettings(),
  ]);
  const s = services.find((x: any) => x.slug === slug);
  if (!s) notFound();

  const related = services.filter((x: any) => x.slug !== s.slug).slice(0, 3);
  const deliverables: string[] = s.deliverables?.length ? s.deliverables : (s.bullets || []);
  const process: string[] = s.process?.length ? s.process : ["Free audit", "Small paid pilot", "Monthly dedicated team", "Weekly reporting"];
  const tools: string[] = s.tools?.length ? s.tools : [];
  const faqs: { q: string; a: string }[] = s.faqs?.length ? s.faqs : [];
  const relevantUseCases = useCases.filter((u: any) =>
    String(u.service || "").toLowerCase().includes(String(s.title).split(" ")[0].toLowerCase()) ||
    String(u.category || "").toLowerCase() === String(s.pillar).toLowerCase()
  ).slice(0, 3);

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.short,
    serviceType: s.title,
    category: s.pillar,
    provider: { "@type": "Organization", name: site.name, url: site.url },
    areaServed: ["USA", "UK", "Australia", "Canada", "Europe", "UAE"],
    url: `${site.url}/services/${s.slug}`,
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
      { "@type": "ListItem", position: 3, name: s.title, item: `${site.url}/services/${s.slug}` },
    ],
  };
  const faqLd = faqs.length ? {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  } : null;

  return <>
    <JsonLd data={serviceLd} />
    <JsonLd data={breadcrumbLd} />
    {faqLd && <JsonLd data={faqLd} />}

    <section className="hero svc-detail-hero">
      <div className="wrap svc-hero-grid">
        <div>
          <nav className="svc-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/services">Services</Link><span aria-hidden="true">/</span>
            <span aria-current="page">{s.title}</span>
          </nav>
          <p className="hero-badge"><span className="pulse-dot" aria-hidden="true" />{s.pillar} service · MATIG Technologix</p>
          <h1>{s.title}</h1>
          <p className="svc-detail-result">{s.result || s.outcome || s.short}</p>
          <p className="lead">{s.body || s.short}</p>
          {s.audience && <p className="svc-detail-audience"><strong>Best for:</strong> {s.audience}</p>}
          <div className="actions">
            <Link className="btn primary btn-lg" href={`/contact?type=cx_audit&service=${s.slug}`}>Get a Free Audit</Link>
            <Link className="btn btn-lg" href={`/contact?service=${s.slug}`}>Discuss this service</Link>
            <Link className="btn btn-lg" href="/packages">View Packages</Link>
          </div>
          <ul className="hero-checks"><li>Small paid pilot first</li><li>Weekly reporting</li><li>Reply within one business day</li></ul>
        </div>
        <div className="svc-hero-visual">
          {s.image && <Image src={s.image} alt={`${s.title} graphic by MATIG Technologix`} width={1200} height={760} priority sizes="(max-width:900px) 100vw, 620px" />}
          <div className="svc-hero-chip svc-hero-chip-a"><ServiceIcon name={s.slug} /><span><strong>{s.pillar}</strong><small>{s.result || s.short}</small></span></div>
        </div>
      </div>
    </section>

    <Proof items={settings.proof} />

    <section className="section svc-section">
      <div className="wrap">
        <div className="section-head svc-head">
          <p className="eyebrow">Outcome first</p>
          <h2>{s.outcome || s.short}</h2>
          <p className="section-sub">Clear deliverables, tools and ownership — so you know exactly what the MATIG team will do each week.</p>
        </div>
        <div className="svc-detail-grid">
          <article className="svc-panel svc-panel-main">
            <h3>What is included</h3>
            <ul className="svc-deliverables">
              {deliverables.map((d) => <li key={d}><span aria-hidden="true">✓</span>{d}</li>)}
            </ul>
            {tools.length > 0 && <>
              <h4>Tools & skills</h4>
              <div className="svc-tools svc-tools-large">{tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
            </>}
          </article>
          <aside className="svc-panel svc-process-panel">
            <h3>How we start</h3>
            <ol className="svc-process">
              {process.map((step, i) => <li key={step}><span>{i + 1}</span><p>{step}</p></li>)}
            </ol>
            <Link className="btn primary" href={`/contact?type=cx_audit&service=${s.slug}`}>Start with a free audit</Link>
          </aside>
        </div>
      </div>
    </section>

    <section className="section alt">
      <div className="wrap">
        <div className="section-head"><p className="eyebrow">Packages</p><h2>Add {s.title} to a monthly team.</h2></div>
        <div className="grid packages-grid">
          {packages.map((p: any, i: number) => (
            <article className={`card package-card${i === 1 ? " is-featured" : ""}`} key={p.title}>
              {i === 1 && <span className="featured-badge">Most popular</span>}
              <span className="tag">{p.price}</span><h3>{p.title}</h3>
              {p.description && <p>{p.description}</p>}
              <ul className="check-list">{p.features.map((f: string) => <li key={f}>{f}</li>)}</ul>
              <Link className={`btn pkg-request-btn${i === 1 ? " is-featured" : ""}`} href={packageContactHref(p.slug || p.title, { service: s.slug })}><span>Request pricing</span><span className="pkg-btn-arrow" aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
      </div>
    </section>

    {relevantUseCases.length > 0 && (
      <section className="section">
        <div className="wrap">
          <div className="section-head"><p className="eyebrow">Use cases</p><h2>See the result in action.</h2></div>
          <UseCaseGrid items={relevantUseCases} />
          <div className="actions center-actions"><Link className="btn" href="/use-cases">See all use cases →</Link></div>
        </div>
      </section>
    )}

    <section className="section alt testimonials-section">
      <div className="wrap">
        <div className="section-head testimonials-head"><p className="eyebrow">Verified testimonials</p><h2>Original client feedback.</h2></div>
        <TestimonialGrid items={testimonials.slice(0, 3)} variant="home" upworkUrl={settings.upwork} />
      </div>
    </section>

    {faqs.length > 0 && (
      <section className="section">
        <div className="wrap faq-wrap">
          <div className="section-head"><p className="eyebrow">FAQ</p><h2>{s.title} questions.</h2></div>
          {faqs.map((f) => <details className="faq-item" key={f.q}><summary>{f.q}<span aria-hidden="true">+</span></summary><p>{f.a}</p></details>)}
        </div>
      </section>
    )}

    <section className="section alt svc-section">
      <div className="wrap">
        <div className="section-head svc-head"><p className="eyebrow">Explore more</p><h2>Combine services into one team.</h2></div>
        <div className="svc-grid">{related.map((service: any) => <ServiceCard key={service.slug} service={service} />)}</div>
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
