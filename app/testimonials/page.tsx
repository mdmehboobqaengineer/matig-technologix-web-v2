import Image from "next/image";
import Link from "next/link";
import { getTestimonials, getSettings } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { CTA, Proof } from "@/components/ui";
import { Stars, TestimonialGrid } from "@/components/testimonials";
import { BusinessEmailCards } from "@/components/business-emails";
import { PremiumIcon, type PremiumIconName } from "@/components/premium-icons";

export const metadata = pageMeta(
  "Testimonials & Client Proof",
  "Client testimonials and Upwork proof for MATIG Technologix: 202+ jobs, 7,172 hours, $60K+ earned and 100% Job Success.",
  "/testimonials"
);
export const revalidate = 60;

const platforms: { label: string; icon: PremiumIconName; tone: "navy" | "green" | "amber" | "teal" | "violet" }[] = [
  { label: "Zendesk", icon: "zendesk", tone: "teal" },
  { label: "Shopify", icon: "shopify", tone: "green" },
  { label: "17TRACK", icon: "tracking", tone: "amber" },
  { label: "Upwork", icon: "upwork", tone: "green" },
  { label: "LinkedIn", icon: "linkedin", tone: "navy" },
];
const stayReasons: { title: string; text: string; icon: PremiumIconName; tone: "navy" | "green" | "amber" | "violet"; points: string[] }[] = [
  {
    title: "Communication you can plan around",
    text: "Clear updates, honest timelines and one accountable project manager — no chasing freelancers for status.",
    icon: "communication",
    tone: "navy",
    points: ["Weekly reporting", "Clear scope before work starts"],
  },
  {
    title: "Support connected to revenue",
    text: "Tickets, returns, refunds and tracking are handled as one customer journey, not isolated tasks.",
    icon: "revenue",
    tone: "green",
    points: ["Zendesk + Shopify context", "Returns, refunds & 17TRACK"],
  },
  {
    title: "Start small, then scale",
    text: "Begin with a free audit or small paid pilot, judge real work, then move into a monthly dedicated team.",
    icon: "pilot",
    tone: "amber",
    points: ["Small paid pilot first", "Monthly retainer when ready"],
  },
  {
    title: "One team for support, growth & build",
    text: "Customer operations, lead generation and automation stay aligned instead of living in separate silos.",
    icon: "team",
    tone: "violet",
    points: ["Support · Grow · Build", "Automation removes repeat work"],
  },
];

export default async function Page() {
  const [testimonials, settings] = await Promise.all([getTestimonials(), getSettings()]);
  const bookHref = settings.bookingUrl || "/contact?type=book_call";

  return (
    <>
      <section className="hero testimonials-hero">
        <div className="wrap testimonials-hero-grid">
          <div className="testimonials-hero-copy">
            <p className="hero-badge"><span className="pulse-dot" aria-hidden="true" />Client proof · Support · Grow · Build</p>
            <h1>Clients stay because the work is <span>clear, reliable and consistent.</span></h1>
            <p className="lead">
              MATIG Technologix has delivered <strong>202+ jobs</strong> with <strong>100% Job Success</strong> on Upwork —
              supporting Shopify customers, generating B2B leads and automating operations for international teams.
            </p>
            <div className="testimonials-rating-line">
              <Stars rating={5} />
              <strong>100% Job Success</strong>
              <span>202+ completed jobs · $60K+ earned on Upwork</span>
            </div>
            <div className="actions">
              <a className="btn primary btn-lg" href={settings.upwork} target="_blank" rel="noopener noreferrer">View Upwork agency profile →</a>
              <Link className="btn btn-lg testimonials-hero-ghost" href="/contact?type=cx_audit">Get a Free CX Audit</Link>
            </div>
            <ul className="hero-checks testimonials-hero-checks">
              <li>500+ support tickets in 3 months</li>
              <li>Small paid pilot before retainer</li>
              <li>Reply within one business day</li>
            </ul>
          </div>

          <div className="testimonials-hero-visual" aria-label="MATIG Technologix team and client proof">
            <figure className="testimonials-team-photo">
              <Image
                src={settings.teamImage}
                alt="MATIG Technologix team members together at the company office"
                width={1280}
                height={625}
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1100px) 90vw, 620px"
              />
              <figcaption>
                <span className="testimonials-logo-chip"><Image src={settings.logo} alt="MATIG Technologix logo" width={150} height={106} /></span>
                <span><strong>Real people. Clear reporting.</strong><small>Support, growth, development & automation specialists.</small></span>
              </figcaption>
            </figure>
            <div className="testimonials-float is-success"><strong>100%</strong><span>Job Success</span></div>
            <div className="testimonials-float is-jobs"><strong>202+</strong><span>Completed jobs</span></div>
            <div className="testimonials-float is-tickets"><Stars rating={5} /><span>500+ tickets in 3 months</span></div>
          </div>
        </div>
      </section>

      <Proof items={settings.proof} />

      <section className="platform-strip testimonials-platforms" aria-label="Platforms clients trust MATIG inside">
        <div className="wrap platform-row">
          <span className="platform-label">Trusted inside your stack</span>
          {platforms.map((platform) => <span className="platform-badge" key={platform.label}><PremiumIcon name={platform.icon} tone={platform.tone} className="platform-badge-icon" />{platform.label}</span>)}
          <a className="platform-proof-link" href={settings.upwork} target="_blank" rel="noopener noreferrer">Verify on Upwork →</a>
        </div>
      </section>

      <section className="section testimonials-section">
        <div className="wrap">
          <div className="section-head testimonials-head">
            <p className="eyebrow">Client testimonials</p>
            <h2>What clients say about working with MATIG.</h2>
            <p className="section-sub">
              Feedback across customer support, lead generation and ongoing partnerships — the same clear communication
              and reporting we bring to every monthly team.
            </p>
          </div>
          <TestimonialGrid items={testimonials} variant="page" upworkUrl={settings.upwork} />
          <div className="testimonials-proof-note">
            <PremiumIcon name="verified" tone="green" className="proof-note-icon" />
            <p><strong>Want to verify the proof?</strong> Review our public Upwork agency profile, then start with a free audit or small paid pilot before any long-term commitment.</p>
            <a className="btn" href={settings.upwork} target="_blank" rel="noopener noreferrer">Verify on Upwork</a>
          </div>
        </div>
      </section>

      <section className="section alt why-stay-section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Why clients stay</p>
            <h2>Built for ongoing partnerships, not one-off tasks.</h2>
            <p className="section-sub">The pattern behind the feedback: clear ownership, connected operations and reporting clients can trust.</p>
          </div>
          <div className="grid grid-4 why-stay-grid">
            {stayReasons.map((reason) => (
              <article className="card why-stay-card" key={reason.title}>
                <PremiumIcon name={reason.icon} tone={reason.tone} className="why-stay-icon" />
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
                <ul className="check-list">{reason.points.map((point) => <li key={point}>{point}</li>)}</ul>
              </article>
            ))}
          </div>
          <div className="actions center-actions">
            <Link className="btn primary btn-lg" href="/contact?type=cx_audit">Get a Free CX Audit</Link>
            <Link className="btn btn-lg" href={bookHref}>Book a Call</Link>
            <Link className="btn btn-lg" href="/packages">View Packages</Link>
          </div>
        </div>
      </section>

      <section className="section testimonials-email-section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Business emails</p>
            <h2>Prefer email? Talk to the right person.</h2>
            <p className="section-sub">General inquiries, leadership, partnerships or project delivery — pick an inbox and we reply within one business day.</p>
          </div>
          <BusinessEmailCards compact />
        </div>
      </section>

      <CTA />
    </>
  );
}
