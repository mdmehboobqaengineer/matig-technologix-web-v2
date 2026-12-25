import Image from "next/image";
import Link from "next/link";
import { PremiumIcon, type PremiumIconName } from "@/components/premium-icons";
import { UpworkButton } from "@/components/social-bar";

export type Testimonial = {
  quote: string;
  name: string;
  role?: string;
  service?: string;
  company?: string;
  country?: string;
  image?: string;
  rating?: number;
  date?: string;
  verified?: boolean;
};

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("") || "M";
}

export function Stars({ rating = 5 }: { rating?: number }) {
  const count = Math.max(1, Math.min(5, Math.round(rating || 5)));
  return (
    <span className="stars" role="img" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={i < count ? "is-filled" : ""} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.6l2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.45l-5.8 3.05 1.1-6.47L2.6 9.45l6.5-.95L12 2.6z" />
        </svg>
      ))}
    </span>
  );
}

const avatarTones = ["is-navy", "is-green", "is-teal", "is-violet"];

export function TestimonialGrid({ items, variant = "page", upworkUrl }: { items: Testimonial[]; variant?: "page" | "home"; upworkUrl?: string }) {
  if (!items.length) return null;
  return (
    <div className={`testimonials-grid review-grid is-${variant}${items.length === 3 ? " has-three" : items.length === 4 ? " has-four" : ""}`}>
      {items.map((t, index) => {
        const hasRealImage = Boolean(t.image && !t.image.includes("testimonial-client-placeholder"));
        const featured = index === 0;
        return (
          <blockquote className={`testimonial-card review-card${featured ? " is-featured-review" : ""}`} key={`${t.name}-${t.quote}`}>
            <header className="review-head">
              {hasRealImage ? (
                <Image src={t.image!} alt={`${t.name}, verified MATIG client`} width={112} height={112} className="review-avatar is-photo" loading="lazy" sizes="56px" />
              ) : (
                <span className={`review-avatar ${avatarTones[index % avatarTones.length]}`} aria-hidden="true">{initials(t.name)}</span>
              )}
              <span className="review-identity">
                <strong>{t.name}</strong>
                <span>{t.role}</span>
              </span>
              {t.verified && (
                <span className="review-seal" title="Verified Upwork review">
                  <PremiumIcon name="verified" tone="green" className="review-seal-icon" />
                  Verified
                </span>
              )}
            </header>
            <div className="review-meta">
              <Stars rating={t.rating} />
              {t.service && <span className="review-chip">{t.service}</span>}
              {t.date && <span className="review-chip is-date">{t.date}</span>}
            </div>
            <p className="review-quote">“{t.quote}”</p>
            {featured && t.name === "Kelsey D." && (
              <p className="review-metric"><strong>Thousands of leads</strong><span>generated for the client’s company</span></p>
            )}
            <footer className="review-source">
              <span className="review-upwork-mark" aria-hidden="true">Up</span>
              <span>{t.verified ? "Verified Upwork review" : "Client review"}</span>
            </footer>
          </blockquote>
        );
      })}
      {variant === "home" && (
        <div className="testimonials-home-action">
          <Link className="btn btn-proof" href="/testimonials"><span>Read all testimonials</span><span className="btn-proof-arrow" aria-hidden="true">→</span></Link>
          {upworkUrl && <UpworkButton href={upworkUrl} label="View Upwork agency profile" />}
          <Link className="btn primary testimonials-action-btn" href="/contact?type=cx_audit"><span>Get a Free CX Audit</span><span className="blog-btn-arrow" aria-hidden="true">→</span></Link>
          <Link className="btn testimonials-action-btn is-outline" href="/packages">View packages</Link>
          <Link className="btn testimonials-action-btn is-outline" href="/contact">Contact MATIG</Link>
        </div>
      )}
    </div>
  );
}

const proofIconSet: { name: PremiumIconName; tone: "navy" | "green" | "amber" | "teal" | "violet" }[] = [
  { name: "jobs", tone: "navy" },
  { name: "hours", tone: "teal" },
  { name: "earnings", tone: "amber" },
  { name: "success", tone: "green" },
  { name: "tickets", tone: "violet" },
];

export function ProofStats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <section className="wrap proof proof-premium" aria-label="MATIG Technologix proof points">
      {items.map((item, index) => (
        <div className="proof-card" key={item.label}>
          <PremiumIcon {...proofIconSet[index % proofIconSet.length]} className="proof-icon" />
          <span className="proof-copy"><strong>{item.value}</strong><span>{item.label}</span></span>
        </div>
      ))}
    </section>
  );
}
