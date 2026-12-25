import Link from "next/link";
import Image from "next/image";
import { getPosts, getServices, getSettings, getTestimonials, getUseCases } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { CTA, JsonLd, Proof } from "@/components/ui";
import { BusinessEmailCards } from "@/components/business-emails";
import { BlogExplorer, NewsletterForm } from "@/components/blog";
import { PremiumIcon } from "@/components/premium-icons";
import { TestimonialGrid } from "@/components/testimonials";
import { UpworkButton } from "@/components/social-bar";

export const metadata = pageMeta(
  "Blog — Shopify Support, Lead Generation & Automation Insights",
  "Practical MATIG Technologix insights on Zendesk customer support, Shopify returns and refunds, 17TRACK order tracking, verified B2B lead generation and automation. New article every 15 days.",
  "/blog",
);
export const revalidate = 60;

export default async function Page() {
  const [posts, services, settings, testimonials, useCases] = await Promise.all([
    getPosts(), getServices(), getSettings(), getTestimonials(), getUseCases(),
  ]);
  const blogLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "MATIG Technologix Blog",
    description: "Shopify customer support, returns, refunds, 17TRACK tracking, B2B lead generation and automation insights.",
    url: `${site.url}/blog`,
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    blogPost: posts.map((p: any) => ({
      "@type": "BlogPosting",
      headline: p.title,
      description: p.excerpt,
      url: `${site.url}/blog/${p.slug}`,
      datePublished: p.date || undefined,
      author: { "@type": "Person", name: p.author || "Muhammad Mehboob" },
    })),
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
    ],
  };

  return <>
    <JsonLd data={blogLd} />
    <JsonLd data={breadcrumbLd} />

    <section className="hero blog-hero">
      <div className="wrap blog-hero-grid">
        <div className="blog-hero-copy">
          <div className="pkg-hero-logo">
            <Image src={settings.logo} alt="MATIG Technologix logo" width={170} height={121} priority />
          </div>
          <p className="eyebrow">Blog · Support · Grow · Build</p>
          <h1>Practical insights for growing brands.</h1>
          <p className="lead">
            Zendesk customer support, Shopify returns and refunds, 17TRACK order tracking,
            verified B2B lead generation and automation — written from real delivery work,
            with a new article every 15 days.
          </p>
          <div className="actions">
            <Link className="btn primary btn-lg" href="/contact?type=cx_audit">Get a Free CX Audit</Link>
            <Link className="btn btn-lg" href="/packages">View Packages</Link>
            <UpworkButton href={settings.upwork} label="View Upwork agency profile" />
          </div>
          <ul className="hero-checks">
            <li>202+ jobs · 100% Job Success</li>
            <li>500+ support tickets in 3 months</li>
            <li>New article every 15 days</li>
          </ul>
        </div>
        <div className="pkg-hero-visual">
          <figure className="pkg-hero-team">
            <Image src={settings.teamImage} alt="MATIG Technologix team members together at the company office"
              width={1280} height={625} priority sizes="(max-width:640px) 100vw, (max-width:1024px) 90vw, 620px" />
            <figcaption>Written by the team that does the work — project managed by Muhammad Mehboob.</figcaption>
          </figure>
          <div className="pkg-hero-chip pkg-hero-chip-a">
            <PremiumIcon name="success" tone="green" />
            <span><strong>100%</strong><small>Job Success on Upwork</small></span>
          </div>
          <div className="pkg-hero-chip pkg-hero-chip-b">
            <PremiumIcon name="pilot" tone="navy" />
            <span><strong>Every 15 days</strong><small>Fresh support, growth &amp; automation insight</small></span>
          </div>
        </div>
      </div>
    </section>

    <Proof items={settings.proof} />

    <section className="section blog-section">
      <div className="wrap">
        <div className="section-head pkg-head">
          <p className="eyebrow">Latest articles</p>
          <h2>Support, growth and automation — explained clearly.</h2>
          <p className="section-sub">Filter by Support, Grow or Build. Every article links to the service, package and proof behind it.</p>
        </div>
        <BlogExplorer posts={posts} />
      </div>
    </section>

    <section className="section alt">
      <div className="wrap blog-newsletter">
        <div>
          <p className="eyebrow">MATIG insights, every 15 days</p>
          <h2>Get the next article in your inbox.</h2>
          <p>One practical email when a new article publishes — Zendesk workflows, returns and refunds, tracking, lead generation and automation. No spam, unsubscribe anytime.</p>
        </div>
        <div className="blog-newsletter-card">
          <NewsletterForm />
          <p>Prefer a conversation? <Link className="inline-link" href="/contact?type=cx_audit">Get a free CX audit</Link> and we will review your tickets, returns flow and lead funnel.</p>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="wrap">
        <div className="section-head pkg-head">
          <p className="eyebrow">Explore MATIG</p>
          <h2>From insight to a team that does it for you.</h2>
        </div>
        <div className="blog-explore-grid">
          <article className="blog-explore-card">
            <h3>Services</h3>
            <ul>{services.slice(0, 6).map((s: any) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.title}</Link></li>)}</ul>
            <Link className="btn primary blog-read-btn" href="/services"><span>All services</span><span className="blog-btn-arrow" aria-hidden="true">→</span></Link>
          </article>
          <article className="blog-explore-card">
            <h3>Packages &amp; proof</h3>
            <ul>
              <li><Link href="/packages">CX Starter · Support + Growth · Dedicated Team</Link></li>
              <li><Link href="/use-cases">Use cases with real results</Link></li>
              <li><Link href="/testimonials">Verified client testimonials</Link></li>
              <li><Link href="/team">Meet the MATIG team</Link></li>
            </ul>
            <Link className="btn primary blog-read-btn" href="/packages"><span>View packages</span><span className="blog-btn-arrow" aria-hidden="true">→</span></Link>
          </article>
          <article className="blog-explore-card">
            <h3>Latest use cases</h3>
            <ul>{useCases.slice(0, 4).map((u: any) => <li key={u.slug}><Link href="/use-cases">{u.title}{u.result ? ` — ${u.result}` : ""}</Link></li>)}</ul>
            <Link className="btn primary blog-read-btn" href="/use-cases"><span>See use cases</span><span className="blog-btn-arrow" aria-hidden="true">→</span></Link>
          </article>
        </div>
      </div>
    </section>

    <section className="section alt">
      <div className="wrap">
        <div className="section-head pkg-head">
          <p className="eyebrow">Verified client proof</p>
          <h2>Clients who trusted the work behind these articles.</h2>
        </div>
        <TestimonialGrid items={testimonials.slice(0, 3)} variant="home" upworkUrl={settings.upwork} />
        <p className="section-sub center-note"><Link className="inline-link" href="/testimonials">Read all verified testimonials</Link></p>
      </div>
    </section>

    <section className="section">
      <div className="wrap">
        <div className="section-head pkg-head">
          <p className="eyebrow">Business emails</p>
          <h2>Prefer email? Talk to the right person.</h2>
          <p className="section-sub">Copy the address or tap Email — the subject is already filled in.</p>
        </div>
        <BusinessEmailCards />
      </div>
    </section>

    <CTA />
  </>;
}
