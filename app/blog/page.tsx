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

    <section className="section blog-newsletter-section">
      <div className="wrap">
        <div className="blog-newsletter-panel">
          <div className="blog-newsletter-copy">
            <div className="blog-newsletter-logo"><Image src={settings.logo} alt="MATIG Technologix logo" width={170} height={121} /></div>
            <p className="eyebrow is-light">MATIG insights · Every 15 days</p>
            <h2>Get the next article in your inbox.</h2>
            <p>One practical email when a new article publishes — Zendesk workflows, returns and refunds, 17TRACK tracking, lead generation and automation. No spam, unsubscribe anytime.</p>
            <ul className="blog-newsletter-points">
              <li>Support playbooks</li><li>Growth tactics</li><li>Automation ideas</li>
            </ul>
          </div>
          <div className="blog-newsletter-card">
            <h3>Join the MATIG insight list</h3>
            <p>Free every 15 days. Written by Muhammad Mehboob, Project Manager.</p>
            <NewsletterForm />
            <div className="blog-newsletter-actions">
              <Link className="btn primary blog-read-btn" href="/contact?type=cx_audit"><span>Get a Free CX Audit</span><span className="blog-btn-arrow" aria-hidden="true">→</span></Link>
              <Link className="btn blog-service-btn" href="/packages">View packages</Link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="wrap">
        <div className="section-head pkg-head">
          <p className="eyebrow">Explore MATIG</p>
          <h2>From insight to a team that does it for you.</h2>
        </div>
        <div className="blog-explore-grid blog-explore-grid-4">
          <article className="blog-explore-card">
            <PremiumIcon name="tickets" tone="navy" className="blog-explore-icon" />
            <h3>Services</h3>
            <p>Zendesk support, returns &amp; refunds, 17TRACK tracking, Shopify, lead generation and automation.</p>
            <ul>{services.slice(0, 3).map((sv: any) => <li key={sv.slug}><Link href={`/services/${sv.slug}`}>{sv.title}</Link></li>)}</ul>
            <div className="blog-explore-actions">
              <Link className="btn primary blog-read-btn" href="/services"><span>All services</span><span className="blog-btn-arrow" aria-hidden="true">→</span></Link>
              <Link className="btn blog-service-btn" href="/contact?type=cx_audit">Free CX Audit</Link>
            </div>
          </article>
          <article className="blog-explore-card is-featured-explore">
            <PremiumIcon name="revenue" tone="green" className="blog-explore-icon" />
            <h3>Packages</h3>
            <p>CX Starter, Support + Growth or a Dedicated Team — start with a small paid pilot, then scale monthly.</p>
            <ul>
              <li><Link href="/contact?type=package&package=cx-starter">CX Starter pricing</Link></li>
              <li><Link href="/contact?type=package&package=support-growth">Support + Growth pricing</Link></li>
              <li><Link href="/contact?type=package&package=dedicated-team">Dedicated Team pricing</Link></li>
            </ul>
            <div className="blog-explore-actions">
              <Link className="btn primary blog-read-btn" href="/packages"><span>View packages</span><span className="blog-btn-arrow" aria-hidden="true">→</span></Link>
              <Link className="btn blog-service-btn" href="/contact">Contact MATIG</Link>
            </div>
          </article>
          <article className="blog-explore-card">
            <PremiumIcon name="success" tone="teal" className="blog-explore-icon" />
            <h3>Use cases &amp; proof</h3>
            <p>Result-first stories: tickets handled, returns updated, verified prospect lists and automation wins.</p>
            <ul>{useCases.slice(0, 3).map((u: any) => <li key={u.slug}><Link href="/use-cases">{u.title}{u.result ? ` — ${u.result}` : ""}</Link></li>)}</ul>
            <div className="blog-explore-actions">
              <Link className="btn primary blog-read-btn" href="/use-cases"><span>See use cases</span><span className="blog-btn-arrow" aria-hidden="true">→</span></Link>
              <Link className="btn blog-service-btn" href="/testimonials">Testimonials</Link>
            </div>
          </article>
          <article className="blog-explore-card">
            <PremiumIcon name="team" tone="violet" className="blog-explore-icon" />
            <h3>Meet the team</h3>
            <p>Real specialists, one project manager. Muhammad Mehboob owns delivery, reporting and communication.</p>
            <ul>
              <li><Link href="/team">Komal Bilal · CEO &amp; Founder</Link></li>
              <li><Link href="/team">Muhammad Mehboob · Project Manager</Link></li>
              <li><Link href="/contact">hello@matigtechnologix.online</Link></li>
            </ul>
            <div className="blog-explore-actions">
              <Link className="btn primary blog-read-btn" href="/team"><span>Meet the team</span><span className="blog-btn-arrow" aria-hidden="true">→</span></Link>
              <Link className="btn blog-service-btn" href="/contact?type=book_call">Book a call</Link>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section className="section alt testimonials-section blog-testimonials-section">
      <div className="wrap">
        <div className="section-head pkg-head">
          <p className="eyebrow">Verified client proof</p>
          <h2>Clients who trusted the work behind these articles.</h2>
        </div>
        <TestimonialGrid items={testimonials.slice(0, 3)} variant="home" upworkUrl={settings.upwork} />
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
