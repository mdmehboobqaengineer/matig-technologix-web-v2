import Link from "next/link";
import Image from "next/image";
import { services, useCases, testimonials, posts, faqs } from "@/lib/site";
import { Proof, CTA, JsonLd } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("Zendesk Customer Support, Lead Generation & Automation", "MATIG helps Shopify brands support customers, grow sales and automate operations. 202+ jobs, 100% Job Success.", "/");
export default function Home() {
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return <>
    <JsonLd data={faqLd} />
    <section className="hero"><div className="wrap hero-grid"><div>
      <p className="eyebrow">Support · Grow · Build</p>
      <h1>Your eCommerce customer operations & technology team.</h1>
      <p className="lead">We help international Shopify and DTC brands support customers on Zendesk, handle returns and refunds, reduce tracking tickets with 17TRACK, generate B2B leads, and automate operations with Node.js, Python and Google Apps Script.</p>
      <div className="actions"><Link className="btn primary" href="/contact?type=cx_audit">Get a Free CX Audit</Link><Link className="btn" href="/use-cases">See Use Cases</Link></div>
    </div><figure className="hero-team"><Image src="/images/matig-team.svg" alt="MATIG Technologix team members together at the company office" width={1280} height={625} priority sizes="(max-width: 860px) 100vw, 520px" /><figcaption>Real people, clear communication — the MATIG Technologix team.</figcaption></figure></div></section>
    <Proof />
    <section className="section alt"><div className="wrap"><p className="eyebrow">Services</p><h2>One team for support, growth and build.</h2>
      <div className="grid">{services.map(s => <article className="card" key={s.slug}><span className="tag">{s.pillar}</span><h3>{s.title}</h3><p>{s.short}</p><Link href={`/services/${s.slug}`}><strong>Learn more →</strong></Link></article>)}</div>
    </div></section>
    <section className="section"><div className="wrap"><p className="eyebrow">Use Cases</p><h2>Proof, not promises.</h2>
      <div className="grid">{useCases.map(u => <article className="card" key={u.slug}><span className="tag">{u.meta}</span><h3>{u.title}</h3><p><strong>{u.result}</strong></p><p>{u.text}</p></article>)}</div>
    </div></section>
    <section className="section alt"><div className="wrap"><p className="eyebrow">Testimonials</p><h2>Clients stay because communication is clear.</h2>
      <div className="grid">{testimonials.map(t => <blockquote className="card" key={t.quote}><p>“{t.quote}”</p><strong>{t.name}</strong><p>{t.role}</p></blockquote>)}</div>
    </div></section>
    <section className="section"><div className="wrap"><p className="eyebrow">Blog</p><h2>Practical insights for growing brands.</h2>
      <div className="grid">{posts.map(p => <article className="card" key={p.slug}><span className="tag">{p.category}</span><h3>{p.title}</h3><p>{p.excerpt}</p><Link href={`/blog/${p.slug}`}><strong>Read article →</strong></Link></article>)}</div>
    </div></section>
    <section className="section alt"><div className="wrap"><h2>Frequently asked questions</h2>{faqs.map(f => <div className="card" key={f.q} style={{ marginTop: 12 }}><h3>{f.q}</h3><p>{f.a}</p></div>)}</div></section>
    <CTA />
  </>;
}
