
import Link from "next/link";
import Image from "next/image";
import { proof, businessEmails, mailto } from "@/lib/site";
import { getServices, getSettings } from "@/lib/content";
import { ServicesDropdown } from "@/components/services-dropdown";
import { SocialBar } from "@/components/social-bar";
import { cloudinaryAssets } from "@/lib/assets";
export async function Header() {
  const [settings, services] = await Promise.all([getSettings(), getServices()]);
  return <header className="header">
    <div className="topbar"><div className="wrap topbar-row"><span className="topbar-proof">202+ jobs · 100% Job Success on Upwork</span><SocialBar settings={settings} variant="topbar" /><Link className="topbar-cta" href="/contact?type=cx_audit">Get a free CX audit →</Link></div></div>
    <div className="wrap nav">
    <Link href="/" className="logo" aria-label="MATIG Technologix home"><Image src={settings.logo} alt="MATIG Technologix logo" width={86} height={61} priority className="logo-img" /><span className="logo-text">MATIG <span>Technologix</span></span></Link>
    <nav aria-label="Primary">
      <ServicesDropdown items={services} /><Link href="/packages">Packages</Link><Link href="/use-cases">Use Cases</Link>
      <Link href="/testimonials">Testimonials</Link><Link href="/blog">Blog</Link><Link href="/team">Team</Link>
    </nav>
    <Link className="btn primary header-cta" href={settings.bookingUrl || "/contact?type=book_call"}>Book a Call</Link>
  </div></header>;
}
export async function Footer() {
  const [settings, services] = await Promise.all([getSettings(), getServices()]);
  const wa = String(settings.whatsapp||"").replace(/[^0-9]/g,"");
  return <footer className="footer">
    <div className="wrap footer-cta"><div><p className="eyebrow">Support · Grow · Build</p><h2>Ready to stop drowning in tickets?</h2><p>Start with a free CX audit or a small paid pilot — see real work before any monthly commitment.</p></div><div className="actions"><Link className="btn primary btn-lg" href="/contact?type=cx_audit">Get a Free CX Audit</Link><Link className="btn ghost btn-lg" href={settings.bookingUrl || "/contact?type=book_call"}>Book a Call</Link></div></div>
    <div className="wrap footgrid">
    <div className="footer-brand"><span className="footer-logo-card"><Image src={settings.logo} alt="MATIG Technologix company logo" width={150} height={106} className="footer-logo" /></span><strong>{settings.name}</strong><p>{settings.tagline}. Support. Grow. Build.</p><p className="footer-pm">Project Manager: Muhammad Mehboob</p><a className="footer-main-email" href={mailto(settings.email)}>{settings.email}</a>{wa&&<a className="footer-main-email" href={`https://wa.me/${wa}`}>Chat on WhatsApp →</a>}</div>
    <nav className="footer-col" aria-label="Footer services"><strong>Services</strong>{services.map(s=><Link key={s.slug} href={`/services/${s.slug}`}>{s.title}</Link>)}</nav>
    <nav className="footer-col" aria-label="Footer company"><strong>Company</strong><Link href="/packages">Packages</Link><Link href="/use-cases">Use Cases</Link><Link href="/testimonials">Testimonials</Link><Link href="/team">Team</Link><Link href="/blog">Blog</Link><Link href="/contact">Contact</Link><Link href="/admin">Admin</Link></nav>
    <div className="footer-col footer-emails"><strong>Business emails</strong>{businessEmails.map(item=><a key={item.email} className="footer-email" href={mailto(item.email,item.subject)}><span>{item.label}</span><em>{item.email}</em></a>)}</div>
    <div className="footer-col footer-connect"><strong>Connect with MATIG</strong><p className="footer-social-note">Follow our work, proof and client results.</p><SocialBar settings={settings} variant="footer" /><p className="footer-proof">202+ jobs · 100% Job Success</p></div>
  </div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} MATIG Technologix. All rights reserved.</span><span className="footer-bottom-links"><Link href="/contact?type=cx_audit">Free CX Audit</Link><Link href="/packages">Packages</Link><a href={mailto(settings.email)}>{settings.email}</a></span></div></footer>;
}
export async function StickyCTA() {
  const settings = await getSettings();
  const wa = String(settings.whatsapp||"").replace(/[^0-9]/g,"");
  return <div className="sticky-cta" aria-label="Quick contact">
    <Link className="btn primary" href="/contact?type=cx_audit">Free CX Audit</Link>
    {wa ? <a className="btn" href={`https://wa.me/${wa}`}>WhatsApp</a> : <Link className="btn" href={settings.bookingUrl || "/contact?type=book_call"}>Book a Call</Link>}
  </div>;
}
export function Proof({items}:{items?:{value:string;label:string}[]}) {
  const list = items && items.length ? items : proof;
  return <section className="wrap proof" aria-label="MATIG proof points">{list.map(p => <div key={p.label}><strong>{p.value}</strong><span>{p.label}</span></div>)}</section>;
}
export function CTA() {
  return <section className="wrap"><div className="cta"><div className="cta-logo"><Image src={cloudinaryAssets.logo} alt="MATIG Technologix logo" width={160} height={114} loading="lazy" /></div><p className="eyebrow cta-eyebrow">Small pilot · Clear reporting · Monthly team</p><h2>Start with a small paid trial.</h2><p>See real support, lead generation or automation work before any long-term commitment. We reply within one business day.</p><div className="actions"><Link className="btn primary btn-lg" href="/contact?type=cx_audit">Get a Free CX Audit</Link><Link className="btn ghost btn-lg" href="/packages">View Packages</Link><a className="btn ghost btn-lg" href={mailto("hello@matigtechnologix.online")}>hello@matigtechnologix.online</a></div></div></section>;
}
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
