
import Link from "next/link";
import Image from "next/image";
import { getServices,getPackages,getUseCases,getTestimonials,getPosts,getFaqs,getSettings,getTeam } from "@/lib/content";
import { Proof, CTA, JsonLd } from "@/components/ui";
import { LinkedInButton, EmailButton } from "@/components/social-bar";
import { BusinessEmailCards } from "@/components/business-emails";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("Zendesk Customer Support, Lead Generation & Automation", "MATIG helps Shopify brands support customers, grow sales and automate operations. 202+ jobs, 100% Job Success.", "/");
export const revalidate=60;

const icons:Record<string,string> = {
  "zendesk-customer-support":"M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7a8.5 8.5 0 1 1 16.1-3.8z",
  "returns-refunds-management":"M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5",
  "order-tracking-17track":"M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  "shopify-support":"M6 7h15l-1.5 9h-12z M6 7L5 3H2 M9 20a1 1 0 1 0 0 .01M18 20a1 1 0 1 0 0 .01",
  "b2b-lead-generation":"M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c0-4 3.6-6 8-6s8 2 8 6",
  "development-automation":"M8 6l-6 6 6 6M16 6l6 6-6 6",
};
function Icon({slug}:{slug:string}){return <span className="svc-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={icons[slug]||icons["development-automation"]}/></svg></span>}
const platforms=["Zendesk","Shopify","17TRACK","Node.js","JavaScript","Python","Google Apps Script","LinkedIn"];
const pains=[
 ["Tickets pile up after every launch","Zendesk queues grow faster than your in-house team can hire, train and manage."],
 ["“Where is my order?” eats the day","Tracking questions crowd out the conversations that actually save sales."],
 ["Returns and refunds create chargebacks","Slow eligibility checks and silent refund timelines turn small issues into disputes."],
 ["Growth work stalls behind support","Lead research, outreach and manual reporting never reach the top of the list."],
];
const pillars=[
 {key:"Support",title:"Support customers",text:"A dedicated CX team inside your Zendesk — tickets, returns, refunds and tracking handled with macros, escalation rules and weekly reporting.",points:["Zendesk Tier 1 & 2","Returns & refunds","17TRACK proactive updates"]},
 {key:"Grow",title:"Win new customers",text:"Verified B2B prospect lists and LinkedIn outreach that give your sales team conversations, not spreadsheets to clean.",points:["ICP prospect research","Verified emails","CRM-ready data"]},
 {key:"Build",title:"Build & automate",text:"Shopify fixes, integrations and automations that remove the manual work causing repeat tickets in the first place.",points:["Node.js & JavaScript","Python & databases","Google Apps Script"]},
];
const steps=[
 ["1","Free CX & growth audit","We review your ticket types, returns flow, tracking messages and growth funnel, then show exactly where time and sales leak."],
 ["2","Small paid pilot","Start with real tickets, a sample lead list or one automation. You judge response quality and reporting before committing."],
 ["3","Monthly dedicated team","Scale into a recurring retainer with clear scope, weekly reports and a project manager who owns delivery."],
];
export default async function Home() {
  const [services,packages,useCases,testimonials,posts,faqs,settings,team]=await Promise.all([getServices(),getPackages(),getUseCases(),getTestimonials(),getPosts(),getFaqs(),getSettings(),getTeam()]);
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  const bookHref = settings.bookingUrl || "/contact?type=book_call";
  return <>
    <JsonLd data={faqLd} />
    <section className="hero hero-home"><div className="wrap hero-grid"><div className="hero-copy">
      <p className="hero-badge"><span className="pulse-dot" aria-hidden="true"/>{settings.heroEyebrow} · International eCommerce & B2B teams</p>
      <h1>{settings.heroTitle}</h1>
      <p className="lead">{settings.heroText}</p>
      <div className="actions"><Link className="btn primary btn-lg" href="/contact?type=cx_audit">Get a Free CX Audit</Link><Link className="btn btn-lg" href={bookHref}>Book a Call</Link></div>
      <ul className="hero-checks"><li>Start with a small paid pilot</li><li>Reply within one business day</li><li>Weekly reporting, clear scope</li></ul>
    </div>
    <div className="hero-visual">
      <figure className="hero-team"><Image src={settings.teamImage} alt="MATIG Technologix team members together at the company office" width={1280} height={625} priority sizes="(max-width: 860px) 100vw, 540px" /><figcaption>Real people, clear communication — the MATIG Technologix team.</figcaption></figure>
      <div className="float-card float-a"><strong>100%</strong><span>Job Success on Upwork</span></div>
      <div className="float-card float-b"><strong>500+</strong><span>Support tickets in 3 months</span></div>
      <div className="float-card float-c"><span className="ticket-dot" aria-hidden="true"/><span><strong>Zendesk queue</strong><small>Returns · Refunds · Tracking</small></span></div>
    </div></div></section>

    <section className="platform-strip" aria-label="Platforms and tools MATIG works with"><div className="wrap platform-row"><span className="platform-label">We work inside your stack</span>{platforms.map(p=><span className="platform-badge" key={p}>{p}</span>)}</div></section>

    <Proof items={settings.proof} />

    <section className="section"><div className="wrap">
      <div className="section-head"><p className="eyebrow">Sound familiar?</p><h2>Support should protect revenue — not drain your week.</h2><p className="section-sub">Most brands come to MATIG when customer operations start costing sales, reviews and founder time.</p></div>
      <div className="grid grid-4">{pains.map(([t,d])=><article className="card pain-card" key={t}><span className="pain-mark" aria-hidden="true">!</span><h3>{t}</h3><p>{d}</p></article>)}</div>
    </div></section>

    <section className="section alt"><div className="wrap">
      <div className="section-head"><p className="eyebrow">Support · Grow · Build</p><h2>One team for support, growth and build.</h2><p className="section-sub">Hire one accountable partner instead of juggling freelancers for tickets, leads and tech fixes.</p></div>
      <div className="grid">{pillars.map(p=><article className="card pillar-card" key={p.key}><span className="tag">{p.key}</span><h3>{p.title}</h3><p>{p.text}</p><ul className="check-list">{p.points.map(x=><li key={x}>{x}</li>)}</ul></article>)}</div>
      <div className="grid services-grid">{services.map(s => <article className="card service-card" key={s.slug}><Icon slug={s.slug}/><span className="tag">{s.pillar}</span><h3>{s.title}</h3><p>{s.short}</p>{Array.isArray(s.bullets)&&s.bullets.length>0&&<ul className="mini-list">{s.bullets.slice(0,2).map((b:string)=><li key={b}>{b}</li>)}</ul>}<Link className="card-link" href={`/services/${s.slug}`}>Learn more <span aria-hidden="true">→</span></Link></article>)}</div>
    </div></section>

    <section className="section"><div className="wrap audit-box">
      <div><div className="audit-logo"><Image src={settings.logo} alt="MATIG Technologix logo" width={190} height={135} /></div><p className="eyebrow">Free lead magnet</p><h2>Get a free CX & growth audit.</h2><p className="lead">Send your store or website and we will map the fastest wins across support, returns, tracking and lead generation — before you spend anything on a retainer.</p>
      <div className="actions"><Link className="btn primary btn-lg" href="/contact?type=cx_audit">Claim my free audit</Link><Link className="btn btn-lg" href="/packages">View packages</Link></div></div>
      <ul className="audit-list"><li><strong>Ticket review</strong><span>Top ticket drivers and macro opportunities</span></li><li><strong>Returns & refunds check</strong><span>Policy clarity and chargeback-prevention gaps</span></li><li><strong>Tracking review</strong><span>How to cut “Where is my order?” tickets</span></li><li><strong>Growth snapshot</strong><span>ICP, lead quality and automation quick wins</span></li></ul>
    </div></section>

    <section className="section alt"><div className="wrap">
      <div className="section-head"><p className="eyebrow">How it works</p><h2>From audit to dedicated team in three steps.</h2></div>
      <div className="grid steps-grid">{steps.map(([n,t,d])=><article className="card step-card" key={n}><span className="step-num" aria-hidden="true">{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
    </div></section>

    <section className="section"><div className="wrap">
      <div className="section-head"><p className="eyebrow">Why MATIG</p><h2>Built for ongoing clients, not one-off tasks.</h2></div>
      <div className="compare-wrap"><table className="compare"><thead><tr><th scope="col">What you need</th><th scope="col" className="compare-matig">MATIG Technologix</th><th scope="col">Hiring in-house</th><th scope="col">Generic freelancers</th></tr></thead><tbody>
        <tr><th scope="row">Support + growth + tech</th><td className="compare-matig">One team across all three</td><td>Multiple hires to recruit</td><td>Separate people to manage</td></tr>
        <tr><th scope="row">Getting started</th><td className="compare-matig">Audit, then small paid pilot</td><td>Weeks of hiring and training</td><td>Quality varies by person</td></tr>
        <tr><th scope="row">Accountability</th><td className="compare-matig">Project manager + weekly reporting</td><td>You manage day to day</td><td>Reporting often informal</td></tr>
        <tr><th scope="row">Proof</th><td className="compare-matig">202+ jobs · 100% Job Success</td><td>Unproven until hired</td><td>Check every profile yourself</td></tr>
      </tbody></table></div>
    </div></section>

    <section className="section alt"><div className="wrap">
      <div className="section-head"><p className="eyebrow">Packages</p><h2>Recurring teams, clear scope.</h2><p className="section-sub">Start with a pilot, then move to the monthly package that matches your ticket and growth volume.</p></div>
      <div className="grid packages-grid">{packages.map((p,i)=><article className={`card package-card${i===1?" is-featured":""}`} key={p.title}>{i===1&&<span className="featured-badge">Most popular</span>}<span className="tag">{p.price}</span><h3>{p.title}</h3>{p.description&&<p>{p.description}</p>}<ul className="check-list">{p.features.map(f=><li key={f}>{f}</li>)}</ul><Link className={`btn ${i===1?"primary":""}`} href={`/contact?type=package&service=${encodeURIComponent(p.title)}`}>Request pricing</Link></article>)}</div>
    </div></section>

    <section className="section"><div className="wrap">
      <div className="section-head"><p className="eyebrow">Use Cases</p><h2>Proof, not promises.</h2></div>
      <div className="grid">{useCases.map(u => <article className="card usecase-card" key={u.slug}>{u.image&&<Image src={u.image} alt={`${u.title} — MATIG Technologix use case`} width={720} height={420} className="card-img" loading="lazy" sizes="(max-width:860px) 100vw, 340px"/>}<span className="tag">{u.meta}</span><h3>{u.title}</h3><p className="result-line">{u.result}</p><p>{u.text}</p><Link className="card-link" href="/use-cases">See use cases <span aria-hidden="true">→</span></Link></article>)}</div>
    </div></section>

    <section className="section alt"><div className="wrap">
      <div className="section-head"><p className="eyebrow">Testimonials</p><h2>Clients stay because communication is clear.</h2><p className="section-sub"><a className="inline-link" href={settings.upwork}>View our Upwork agency profile — 202+ jobs, 100% Job Success →</a></p></div>
      <div className="grid">{testimonials.map(t => <blockquote className="card testimonial-card" key={t.quote}><span className="quote-mark" aria-hidden="true">“</span><p>{t.quote}</p><footer><strong>{t.name}</strong><span>{t.role}{t.company?` · ${t.company}`:""}{t.country?` · ${t.country}`:""}</span></footer></blockquote>)}</div>
    </div></section>

    <section className="section"><div className="wrap">
      <div className="section-head"><p className="eyebrow">Meet the team</p><h2>Real specialists. One project manager.</h2><p className="section-sub">Projects are managed by Muhammad Mehboob — Project Manager at MATIG Technologix — so you always know who owns delivery.</p></div>
      <div className="team-strip">{team.map(m=><article className="team-mini" key={m.name}>{m.image?<Image src={m.image} alt={`${m.name}, ${m.role} at MATIG Technologix`} width={360} height={432} className="team-mini-photo" sizes="(max-width:860px) 45vw, 200px"/>:<span className="avatar" aria-hidden="true">{m.name.split(" ").map((x:string)=>x[0]).slice(0,2).join("")}</span>}<strong>{m.name}</strong><span>{m.role}</span><span className="member-mini-actions"><LinkedInButton href={m.linkedin} name={m.name} compact /><EmailButton email={m.email} name={m.name} compact /></span></article>)}</div>
      <div className="actions center-actions"><Link className="btn" href="/team">Meet the full team</Link></div>
    </div></section>

    <section className="section alt"><div className="wrap">
      <div className="section-head"><p className="eyebrow">Blog</p><h2>Practical insights for growing brands.</h2></div>
      <div className="grid">{posts.map(p => <article className="card blog-card" key={p.slug}>{p.image&&<Image src={p.image} alt={`${p.title} — MATIG Technologix blog`} width={720} height={420} className="card-img" loading="lazy" sizes="(max-width:860px) 100vw, 340px"/>}<span className="tag">{p.category}</span><h3>{p.title}</h3><p>{p.excerpt}</p><Link className="card-link" href={`/blog/${p.slug}`}>Read article <span aria-hidden="true">→</span></Link></article>)}</div>
    </div></section>

    <section className="section"><div className="wrap faq-wrap">
      <div className="section-head"><p className="eyebrow">FAQ</p><h2>Questions, answered.</h2></div>
      {faqs.map(f => <details className="faq-item" key={f.q}><summary>{f.q}<span aria-hidden="true">+</span></summary><p>{f.a}</p></details>)}
    </div></section>
    <section className="section alt"><div className="wrap">
      <div className="section-head"><p className="eyebrow">Business emails</p><h2>Prefer email? Talk to the right person.</h2><p className="section-sub">General inquiries, project delivery or partnerships — pick an inbox and we reply within one business day.</p></div>
      <BusinessEmailCards compact />
    </div></section>
    <CTA />
  </>;
}
