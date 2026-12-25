import Image from "next/image";
import Link from "next/link";
import { getSettings, getTestimonials, getUseCases } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { CTA, Proof } from "@/components/ui";
import { UseCaseExplorer } from "@/components/use-cases";
import { TestimonialGrid } from "@/components/testimonials";
import { BusinessEmailCards } from "@/components/business-emails";
import { PremiumIcon, type PremiumIconName } from "@/components/premium-icons";
import { cloudinaryAssets } from "@/lib/assets";

export const metadata = pageMeta(
  "Use Cases & Client Outcomes",
  "MATIG Technologix use cases across Zendesk customer support, returns and refunds, 17TRACK tracking, B2B lead generation and automation. 202+ jobs, 100% Job Success.",
  "/use-cases"
);
export const revalidate = 60;

const platforms: { label: string; icon: PremiumIconName; tone: "navy" | "green" | "amber" | "teal" | "violet" }[] = [
  { label: "Zendesk", icon: "zendesk", tone: "teal" },
  { label: "Shopify", icon: "shopify", tone: "green" },
  { label: "17TRACK", icon: "tracking", tone: "amber" },
  { label: "Upwork", icon: "upwork", tone: "green" },
  { label: "LinkedIn", icon: "linkedin", tone: "navy" },
];
const process = [
  { icon: "communication" as PremiumIconName, tone: "navy" as const, title: "Audit the bottleneck", text: "We review ticket drivers, returns, tracking, lead quality or manual workflows and show the fastest wins first." },
  { icon: "pilot" as PremiumIconName, tone: "amber" as const, title: "Run a small paid pilot", text: "Judge real tickets, a sample prospect list or one automation before committing to a monthly team." },
  { icon: "revenue" as PremiumIconName, tone: "green" as const, title: "Scale with reporting", text: "Move into a recurring retainer with clear scope, weekly reporting and one accountable project manager." },
];

export default async function Page() {
  const [useCases, testimonials, settings] = await Promise.all([getUseCases(), getTestimonials(), getSettings()]);
  const bookHref = settings.bookingUrl || "/contact?type=book_call";
  return (
    <>
      <section className="hero usecases-hero">
        <div className="wrap usecases-hero-grid">
          <div>
            <p className="hero-badge"><span className="pulse-dot" aria-hidden="true" />Use cases · Support · Grow · Build</p>
            <h1>Real operations. <span>Clear outcomes clients can plan around.</span></h1>
            <p className="lead">See how MATIG Technologix supports Shopify customers on Zendesk, handles returns and refunds, reduces tracking questions, builds verified B2B pipelines and automates manual operations.</p>
            <div className="actions">
              <Link className="btn primary btn-lg" href="/contact?type=cx_audit">Get a Free CX Audit</Link>
              <Link className="btn btn-lg usecases-hero-ghost" href={bookHref}>Book a Call</Link>
            </div>
            <ul className="hero-checks">
              <li>202+ jobs · 100% Job Success</li>
              <li>500+ support tickets in 3 months</li>
              <li>Small paid pilot before retainer</li>
            </ul>
          </div>
          <div className="usecases-hero-visual">
            <figure className="usecases-hero-card">
              <Image src={cloudinaryAssets.useCaseSupportDashboard} alt="MATIG Technologix Zendesk support dashboard graphic showing tickets, returns, refunds and tracking" width={1200} height={760} priority unoptimized sizes="(max-width: 900px) 100vw, 640px" />
              <figcaption>
                <span className="testimonials-logo-chip"><Image src={settings.logo} alt="MATIG Technologix logo" width={150} height={106} /></span>
                <span><strong>Admin-managed client stories</strong><small>Published use cases update from Supabase without code changes.</small></span>
              </figcaption>
            </figure>
            <div className="testimonials-float is-success"><strong>100%</strong><span>Job Success</span></div>
            <div className="testimonials-float is-tickets"><strong>500+</strong><span>Tickets in 3 months</span></div>
          </div>
        </div>
      </section>

      <Proof items={settings.proof} />

      <section className="platform-strip testimonials-platforms" aria-label="Platforms used in MATIG use cases">
        <div className="wrap platform-row">
          <span className="platform-label">Inside your stack</span>
          {platforms.map((platform) => (
            <span className="platform-badge" key={platform.label}>
              <PremiumIcon name={platform.icon} tone={platform.tone} className="platform-badge-icon" />
              {platform.label}
            </span>
          ))}
          <a className="platform-proof-link" href={settings.upwork} target="_blank" rel="noopener noreferrer">Verify on Upwork →</a>
        </div>
      </section>

      <section className="section usecases-section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Client use cases</p>
            <h2>Challenge, solution and outcome — without inflated claims.</h2>
            <p className="section-sub">Filter by Support, Grow or Build. Each story is managed from the MATIG admin panel and published from Supabase; verified proof is shown where available, with qualitative outcomes elsewhere.</p>
          </div>
          <UseCaseExplorer items={useCases} />
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">How engagements start</p>
            <h2>From first audit to monthly team.</h2>
          </div>
          <div className="grid why-stay-grid usecase-process-grid">
            {process.map((step) => (
              <article className="card why-stay-card" key={step.title}>
                <PremiumIcon name={step.icon} tone={step.tone} className="why-stay-icon" />
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
          <div className="actions center-actions">
            <Link className="btn primary btn-lg" href="/contact?type=cx_audit">Claim my free audit</Link>
            <Link className="btn btn-lg" href="/packages">View packages</Link>
          </div>
        </div>
      </section>

      <section className="section alt testimonials-section">
        <div className="wrap">
          <div className="section-head testimonials-head">
            <p className="eyebrow">Client feedback</p>
            <h2>Proof behind the use cases.</h2>
            <p className="section-sub">Clear communication, reliable delivery and reporting clients can trust.</p>
          </div>
          <TestimonialGrid items={testimonials.slice(0, 3)} variant="home" upworkUrl={settings.upwork} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Business emails</p>
            <h2>Prefer email? Talk to the right person.</h2>
            <p className="section-sub">General inquiries, leadership, partnerships or project delivery — we reply within one business day.</p>
          </div>
          <BusinessEmailCards compact />
        </div>
      </section>

      <CTA />
    </>
  );
}
