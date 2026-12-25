import Link from "next/link";
import Image from "next/image";
import { site, proof, services } from "@/lib/site";
export function Header() {
  return <header className="header"><div className="wrap nav">
    <Link href="/" className="logo" aria-label="MATIG Technologix home"><Image src="/images/matig-logo.svg" alt="MATIG Technologix logo" width={86} height={61} priority className="logo-img" /><span className="logo-text">MATIG <span>Technologix</span></span></Link>
    <nav aria-label="Primary">
      <details className="dropdown"><summary aria-haspopup="true">Services <span aria-hidden="true">▾</span></summary><div className="dropdown-menu" role="menu"><Link href="/services" role="menuitem"><strong>All Services</strong><small>Support · Grow · Build</small></Link>{services.map(s=><Link key={s.slug} href={`/services/${s.slug}`} role="menuitem"><strong>{s.title}</strong><small>{s.pillar}</small></Link>)}</div></details><Link href="/packages">Packages</Link><Link href="/use-cases">Use Cases</Link>
      <Link href="/testimonials">Testimonials</Link><Link href="/blog">Blog</Link><Link href="/team">Team</Link>
    </nav>
    <Link className="btn primary" href="/contact">Book a Call</Link>
  </div></header>;
}
export function Footer() {
  return <footer className="footer"><div className="wrap footgrid">
    <div><Image src="/images/matig-logo.svg" alt="MATIG Technologix company logo" width={120} height={85} className="footer-logo" /><strong>MATIG Technologix</strong><p>{site.tagline}. Support. Grow. Build.</p><p>Project Manager: Muhammad Mehboob</p></div>
    <div><strong>Services</strong><Link href="/services/zendesk-customer-support">Zendesk Support</Link><Link href="/services/returns-refunds-management">Returns & Refunds</Link><Link href="/services/b2b-lead-generation">Lead Generation</Link></div>
    <div><strong>Company</strong><Link href="/use-cases">Use Cases</Link><Link href="/blog">Blog</Link><Link href="/contact">Contact</Link><Link href="/admin">Admin</Link></div>
    <div><strong>Profiles</strong><a href={site.linkedin}>LinkedIn</a><a href={site.upwork}>Upwork</a><a href={site.facebook}>Facebook</a></div>
  </div><div className="wrap small">© {new Date().getFullYear()} MATIG Technologix. All rights reserved.</div></footer>;
}
export function Proof() {
  return <section className="wrap proof" aria-label="MATIG proof points">{proof.map(p => <div key={p.label}><strong>{p.value}</strong><span>{p.label}</span></div>)}</section>;
}
export function CTA() {
  return <section className="wrap"><div className="cta"><h2>Start with a small paid trial.</h2><p>See real support, lead generation or automation work before any long-term commitment.</p><div className="actions"><Link className="btn primary" href="/contact?type=cx_audit">Get a Free CX Audit</Link><Link className="btn ghost" href="/packages">View Packages</Link></div></div></section>;
}
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
