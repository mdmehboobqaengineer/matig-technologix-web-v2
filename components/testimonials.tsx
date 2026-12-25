import Image from "next/image";
import Link from "next/link";
import { cloudinaryAssets } from "@/lib/assets";

export type Testimonial = {
  quote: string;
  name: string;
  role?: string;
  service?: string;
  company?: string;
  country?: string;
  image?: string;
  rating?: number;
};

const categoryPoints: Record<string, string[]> = {
  "Customer Support": ["Shopify customer understanding", "Returns & refunds handled", "Clear customer communication"],
  "Lead Generation": ["Reliable communication", "Fast turnaround", "Delivered exactly as briefed"],
  "Ongoing Partnership": ["Professional team", "Clear reporting", "Consistent quality"],
};

function categoryOf(t: Testimonial) {
  const value = `${t.service || ""} ${t.role || ""}`.toLowerCase();
  if (value.includes("lead")) return "Lead Generation";
  if (value.includes("ongoing") || value.includes("partner")) return "Ongoing Partnership";
  if (value.includes("support") || value.includes("zendesk") || value.includes("shopify")) return "Customer Support";
  return t.service || t.role || "Client Feedback";
}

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

function QuoteIcon() {
  return (
    <span className="testimonial-quote-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M10.2 6.2C7 7.5 5 10 5 13.4V18h6.4v-6.4H8.1c.3-1.4 1.2-2.5 2.8-3.2L10.2 6.2zm8.8 0c-3.2 1.3-5.2 3.8-5.2 7.2V18h6.4v-6.4h-3.3c.3-1.4 1.2-2.5 2.8-3.2L19 6.2z" /></svg>
    </span>
  );
}

export function TestimonialGrid({ items, variant = "page", upworkUrl }: { items: Testimonial[]; variant?: "page" | "home"; upworkUrl?: string }) {
  if (!items.length) return null;
  return (
    <div className={`testimonials-grid is-${variant}${items.length === 3 ? " has-three" : ""}`}>
      {items.map((t, index) => {
        const category = categoryOf(t);
        const points = categoryPoints[category] || ["Clear communication", "Professional delivery", "Consistent quality"];
        const featured = variant === "page" && index === 0;
        const meta = [t.role && t.role !== category ? t.role : "", t.company, t.country].filter(Boolean).join(" · ");
        return (
          <blockquote className={`testimonial-card${featured ? " is-featured" : ""}`} key={`${t.name}-${t.quote}`}>
            <span className="testimonial-glow" aria-hidden="true" />
            <div className="testimonial-top">
              <span className="testimonial-tag">{category}</span>
              <Stars rating={t.rating} />
            </div>
            <QuoteIcon />
            <p className="testimonial-quote">“{t.quote}”</p>
            <ul className="testimonial-points">
              {points.map((point) => <li key={point}>{point}</li>)}
            </ul>
            <footer className="testimonial-person">
              <span className="testimonial-avatar-wrap">
                <Image
                  src={t.image || cloudinaryAssets.testimonialClientPlaceholder}
                  alt={t.image ? `${t.name}, ${category} client testimonial` : `${t.name} client image placeholder`}
                  width={112}
                  height={112}
                  className={`testimonial-avatar is-photo${t.image ? "" : " is-placeholder"}`}
                  loading="lazy"
                  sizes="56px"
                />
                {!t.image && <span className="testimonial-avatar-initials" aria-hidden="true">{initials(t.name)}</span>}
              </span>
              <span className="testimonial-identity">
                <strong>{t.name}</strong>
                <span>{meta || category}</span>
              </span>
              <span className="testimonial-verified" title="Client feedback shared with MATIG Technologix">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.4 2.1 3.1-.5 1.1 3 3 1.1-.5 3.1L23.2 13l-2.1 2.4.5 3.1-3 1.1-1.1 3-3.1-.5L12 24.2l-2.4-2.1-3.1.5-1.1-3-3-1.1.5-3.1L.8 13l2.1-2.4-.5-3.1 3-1.1 1.1-3 3.1.5L12 2zm-1.2 14.6l6-6-1.4-1.4-4.6 4.6-2.2-2.2-1.4 1.4 3.6 3.6z" transform="scale(.92) translate(1 -1)" /></svg>
                Client feedback
              </span>
            </footer>
            {featured && (
              <span className="testimonial-featured-mark" aria-hidden="true">
                <Image src={cloudinaryAssets.mark} alt="" width={72} height={72} loading="lazy" />
              </span>
            )}
          </blockquote>
        );
      })}
      {variant === "home" && upworkUrl && (
        <div className="testimonials-home-action">
          <Link className="btn" href="/testimonials">Read client proof</Link>
          <a className="inline-link" href={upworkUrl} target="_blank" rel="noopener noreferrer">View Upwork agency profile →</a>
        </div>
      )}
    </div>
  );
}

const proofIcons = [
  <path key="jobs" d="M4 7.5A2.5 2.5 0 016.5 5h11A2.5 2.5 0 0120 7.5v9a2.5 2.5 0 01-2.5 2.5h-11A2.5 2.5 0 014 16.5v-9zm5-2V4a3 3 0 013-3 3 3 0 013 3v1.5h-2V4a1 1 0 10-2 0v1.5H9zm-5 6h16v2H4v-2zm7 3h2v2h-2v-2z" />,
  <path key="hours" d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm1 5h-2v6l5.2 3.1 1-1.7-4.2-2.5V7z" />,
  <path key="earned" d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm1 4.8c2 .3 3.4 1.5 3.7 3.2h-2.1c-.2-.8-.8-1.3-1.6-1.5v2.2c2.4.5 3.8 1.6 3.8 3.4 0 2-1.5 3.3-3.8 3.6V19h-2v-1.3c-2.2-.3-3.7-1.6-3.9-3.5h2.1c.2.9.9 1.5 1.8 1.7v-2.4c-2.3-.5-3.6-1.6-3.6-3.3 0-1.9 1.4-3.2 3.6-3.5V5h2v1.8zm-1 6.5v2.5c1-.2 1.7-.7 1.7-1.4s-.6-1-1.7-1.1zm-1.8-3.2c0 .6.6 1 1.8 1.2V8.7c-1.1.2-1.8.7-1.8 1.4z" />,
  <path key="success" d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2l-6.1 3.4 1.4-6.8L2.2 9.1l6.9-.8L12 2z" />,
  <path key="tickets" d="M4 5h16a2 2 0 012 2v3a3 3 0 000 6v3a2 2 0 01-2 2H4a2 2 0 01-2-2v-3a3 3 0 000-6V7a2 2 0 012-2zm9 3v2h2V8h-2zm0 4v2h2v-2h-2zm0 4v2h2v-2h-2zM6 9v6h5V9H6z" />,
];

export function ProofStats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <section className="wrap proof proof-premium" aria-label="MATIG Technologix proof points">
      {items.map((item, index) => (
        <div className="proof-card" key={item.label}>
          <span className="proof-icon" aria-hidden="true"><svg viewBox="0 0 24 24">{proofIcons[index % proofIcons.length]}</svg></span>
          <span className="proof-copy"><strong>{item.value}</strong><span>{item.label}</span></span>
        </div>
      ))}
    </section>
  );
}
