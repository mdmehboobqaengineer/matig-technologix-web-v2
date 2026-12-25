import Image from "next/image";
import Link from "next/link";
import { cloudinaryAssets } from "@/lib/assets";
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

const categoryPoints: Record<string, string[]> = {
  "Lead Generation": ["Punctual, accurate and honest", "Long-term working relationship", "True expert on Lead Generation"],
  "Web Scraping": ["Dependable and extremely fast", "Trustworthy and fairly priced", "Repeat work over several months"],
  "Facebook Ads Lead Generation": ["Professionalism and patience", "Clear resolution", "Would work with the team again"],
  "Lead list of Healthcare Providers": ["Thousands of leads generated", "Receptive to new instructions", "Quick to solve problems"],
  "Customer Support": ["Shopify customer understanding", "Returns & refunds handled", "Clear customer communication"],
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
  return <PremiumIcon name="quote" tone="green" className="testimonial-quote-icon" />;
}

export function TestimonialGrid({ items, variant = "page", upworkUrl }: { items: Testimonial[]; variant?: "page" | "home"; upworkUrl?: string }) {
  if (!items.length) return null;
  return (
    <div className={`testimonials-grid is-${variant}${items.length === 3 ? " has-three" : items.length === 4 ? " has-four" : ""}`}>
      {items.map((t, index) => {
        const category = categoryOf(t);
        const points = categoryPoints[t.service || ""] || categoryPoints[category] || ["Clear communication", "Professional delivery", "Consistent quality"];
        const featured = variant === "page" && index === 0;
        const meta = [t.role, t.company, t.country].filter(Boolean).join(" · ");
        const serviceMeta = [t.service, t.date].filter(Boolean).join(" · ");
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
                  width={144}
                  height={144}
                  className={`testimonial-avatar is-photo${t.image ? "" : " is-placeholder"}`}
                  loading="lazy"
                  unoptimized={!t.image}
                  sizes="72px"
                />
                {!t.image && <span className="testimonial-avatar-initials" aria-hidden="true">{initials(t.name)}</span>}
              </span>
              <span className="testimonial-identity">
                <strong>{t.name}</strong>
                <span>{meta || category}</span>{serviceMeta && <span className="testimonial-service-meta">{serviceMeta}</span>}
              </span>
              <span className="testimonial-verified" title={t.verified ? "Verified client testimonial" : "Client feedback shared with MATIG Technologix"}>
                <PremiumIcon name="verified" tone="green" className="testimonial-verified-icon" />
                {t.verified ? "Verified" : "Client feedback"}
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
          <Link className="btn btn-proof" href="/testimonials"><span>Read client proof</span><span className="btn-proof-arrow" aria-hidden="true">→</span></Link>
          <UpworkButton href={upworkUrl} />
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
