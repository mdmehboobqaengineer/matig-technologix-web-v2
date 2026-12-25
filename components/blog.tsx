"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { cloudinaryAssets } from "@/lib/assets";
import { formatBlogDate } from "@/lib/blog";
export { formatBlogDate };

export const blogPillars = [
  { key: "all", label: "All articles" },
  { key: "support", label: "Support" },
  { key: "grow", label: "Grow" },
  { key: "build", label: "Build" },
] as const;


export function BlogCard({ post, featured = false }: { post: any; featured?: boolean }) {
  return (
    <article className={`blog-post-card${featured ? " is-featured" : ""}`}>
      <Link className="blog-post-media" href={`/blog/${post.slug}`} aria-label={`Read article: ${post.title}`}>
        <Image src={post.image} alt={`${post.title} — MATIG Technologix blog graphic`} width={1200} height={760}
          sizes={featured ? "(max-width:900px) 100vw, 640px" : "(max-width:640px) 100vw, (max-width:1024px) 50vw, 430px"} loading={featured ? "eager" : "lazy"} />
        <span className="blog-post-shade" aria-hidden="true" />
        <span className="blog-post-logo"><Image src={cloudinaryAssets.logo} alt="MATIG Technologix logo" width={120} height={86} sizes="64px" /></span>
        <span className="blog-post-category">{post.category}</span>
        {featured && <span className="blog-post-featured-badge">Featured article</span>}
      </Link>
      <div className="blog-post-body">
        <p className="blog-post-meta">
          <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
          <span aria-hidden="true">·</span><span>{post.readTime}</span>
          <span aria-hidden="true">·</span><span className="blog-post-pillar">{String(post.pillar || "support").toUpperCase()}</span>
        </p>
        <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
        <p className="blog-post-excerpt">{post.excerpt}</p>
        <div className="blog-post-author">
          <Image src={cloudinaryAssets.muhammadMehboob} alt="Muhammad Mehboob, Project Manager at MATIG Technologix" width={96} height={96} sizes="42px" />
          <span><strong>{post.author || "Muhammad Mehboob"}</strong><small>{post.authorRole || "Project Manager · MATIG Technologix"}</small></span>
        </div>
        <Link className="btn primary blog-read-btn" href={`/blog/${post.slug}`}>
          <span>Read article</span><span className="blog-btn-arrow" aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

export function BlogExplorer({ posts }: { posts: any[] }) {
  const [filter, setFilter] = useState<string>("all");
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: posts.length, support: 0, grow: 0, build: 0 };
    posts.forEach((p) => { if (c[p.pillar] !== undefined) c[p.pillar] += 1; });
    return c;
  }, [posts]);
  const visible = filter === "all" ? posts : posts.filter((p) => p.pillar === filter);
  const [featured, ...rest] = visible;
  return (
    <>
      <div className="blog-filters" role="group" aria-label="Filter blog articles by category">
        {blogPillars.map((f) => (
          <button key={f.key} type="button" className={filter === f.key ? "is-active" : ""}
            aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>
            {f.label}<span>{counts[f.key] || 0}</span>
          </button>
        ))}
      </div>
      {featured ? (
        <>
          <div className="blog-featured"><BlogCard post={featured} featured /></div>
          {rest.length > 0 && <div className="blog-grid">{rest.map((p) => <BlogCard key={p.slug} post={p} />)}</div>}
        </>
      ) : (
        <div className="blog-empty">
          <h3>New {filter} article coming soon.</h3>
          <p>We publish a practical MATIG article every 15 days. Meanwhile, explore our services or request a free CX audit.</p>
          <div className="actions">
            <Link className="btn primary" href="/services">Explore services</Link>
            <Link className="btn" href="/contact?type=cx_audit">Get a Free CX Audit</Link>
          </div>
        </div>
      )}
    </>
  );
}

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { setState("error"); return; }
    setState("busy");
    try {
      const r = await fetch("/api/newsletter", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source_page: "/blog" }),
      });
      setState(r.ok ? "done" : "error");
    } catch { setState("error"); }
  }
  if (state === "done") return <p className="blog-newsletter-done" role="status">✓ You are subscribed. New MATIG insights land every 15 days — no spam.</p>;
  return (
    <form className="blog-newsletter-form" onSubmit={submit}>
      <label className="sr-only" htmlFor="blog-newsletter-email">Work email for MATIG blog updates</label>
      <input id="blog-newsletter-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
        placeholder="Work email" autoComplete="email" />
      <button className="btn primary" type="submit" disabled={state === "busy"}>
        {state === "busy" ? "Subscribing…" : "Subscribe"}
      </button>
      {state === "error" && <p className="blog-newsletter-error" role="alert">Please enter a valid email and try again.</p>}
    </form>
  );
}
