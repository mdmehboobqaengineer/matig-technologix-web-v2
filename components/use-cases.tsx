"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { PremiumIcon, type PremiumIconName } from "@/components/premium-icons";

export type UseCaseItem = {
  slug: string;
  title: string;
  category?: string;
  meta?: string;
  clientType?: string;
  country?: string;
  service?: string;
  result?: string;
  text?: string;
  challenge?: string;
  solution?: string;
  results?: string[];
  image?: string;
};

const categoryMeta: Record<string, { label: string; icon: PremiumIconName; tone: "navy" | "green" | "amber" | "teal" | "violet" }> = {
  support: { label: "Support", icon: "tickets", tone: "green" },
  grow: { label: "Grow", icon: "revenue", tone: "teal" },
  build: { label: "Build", icon: "pilot", tone: "violet" },
};

export function UseCaseCard({ item, featured = false, compact = false }: { item: UseCaseItem; featured?: boolean; compact?: boolean }) {
  const category = categoryMeta[(item.category || "support").toLowerCase()] || categoryMeta.support;
  const meta = [item.clientType, item.country].filter(Boolean).join(" · ") || item.meta || "International client";
  const results = (item.results || []).filter(Boolean).slice(0, compact ? 2 : 4);
  return (
    <article className={`card usecase-card-v2${featured ? " is-featured" : ""}${compact ? " is-compact" : ""}`}>
      <div className="usecase-media">
        {item.image ? (
          <Image
            src={item.image}
            alt={`${item.title} — MATIG Technologix use case graphic`}
            width={1200}
            height={760}
            className="usecase-img"
            loading={featured ? "eager" : "lazy"}
            sizes={featured ? "(max-width: 900px) 100vw, 620px" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 430px"}
            unoptimized={item.image.endsWith(".svg")}
          />
        ) : (
          <div className="usecase-media-fallback" aria-hidden="true"><PremiumIcon name={category.icon} tone={category.tone} /></div>
        )}
        <span className="usecase-category"><PremiumIcon name={category.icon} tone={category.tone} className="usecase-category-icon" />{category.label}</span>
        {featured && <span className="usecase-featured-badge">Featured use case</span>}
      </div>
      <div className="usecase-body">
        <p className="usecase-meta">{meta}{item.service ? ` · ${item.service}` : ""}</p>
        <h3>{item.title}</h3>
        {item.result && <p className="usecase-result">{item.result}</p>}
        {item.text && <p className="usecase-summary">{item.text}</p>}
        {!compact && (item.challenge || item.solution) && (
          <div className="usecase-story">
            {item.challenge && <div><strong>Challenge</strong><p>{item.challenge}</p></div>}
            {item.solution && <div><strong>What MATIG did</strong><p>{item.solution}</p></div>}
          </div>
        )}
        {results.length > 0 && (
          <ul className="check-list usecase-results">
            {results.map((result) => <li key={result}>{result}</li>)}
          </ul>
        )}
        <div className="usecase-actions">
          <Link className="btn primary" href={`/contact?type=cx_audit&service=${encodeURIComponent(item.service || item.title)}`}>Get a Free CX Audit</Link>
          <Link className="card-link" href="/packages">View packages <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </article>
  );
}

export function UseCaseExplorer({ items }: { items: UseCaseItem[] }) {
  const [filter, setFilter] = useState("all");
  const filters = useMemo(() => {
    const present = new Set(items.map((item) => (item.category || "support").toLowerCase()));
    return [
      { key: "all", label: "All use cases" },
      ...Object.entries(categoryMeta)
        .filter(([key]) => present.has(key))
        .map(([key, value]) => ({ key, label: value.label })),
    ];
  }, [items]);
  const visible = filter === "all" ? items : items.filter((item) => (item.category || "support").toLowerCase() === filter);
  const [featured, ...rest] = visible;

  return (
    <>
      <div className="usecase-filters" role="tablist" aria-label="Filter use cases by category">
        {filters.map((item) => (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={filter === item.key}
            className={`usecase-filter${filter === item.key ? " is-active" : ""}`}
            onClick={() => setFilter(item.key)}
          >
            {item.label}
            <span>{item.key === "all" ? items.length : items.filter((entry) => (entry.category || "support").toLowerCase() === item.key).length}</span>
          </button>
        ))}
      </div>
      {featured ? (
        <div className="usecase-layout">
          <UseCaseCard item={featured} featured />
          <div className="usecase-grid">
            {rest.map((item) => <UseCaseCard key={item.slug} item={item} />)}
            {rest.length === 0 && (
              <article className="card usecase-empty">
                <PremiumIcon name="verified" tone="green" />
                <h3>More client stories are being added.</h3>
                <p>New published use cases from the MATIG admin panel will appear here automatically.</p>
                <Link className="btn primary" href="/contact?type=cx_audit">Start with a free audit</Link>
              </article>
            )}
          </div>
        </div>
      ) : (
        <article className="card usecase-empty">
          <h3>No published use cases yet.</h3>
          <p>Add and publish the first use case from Admin → Use Cases.</p>
        </article>
      )}
    </>
  );
}

export function UseCaseGrid({ items }: { items: UseCaseItem[] }) {
  return (
    <div className="usecase-home-grid">
      {items.slice(0, 3).map((item, index) => (
        <UseCaseCard key={item.slug} item={item} featured={index === 0} compact />
      ))}
    </div>
  );
}
