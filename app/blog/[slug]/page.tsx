import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPosts, getServices, getSettings } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { mailto, site } from "@/lib/site";
import { cloudinaryAssets } from "@/lib/assets";
import { CTA, JsonLd } from "@/components/ui";
import { BusinessEmailCards } from "@/components/business-emails";
import { BlogCard, NewsletterForm } from "@/components/blog";
import { formatBlogDate } from "@/lib/blog";

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p: any) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const posts = await getPosts();
  const p = posts.find((x: any) => x.slug === slug);
  if (!p) return {};
  const meta = pageMeta(p.seoTitle || p.title, p.seoDescription || p.excerpt, `/blog/${p.slug}`,
    p.image?.startsWith("http") ? p.image : undefined);
  return {
    ...meta,
    openGraph: {
      ...(meta.openGraph as object),
      type: "article",
      publishedTime: p.date || undefined,
      authors: [p.author || "Muhammad Mehboob"],
      tags: p.tags || [],
    },
  };
}

const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Render admin body copy: "## Heading", "- bullet", blank-line paragraphs,
// and [label](/internal-or-https-link) inline links. No raw HTML is trusted.
function renderInline(text: string, keyPrefix: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g).filter(Boolean);
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!m) return <span key={`${keyPrefix}-${i}`}>{part}</span>;
    const href = m[2];
    return href.startsWith("/")
      ? <Link key={`${keyPrefix}-${i}`} className="inline-link" href={href}>{m[1]}</Link>
      : <a key={`${keyPrefix}-${i}`} className="inline-link" href={href} target="_blank" rel="noreferrer">{m[1]}</a>;
  });
}

function parseBody(body: string) {
  const blocks: { type: "h2" | "p" | "ul"; text?: string; items?: string[]; id?: string }[] = [];
  const toc: { id: string; label: string }[] = [];
  let list: string[] = [];
  const flush = () => { if (list.length) { blocks.push({ type: "ul", items: list }); list = []; } };
  for (const raw of String(body || "").split(/\n{2,}/)) {
    const block = raw.trim();
    if (!block) continue;
    if (block.startsWith("## ")) {
      flush();
      const label = block.replace(/^##\s+/, "").trim();
      const id = slugify(label);
      toc.push({ id, label });
      blocks.push({ type: "h2", text: label, id });
    } else if (block.split("\n").every((l) => l.trim().startsWith("- "))) {
      block.split("\n").forEach((l) => list.push(l.trim().replace(/^-\s+/, "")));
      flush();
    } else {
      flush();
      blocks.push({ type: "p", text: block.replace(/\n/g, " ") });
    }
  }
  flush();
  return { blocks, toc };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [posts, services, settings] = await Promise.all([getPosts(), getServices(), getSettings()]);
  const p = posts.find((x: any) => x.slug === slug);
  if (!p) notFound();
  const { blocks, toc } = parseBody(p.body);
  const related = posts.filter((x: any) => x.slug !== p.slug)
    .sort((a: any, b: any) => Number(b.pillar === p.pillar) - Number(a.pillar === p.pillar)).slice(0, 3);
  const relatedServices = services.filter((s: any) => String(s.pillar).toLowerCase() === p.pillar).slice(0, 3);
  const url = `${site.url}/blog/${p.slug}`;
  const share = [
    { label: "Share on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { label: "Share on Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
    { label: "Share by email", href: `mailto:?subject=${encodeURIComponent(p.title)}&body=${encodeURIComponent(`${p.title}\n${url}`)}` },
  ];
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.seoDescription || p.excerpt,
    image: p.image?.startsWith("http") ? p.image : `${site.url}${p.image}`,
    datePublished: p.date || undefined,
    dateModified: p.date || undefined,
    author: {
      "@type": "Person",
      name: p.author || "Muhammad Mehboob",
      jobTitle: "Project Manager",
      worksFor: { "@type": "Organization", name: site.name, url: site.url },
      sameAs: ["https://www.linkedin.com/in/muhammadmehboob-matig-technologix-projectmanager/"],
    },
    publisher: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: cloudinaryAssets.logo } },
    mainEntityOfPage: url,
    keywords: (p.tags || []).join(", "),
    articleSection: p.category,
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
      { "@type": "ListItem", position: 3, name: p.title, item: url },
    ],
  };
  const faqLd = p.faqs?.length ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: p.faqs.map((f: any) => ({
      "@type": "Question", name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  } : null;

  return <>
    <JsonLd data={articleLd} />
    <JsonLd data={breadcrumbLd} />
    {faqLd && <JsonLd data={faqLd} />}

    <section className="hero blog-article-hero">
      <div className="wrap">
        <nav className="blog-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">›</span>
          <Link href="/blog">Blog</Link><span aria-hidden="true">›</span>
          <span aria-current="page">{p.category}</span>
        </nav>
        <div className="blog-article-head">
          <p className="eyebrow">{p.category} · {String(p.pillar).toUpperCase()}</p>
          <h1>{p.title}</h1>
          <p className="lead">{p.excerpt}</p>
          <div className="blog-article-byline">
            <Image src={cloudinaryAssets.muhammadMehboob} alt="Muhammad Mehboob, Project Manager at MATIG Technologix" width={112} height={112} sizes="54px" />
            <span>
              <strong>{p.author || "Muhammad Mehboob"}</strong>
              <small>{p.authorRole || "Project Manager · MATIG Technologix"}</small>
            </span>
            <span className="blog-article-meta">
              <time dateTime={p.date}>{formatBlogDate(p.date)}</time>
              <span aria-hidden="true">·</span>{p.readTime}
            </span>
          </div>
        </div>
        <figure className="blog-article-cover">
          <Image src={p.image} alt={`${p.title} — MATIG Technologix blog graphic`} width={1200} height={760}
            priority sizes="(max-width:900px) 100vw, 1180px" />
          <span className="blog-cover-logo"><Image src={settings.logo} alt="MATIG Technologix logo" width={150} height={107} sizes="88px" /></span>
        </figure>
      </div>
    </section>

    <section className="section blog-article-section">
      <div className="wrap blog-article-grid">
        <aside className="blog-toc" aria-label="Article contents">
          <strong>In this article</strong>
          <ol>{toc.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.label}</a></li>)}</ol>
          <div className="blog-share">
            <strong>Share</strong>
            {share.map((s) => <a key={s.label} href={s.href} target={s.href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer">{s.label}</a>)}
          </div>
          <div className="blog-toc-cta">
            <strong>Need this done for you?</strong>
            <p>Free CX audit, then a small paid pilot before any retainer.</p>
            <Link className="btn primary blog-read-btn" href="/contact?type=cx_audit"><span>Get a Free CX Audit</span><span className="blog-btn-arrow" aria-hidden="true">→</span></Link>
          </div>
        </aside>

        <article className="blog-article-body">
          {blocks.map((b, i) => b.type === "h2"
            ? <h2 key={i} id={b.id}>{b.text}</h2>
            : b.type === "ul"
              ? <ul key={i}>{b.items?.map((item, j) => <li key={j}>{renderInline(item, `li-${i}-${j}`)}</li>)}</ul>
              : <p key={i}>{renderInline(b.text || "", `p-${i}`)}</p>)}

          {!!p.tags?.length && <p className="blog-tags" aria-label="Article tags">
            {p.tags.map((t: string) => <span key={t}>{t}</span>)}
          </p>}

          <div className="blog-author-card">
            <Image src={cloudinaryAssets.muhammadMehboob} alt="Muhammad Mehboob, Project Manager at MATIG Technologix" width={160} height={160} sizes="84px" />
            <div>
              <p className="eyebrow">Written by</p>
              <h2>{p.author || "Muhammad Mehboob"}</h2>
              <p>Project Manager at MATIG Technologix. Muhammad manages delivery across Zendesk customer support, returns and refunds, 17TRACK order tracking, B2B lead generation and automation for international Shopify and DTC brands.</p>
              <div className="actions">
                <a className="btn primary" href="https://www.linkedin.com/in/muhammadmehboob-matig-technologix-projectmanager/" target="_blank" rel="noreferrer">Connect on LinkedIn</a>
                <a className="btn" href={mailto("mehboob@matigtechnologix.online", `Blog inquiry — ${p.title}`)}>mehboob@matigtechnologix.online</a>
              </div>
            </div>
          </div>

          {!!p.faqs?.length && <div className="blog-faqs">
            <h2>Frequently asked questions</h2>
            {p.faqs.map((f: any) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>}
        </article>
      </div>
    </section>

    {!!relatedServices.length && <section className="section alt">
      <div className="wrap">
        <div className="section-head pkg-head">
          <p className="eyebrow">Related services</p>
          <h2>Turn this insight into a done-for-you team.</h2>
        </div>
        <div className="blog-explore-grid">
          {relatedServices.map((s: any) => (
            <article className="blog-explore-card" key={s.slug}>
              <h3>{s.title}</h3>
              <p>{s.short}</p>
              <Link className="btn primary blog-read-btn" href={`/services/${s.slug}`}><span>Explore service</span><span className="blog-btn-arrow" aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
        <p className="section-sub center-note">
          Compare <Link className="inline-link" href="/packages">packages</Link>, see{" "}
          <Link className="inline-link" href="/use-cases">use cases</Link> and{" "}
          <Link className="inline-link" href="/testimonials">verified testimonials</Link>.
        </p>
      </div>
    </section>}

    {!!related.length && <section className="section blog-section">
      <div className="wrap">
        <div className="section-head pkg-head">
          <p className="eyebrow">Keep reading</p>
          <h2>Related articles</h2>
          <p className="section-sub">New MATIG article every 15 days — subscribe below so you never miss one.</p>
        </div>
        <div className="blog-grid">{related.map((r: any) => <BlogCard key={r.slug} post={r} />)}</div>
        <div className="blog-newsletter blog-newsletter-inline">
          <div>
            <p className="eyebrow">MATIG insights, every 15 days</p>
            <h2>Get the next article in your inbox.</h2>
          </div>
          <div className="blog-newsletter-card"><NewsletterForm /></div>
        </div>
      </div>
    </section>}

    <section className="section alt">
      <div className="wrap">
        <div className="section-head pkg-head">
          <p className="eyebrow">Business emails</p>
          <h2>Prefer email? Talk to the right person.</h2>
        </div>
        <BusinessEmailCards />
      </div>
    </section>

    <CTA />
  </>;
}
