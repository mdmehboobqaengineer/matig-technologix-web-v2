"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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

function metaFor(item: UseCaseItem) {
  const category = categoryMeta[(item.category || "support").toLowerCase()] || categoryMeta.support;
  const meta = [item.clientType, item.country].filter(Boolean).join(" · ") || item.meta || "International client";
  return { category, meta };
}

function auditHref(item: UseCaseItem) {
  return `/contact?type=cx_audit&service=${encodeURIComponent(item.service || item.title)}`;
}

function cleanResult(value?: string) {
  const result = (value || "").trim().replace(/\s+/g, " ");
  if (!result) return "Clear, measurable outcome";
  return result
    .replace(/^first response time reduced from hours to under\s+/i, "First response under ")
    .replace(/^return status updates sent within one business day$/i, "Return updates within 1 business day")
    .replace(/^manual ticket triage reduced through automation$/i, "Manual ticket triage reduced")
    .replace(/^predictable inbound lead flow from search and ads$/i, "Predictable inbound lead flow")
    .replace(/\.$/, "");
}

function resultBadge(result: string) {
  const metric = result.match(/\b(?:under\s+)?\d[\d,.]*\+?\s*(?:minutes?|mins?|hours?|days?|tickets?|jobs?|%|months?)?\b/i)?.[0];
  return metric && metric.length <= 24 ? metric.replace(/^under\s+/i, "Under ") : "Result";
}

function resultPoints(item: UseCaseItem, headline: string) {
  const seen = new Set([headline.toLowerCase()]);
  return (item.results || [])
    .map((point) => point.trim().replace(/\.$/, ""))
    .filter((point) => {
      const key = point.toLowerCase();
      if (!point || seen.has(key) || headline.toLowerCase().includes(key) || key.includes(headline.toLowerCase())) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 2);
}

function sortUseCases(items: UseCaseItem[]) {
  const titleCounts = new Map<string, number>();
  return items
    .map((item, index) => {
      const titleKey = item.title.trim().toLowerCase().replace(/[^a-z0-9]+/g, " ");
      const duplicateIndex = titleCounts.get(titleKey) || 0;
      titleCounts.set(titleKey, duplicateIndex + 1);
      const score =
        (item.result ? 30 : 0) +
        (/\d/.test(item.result || "") ? 18 : 0) +
        (item.challenge ? 10 : 0) +
        (item.solution ? 10 : 0) +
        Math.min(item.results?.length || 0, 3) * 5 +
        (item.image ? 6 : 0) -
        duplicateIndex * 35;
      return { item, index, score };
    })
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map(({ item }) => item);
}

function homepageUseCases(items: UseCaseItem[]) {
  const sorted = sortUseCases(items);
  const picked: UseCaseItem[] = [];
  const categories = new Set<string>();
  for (const item of sorted) {
    const category = (item.category || "support").toLowerCase();
    if (!categories.has(category)) {
      picked.push(item);
      categories.add(category);
    }
    if (picked.length === 3) return picked;
  }
  for (const item of sorted) {
    if (!picked.includes(item)) picked.push(item);
    if (picked.length === 3) break;
  }
  return picked;
}

export function UseCaseCard({
  item,
  featured = false,
  onExplore,
}: {
  item: UseCaseItem;
  featured?: boolean;
  compact?: boolean;
  onExplore?: (item: UseCaseItem, trigger: HTMLButtonElement) => void;
}) {
  const { category, meta } = metaFor(item);
  const headline = cleanResult(item.result || item.results?.[0]);
  const points = resultPoints(item, headline);
  const clientLine = [meta, item.service].filter(Boolean).join(" · ");
  return (
    <article className={`card usecase-card-v2 usecase-card-v3${featured ? " is-featured" : ""}`}>
      <div className="usecase-media usecase-media-v3">
        {item.image ? (
          <Image
            src={item.image}
            alt={`${item.title} — MATIG Technologix use case graphic`}
            width={1200}
            height={760}
            className="usecase-img"
            loading="lazy"
            sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 430px"
            unoptimized={item.image.endsWith(".svg")}
          />
        ) : (
          <div className="usecase-media-fallback" aria-hidden="true"><PremiumIcon name={category.icon} tone={category.tone} /></div>
        )}
        <span className="usecase-media-shade" aria-hidden="true" />
        <span className="usecase-category"><PremiumIcon name={category.icon} tone={category.tone} className="usecase-category-icon" />{category.label}</span>
        <span className="usecase-result-badge"><PremiumIcon name="verified" tone="green" className="usecase-result-badge-icon" />{resultBadge(headline)}</span>
        {featured && <span className="usecase-featured-badge">Featured</span>}
      </div>
      <div className="usecase-body usecase-body-v3">
        <p className="usecase-result-label"><span aria-hidden="true" />Result</p>
        <h3 className="usecase-result-headline">{headline}</h3>
        <p className="usecase-title">{item.title}</p>
        <p className="usecase-meta">{clientLine}</p>
        {item.text && <p className="usecase-summary">{item.text}</p>}
        {points.length > 0 && (
          <ul className="usecase-result-strip" aria-label="More results">
            {points.map((point) => (
              <li key={point}><span aria-hidden="true">✓</span>{point}</li>
            ))}
          </ul>
        )}
        <div className="usecase-actions">
          <button
            type="button"
            className="btn navy usecase-explore-btn"
            onClick={(event) => onExplore?.(item, event.currentTarget)}
            aria-haspopup="dialog"
            aria-label={`Explore ${item.title} use case`}
          >
            Explore <span aria-hidden="true">→</span>
          </button>
          <Link className="btn primary" href={auditHref(item)}>Free CX Audit</Link>
        </div>
      </div>
    </article>
  );
}

function UseCaseModal({ item, onClose }: { item: UseCaseItem; onClose: () => void }) {
  const { category, meta } = metaFor(item);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = `usecase-dialog-${item.slug}`;

  useEffect(() => {
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const results = (item.results || []).filter(Boolean);
  return (
    <div className="usecase-modal-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="usecase-modal" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <button ref={closeRef} type="button" className="usecase-modal-close" onClick={onClose} aria-label="Close use case details">×</button>
        {item.image && (
          <div className="usecase-modal-media">
            <Image
              src={item.image}
              alt={`${item.title} — MATIG Technologix use case graphic`}
              width={1200}
              height={760}
              className="usecase-modal-img"
              sizes="(max-width: 760px) 100vw, 860px"
              unoptimized={item.image.endsWith(".svg")}
            />
            <span className="usecase-category"><PremiumIcon name={category.icon} tone={category.tone} className="usecase-category-icon" />{category.label}</span>
          </div>
        )}
        <div className="usecase-modal-body">
          <p className="usecase-meta">{meta}{item.service ? ` · ${item.service}` : ""}</p>
          <h3 id={titleId}>{item.title}</h3>
          {item.result && <p className="usecase-result usecase-modal-result"><span>Result</span>{cleanResult(item.result)}</p>}
          {item.text && <p className="usecase-modal-summary">{item.text}</p>}
          {(item.challenge || item.solution) && (
            <div className="usecase-story">
              {item.challenge && <div><strong>The challenge</strong><p>{item.challenge}</p></div>}
              {item.solution && <div><strong>What MATIG did</strong><p>{item.solution}</p></div>}
            </div>
          )}
          {results.length > 0 && (
            <div className="usecase-modal-results">
              <strong>Results</strong>
              <ul className="check-list">
                {results.map((result) => <li key={result}>{result}</li>)}
              </ul>
            </div>
          )}
          <div className="usecase-actions usecase-modal-actions">
            <Link className="btn primary" href={auditHref(item)}>Get a Free CX Audit</Link>
            <Link className="btn" href="/packages">View packages</Link>
            <button type="button" className="btn usecase-modal-back" onClick={onClose}>Back to use cases</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function useExploreModal() {
  const [selected, setSelected] = useState<UseCaseItem | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const open = useCallback((item: UseCaseItem, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setSelected(item);
  }, []);
  const close = useCallback(() => {
    setSelected(null);
    triggerRef.current?.focus();
  }, []);
  const modal = selected ? <UseCaseModal item={selected} onClose={close} /> : null;
  return { open, modal };
}

export function UseCaseExplorer({ items: rawItems }: { items: UseCaseItem[] }) {
  const items = useMemo(() => sortUseCases(rawItems), [rawItems]);
  const [filter, setFilter] = useState("all");
  const { open, modal } = useExploreModal();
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
      {visible.length > 0 ? (
        <div className="usecase-grid">
          {visible.map((item, index) => (
            <UseCaseCard key={item.slug} item={item} featured={filter === "all" && index === 0} onExplore={open} />
          ))}
        </div>
      ) : (
        <article className="card usecase-empty">
          <PremiumIcon name="verified" tone="green" />
          <h3>No published use cases in this category yet.</h3>
          <p>New published use cases from the MATIG admin panel will appear here automatically.</p>
          <Link className="btn primary" href="/contact?type=cx_audit">Start with a free audit</Link>
        </article>
      )}
      {modal}
    </>
  );
}

export function UseCaseGrid({ items }: { items: UseCaseItem[] }) {
  const { open, modal } = useExploreModal();
  const visible = useMemo(() => homepageUseCases(items), [items]);
  return (
    <>
      <div className="usecase-home-grid">
        {visible.map((item, index) => (
          <UseCaseCard key={item.slug} item={item} featured={index === 0} onExplore={open} />
        ))}
      </div>
      {modal}
    </>
  );
}
