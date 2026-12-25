import Link from "next/link";
import Image from "next/image";
import { proof } from "@/lib/site";
import { getServices, getSettings } from "@/lib/content";
import { ServicesDropdown } from "@/components/services-dropdown";
export async function Header() {
  const [settings, services] = await Promise.all([getSettings(), getServices()]);
  return <header className="header"><div className="wrap nav">
    <Link href="/" className="logo" aria-label="MATIG Technologix home"><Image src={settings.logo} alt="MATIG Technologix logo" width={86} height={61} priority className="logo-img" /><span className="logo-text">MATIG <span>Technologix</span></span></Link>
    <nav aria-label="Primary">
      <ServicesDropdown items={services} /><Link href="/packages">Packages</Link><Link href="/use-cases">Use Cases</Link>
      <Link href="/testimonials">Testimonials</Link><Link href="/blog">Blog</Link><Link href="/team">Team</Link>
    </nav>
    <Link className="btn primary" href="/contact">Book a Call</Link>
  </div></header>;
}
export async function Footer() {
  const settings = await getSettings();
  return <footer className="footer"><div className="wrap footgrid">
    <div><Image src={settings.logo} alt="MATIG Technologix company logo" width={120} height={85} className="footer-logo" /><strong>{settings.name}</strong><p>{settings.tagline}. Support. Grow. Build.</p><p>Project Manager: Muhammad Mehboob</p><p><a href={`mailto:${settings.email}`}>{settings.email}</a></p></div>
    <div><strong>Services</strong><Link href="/services/zendesk-customer-support">Zendesk Support</Link><Link href="/services/returns-refunds-management">Returns & Refunds</Link><Link href="/services/b2b-lead-generation">Lead Generation</Link></div>
    <div><strong>Company</strong><Link href="/use-cases">Use Cases</Link><Link href="/blog">Blog</Link><Link href="/contact">Contact</Link><Link href="/admin">Admin</Link></div>
    <div><strong>Profiles</strong><a href={settings.linkedin}>LinkedIn</a><a href={settings.upwork}>Upwork</a><a href={settings.facebook}>Facebook</a></div>
  </div><div className="wrap small">© {new Date().getFullYear()} MATIG Technologix. All rights reserved.</div></footer>;
}
export function Proof({items}:{items?:{value:string;label:string}[]}) {
  const list = items && items.length ? items : proof;
  return <section className="wrap proof" aria-label="MATIG proof points">{list.map(p => <div key={p.label}><strong>{p.value}</strong><span>{p.label}</span></div>)}</section>;
}
export function CTA() {
  return <section className="wrap"><div className="cta"><h2>Start with a small paid trial.</h2><p>See real support, lead generation or automation work before any long-term commitment.</p><div className="actions"><Link className="btn primary" href="/contact?type=cx_audit">Get a Free CX Audit</Link><Link className="btn ghost" href="/packages">View Packages</Link></div></div></section>;
}
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
