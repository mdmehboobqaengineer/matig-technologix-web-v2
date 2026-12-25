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
  const chips = (item.results || []).filter(Boolean).slice(0, 3);
  return (
    <article className={`card usecase-card-v2${featured ? " is-featured" : ""}`}>
      <div className="usecase-media">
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
        <span className="usecase-category"><PremiumIcon name={category.icon} tone={category.tone} className="usecase-category-icon" />{category.label}</span>
        {featured && <span className="usecase-featured-badge">Featured</span>}
      </div>
      <div className="usecase-body">
        <p className="usecase-meta">{meta}{item.service ? ` · ${item.service}` : ""}</p>
        <h3>{item.title}</h3>
        {item.result && <p className="usecase-result">{item.result}</p>}
        {item.text && <p className="usecase-summary">{item.text}</p>}
        {chips.length > 0 && (
          <ul className="usecase-chips" aria-label="Key results">
            {chips.map((chip) => <li key={chip}>{chip}</li>)}
          </ul>
        )}
        <div className="usecase-actions">
          <button
            type="button"
            className="btn navy usecase-explore-btn"
            onClick={(event) => onExplore?.(item, event.currentTarget)}
            aria-haspopup="dialog"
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
          {item.result && <p className="usecase-result">{item.result}</p>}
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

export function UseCaseExplorer({ items }: { items: UseCaseItem[] }) {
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
  return (
    <>
      <div className="usecase-home-grid">
        {items.slice(0, 3).map((item, index) => (
          <UseCaseCard key={item.slug} item={item} featured={index === 0} onExplore={open} />
        ))}
      </div>
      {modal}
    </>
  );
}
