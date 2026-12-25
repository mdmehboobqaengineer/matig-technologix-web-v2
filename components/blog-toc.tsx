"use client";
import { useEffect, useState } from "react";

export function BlogToc({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id || "");
  useEffect(() => {
    const headings = items.map((t) => document.getElementById(t.id)).filter(Boolean) as HTMLElement[];
    if (!headings.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-12% 0px -72% 0px", threshold: 0 }
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [items]);
  return (
    <ol className="blog-toc-list">
      {items.map((t, i) => (
        <li key={t.id}>
          <a href={`#${t.id}`} className={active === t.id ? "is-active" : ""} aria-current={active === t.id ? "true" : undefined}>
            <span className="blog-toc-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <span>{t.label}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}
