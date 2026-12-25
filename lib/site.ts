import { cloudinaryAssets } from "./assets";

export const site = {
  name: "MATIG Technologix",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://matigtechnologix.online",
  tagline: "eCommerce Customer Operations & Technology Team",
  description: "MATIG Technologix helps international Shopify and DTC brands with Zendesk customer support, returns, refunds, 17TRACK order tracking, lead generation, Shopify support and automation.",
  email: "hello@matigtechnologix.online",
  adminEmail: "admin@matigtechnologix.online",
  linkedin: "https://www.linkedin.com/company/matigtechnologix",
  upwork: "https://www.upwork.com/agencies/1326827692116914176/",
  facebook: "https://www.facebook.com/matigtechnologix/",
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "/contact?type=book_call",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
};
export const proof = [
  { value: "202+", label: "Completed jobs" },
  { value: "7,172", label: "Working hours" },
  { value: "$60K+", label: "Earned on Upwork" },
  { value: "100%", label: "Job Success" },
  { value: "500+", label: "Support tickets in 3 months" },
];
export type Service = {
  slug: string; title: string; pillar: string; short: string; body: string; bullets: string[];
  outcome: string; result: string; audience: string; deliverables: string[]; process: string[];
  tools: string[]; faqs: { q: string; a: string }[]; image?: string;
};
export const services: Service[] = [
  {
    slug: "zendesk-customer-support", title: "Zendesk Customer Support", pillar: "Support",
    short: "Dedicated Zendesk agents for Shopify and DTC brands.",
    body: "We handle customer tickets with clear macros, SLAs, escalation rules and weekly reporting so your customers get fast, consistent answers.",
    bullets: ["Tier 1 & Tier 2 ticket handling", "Macros and help-center workflows", "CSAT and first-response reporting"],
    outcome: "Faster, consistent customer replies without hiring a full in-house team.",
    result: "500+ tickets handled in 3 months",
    audience: "Shopify and DTC brands with growing ticket volume",
    deliverables: ["Daily Zendesk queue coverage", "Macros for orders, returns, refunds and tracking", "Escalation rules for urgent or sensitive cases", "Weekly ticket-driver and response-time report"],
    process: ["Audit ticket types and current macros", "Agree tone, SLAs and escalation rules", "Start with a small paid pilot queue", "Scale into a monthly dedicated team"],
    tools: ["Zendesk", "Shopify", "17TRACK", "Slack / email reporting"],
    faqs: [
      { q: "Can MATIG work inside our existing Zendesk?", a: "Yes. We work in your Zendesk with your macros, tags, views and escalation rules, then improve them as patterns appear." },
      { q: "What tickets do you handle?", a: "Orders, tracking, returns, exchanges, refunds, product questions and Tier 1/Tier 2 support, with clear escalation for sensitive cases." },
    ],
  },
  {
    slug: "returns-refunds-management", title: "Returns & Refunds Management", pillar: "Support",
    short: "Returns helper, exchanges and refund processing support.",
    body: "A simple returns process customers trust, with policy checks, carrier updates and refund status communication.",
    bullets: ["Return eligibility checks", "Exchange and refund updates", "Chargeback-prevention communication"],
    outcome: "Customers know exactly what happens next, so disputes and chargebacks drop.",
    result: "Clear return and refund status updates",
    audience: "eCommerce brands where returns create reviews, disputes or repeat tickets",
    deliverables: ["Return eligibility and policy checks", "Exchange and refund status messages", "Carrier and warehouse follow-up", "Chargeback-prevention communication"],
    process: ["Review policy, return window and refund timeline", "Create customer update templates", "Pilot on live return requests", "Report return reasons and refund delays weekly"],
    tools: ["Zendesk", "Shopify", "17TRACK", "Returns portals"],
    faqs: [
      { q: "Do you process refunds in Shopify?", a: "We can support the workflow and customer communication, and process agreed actions inside your tools with clear approval rules." },
      { q: "Can you help reduce chargebacks?", a: "Yes. Fast acknowledgement, clear timelines and proactive refund updates remove the silence that usually triggers disputes." },
    ],
  },
  {
    slug: "order-tracking-17track", title: "Order Tracking with 17TRACK", pillar: "Support",
    short: "Reduce “Where is my order?” tickets proactively.",
    body: "We monitor tracking, message customers before they ask, and resolve delayed, lost or exception shipments.",
    bullets: ["17TRACK monitoring", "Proactive delay messages", "WISMO ticket reduction"],
    outcome: "Customers hear about delays from you first, not after opening a ticket.",
    result: "Fewer “Where is my order?” tickets",
    audience: "Shopify stores shipping locally or internationally with tracking questions",
    deliverables: ["17TRACK exception monitoring", "Proactive delay and delivery messages", "Lost or stuck shipment follow-up", "WISMO macro and reporting workflow"],
    process: ["Connect order and tracking views", "Define delay thresholds and message templates", "Monitor exceptions daily", "Report WISMO drivers and carrier issues"],
    tools: ["17TRACK", "Shopify", "Zendesk", "Email / SMS updates"],
    faqs: [
      { q: "How does proactive tracking reduce tickets?", a: "Customers mainly ask when they feel uninformed. A clear delay message with a new estimate prevents many repeat contacts." },
      { q: "Which shipments do you watch?", a: "Delayed, exception, stuck, returned-to-sender and delivered-but-not-received cases, based on your agreed rules." },
    ],
  },
  {
    slug: "shopify-support", title: "Shopify Support", pillar: "Support",
    short: "Store operations, product updates and customer journey fixes.",
    body: "Shopify support connected to your customer service, so repeat ticket causes get fixed at the source.",
    bullets: ["Product and order updates", "Checkout and policy checks", "App and workflow support"],
    outcome: "Store issues get fixed at the source instead of becoming repeat tickets.",
    result: "Support connected to store operations",
    audience: "Shopify brands that need reliable store operations beside customer support",
    deliverables: ["Product, collection and order updates", "Checkout, shipping and policy checks", "App and workflow support", "Ticket-driver fixes with the CX team"],
    process: ["Audit store, policies and repeat ticket causes", "Prioritize quick customer-journey fixes", "Pilot updates with approval rules", "Report fixes and remaining friction weekly"],
    tools: ["Shopify", "Zendesk", "17TRACK", "Google Sheets"],
    faqs: [
      { q: "Is this Shopify development or support?", a: "It is store operations support connected to CX. Larger custom development is covered by Development & Automation." },
      { q: "Can you update products and policies?", a: "Yes, with your approval rules for pricing, product content, shipping, returns and refund policy pages." },
    ],
  },
  {
    slug: "b2b-lead-generation", title: "B2B Lead Generation", pillar: "Grow",
    short: "Verified prospect lists and LinkedIn outreach.",
    body: "Targeted B2B prospect research with verified emails, LinkedIn URLs, company details and outreach support.",
    bullets: ["ICP prospect lists", "Email verification", "LinkedIn outreach support"],
    outcome: "Sales-ready prospects your team can contact with confidence.",
    result: "202+ jobs delivered · 100% Job Success",
    audience: "B2B SaaS, agencies and service companies that need verified decision-makers",
    deliverables: ["ICP prospect research", "Verified business emails", "LinkedIn URLs and company context", "CRM-ready lists and outreach support"],
    process: ["Define ICP, geography and decision-maker titles", "Build a small sample list for approval", "Verify, deduplicate and enrich contacts", "Deliver CRM-ready data with clear fields"],
    tools: ["LinkedIn", "Email verification", "CRM enrichment", "Google Sheets"],
    faqs: [
      { q: "Can we start with a sample list?", a: "Yes. A small sample or paid pilot lets you check ICP fit, fields and verification quality before a larger list." },
      { q: "What fields are included?", a: "Typically name, title, company, website, LinkedIn URL, verified email, location and relevant company context." },
    ],
  },
  {
    slug: "development-automation", title: "Development & Automation", pillar: "Build",
    short: "Node.js, JavaScript, Python and Google Apps Script automation.",
    body: "Websites, integrations, dashboards and automations that remove manual work from support and sales operations.",
    bullets: ["Node.js / JavaScript / HTML / CSS", "Python and databases", "Google Apps Script workflows"],
    outcome: "Manual reporting and copy-paste work becomes a reliable automated workflow.",
    result: "Manual hours reduced with connected tools",
    audience: "Teams losing hours to reporting, integrations and repeat operational tasks",
    deliverables: ["Node.js and JavaScript development", "HTML, CSS and database work", "Python scripts and data workflows", "Google Apps Script automations and dashboards"],
    process: ["Map the manual workflow and data sources", "Build a small working automation first", "Test with real operational data", "Document, monitor and improve monthly"],
    tools: ["Node.js", "JavaScript", "HTML & CSS", "Python", "Databases", "Google Apps Script"],
    faqs: [
      { q: "What should we automate first?", a: "Start with the report or copy-paste task your team repeats every week. It is easy to measure and usually pays back quickly." },
      { q: "Can automation connect support and sales data?", a: "Yes. We connect store, support, CRM and spreadsheet data into clear dashboards and alerts." },
    ],
  },
];
export type PackagePlan = {
  slug: string; title: string; price: string; description: string; bestFor: string;
  outcome: string; features: string[]; tools: string[]; image: string; featured?: boolean;
};
export const packages: PackagePlan[] = [
  {
    slug: "cx-starter", title: "CX Starter", price: "Custom monthly retainer",
    description: "Customer operations essentials for growing Shopify and DTC brands that need calm, consistent support without hiring in-house.",
    bestFor: "Growing Shopify / DTC brands with rising Zendesk, returns and tracking volume",
    outcome: "Customers get fast, clear answers while your team stops living in the ticket queue.",
    features: ["Zendesk Tier 1 & Tier 2 tickets", "Returns, exchanges & refund updates", "17TRACK order tracking + WISMO prevention", "Macros, escalation rules & QA checks", "Weekly ticket-driver report"],
    tools: ["Zendesk", "Shopify", "17TRACK", "Weekly reporting"],
    image: cloudinaryAssets.packageCxStarter,
  },
  {
    slug: "support-growth", title: "Support + Growth", price: "Custom monthly retainer", featured: true,
    description: "Our most popular combination: reliable customer support plus a verified B2B pipeline engine, managed as one accountable team.",
    bestFor: "Brands that need support covered and new pipeline built at the same time",
    outcome: "Happy customers today, verified prospects for tomorrow — no separate vendors to manage.",
    features: ["Everything in CX Starter", "B2B lead generation & ICP research", "Verified emails + LinkedIn URLs", "LinkedIn outreach support", "CRM enrichment & clean handover lists"],
    tools: ["Zendesk", "Shopify", "LinkedIn", "CRM enrichment"],
    image: cloudinaryAssets.packageSupportGrowth,
  },
  {
    slug: "dedicated-team", title: "Dedicated Team", price: "Custom monthly retainer",
    description: "A dedicated remote team across support, Shopify operations, development and automation — with priority coverage and one project manager.",
    bestFor: "International teams that need ongoing capacity across Support, Grow and Build",
    outcome: "One accountable team fixes repeat ticket causes, ships improvements and reports clearly every week.",
    features: ["Dedicated support specialists", "Shopify support & store operations", "Development & automation capacity", "Priority coverage & escalation ownership", "Project manager + weekly roadmap reporting"],
    tools: ["Zendesk", "Shopify", "Node.js", "Python", "Google Apps Script"],
    image: cloudinaryAssets.packageDedicatedTeam,
  },
];
export const useCases = [
  { slug: "shopify-zendesk-support", title: "Shopify Zendesk Support", category: "support", meta: "eCommerce · International", clientType: "Shopify / DTC brand", country: "International", service: "Zendesk Customer Support", result: "500+ tickets handled in 3 months", text: "Returns, refunds and tracking handled with macros, SLAs and proactive updates.", challenge: "Ticket volume across orders, returns and tracking questions needs fast, consistent answers without losing the brand voice.", solution: "A dedicated Zendesk workflow with macros, escalation rules, returns/refund checks and proactive 17TRACK updates.", results: ["500+ support tickets handled in 3 months", "Clear macros for returns, refunds and tracking", "Weekly reporting on ticket drivers"], image: "" },
  { slug: "verified-prospect-lists", title: "Verified B2B Prospect Lists", category: "grow", meta: "B2B SaaS · Lead generation", clientType: "B2B SaaS / services", country: "International", service: "B2B Lead Generation", result: "202+ jobs delivered", text: "ICP research, verified contacts and outreach-ready lists for sales teams.", challenge: "Sales teams need decision-makers who match the ICP, not unclean spreadsheets that bounce or waste outreach.", solution: "ICP-first prospect research with verified emails, LinkedIn URLs, company context and CRM-ready formatting.", results: ["Verified, outreach-ready prospect data", "LinkedIn URLs and company context included", "Part of 202+ jobs delivered with 100% Job Success"], image: "" },
  { slug: "automation-operations", title: "Automation for Operations", category: "build", meta: "Shopify · Google Apps Script", clientType: "eCommerce operations", country: "International", service: "Development & Automation", result: "Manual hours reduced", text: "Reporting and workflow automation connecting support, sales and store data.", challenge: "Manual reporting and copy-paste workflows slow support and sales teams and create avoidable errors.", solution: "Node.js, Python and Google Apps Script automations connecting store, support and sales data into clear reports.", results: ["Manual reporting work reduced", "Support and sales data connected", "Repeat tasks automated with clear ownership"], image: "" },
];
// Original verified client testimonials supplied by MATIG (Upwork, Feb 2021–Sep 2022).
// Order = homepage best three first (Kelsey, Lucas, Marcin), then Steve on /testimonials.
export const testimonials = [
  { quote: "I hire Komal's company to work on a project for my company. The are currently doing an amazing job, they are very receptive with new instructions and are quick to solve problems. They have generated thousands of leads for my company, and we were so please with their work we have hired more people from her team to join the project.", name: "Kelsey D.", role: "Intern", service: "Lead list of Healthcare Providers", date: "Mar 2021", verified: true, rating: 5, image: "" },
  { quote: "Komal and I have worked together on list building. We've worked together repeatedly over the last several months. I keep returning for her assistance because she is dependable, extremely fast, trust worthy, fairly priced, and always ready for more. I will continue working with Komal into the future.", name: "Lucas F.", role: "Founder", service: "Web Scraping", date: "Sep 2022", verified: true, rating: 5, image: "" },
  { quote: "I hired Komal for many Lead Generation jobs. I'm working with already for a long time. She is punctual, accurate and honest (always warned when a delay could happen). I totally recommend her, a true expert on Lead Generation.", name: "Marcin U.", role: "Sales Development Team Lead", service: "Lead Generation", date: "Feb 2021", verified: true, rating: 5, image: "" },
  { quote: "I really appreciated working with Komal. I was not the easiest person to work with this time around because I came to the table a little disorganized but Komal's professionalism and patience were stellar and led to a resolution that I was very pleased with. I would be delighted to work with Komal and her team again on future projects related to lead generation via Facebook ads.", name: "Steve R.", role: "Owner", service: "Facebook Ads Lead Generation", date: "May 2021", verified: true, rating: 5, image: "" },
];
export type BlogPost = {
  slug: string; title: string; category: string; pillar: "support" | "grow" | "build";
  excerpt: string; body: string; image: string; author: string; authorRole: string;
  date: string; readTime: string; tags: string[]; seoTitle?: string; seoDescription?: string;
  faqs?: { q: string; a: string }[];
};
// Quality SEO articles only. New article every 15 days (or sooner on request):
// add in Admin → Blog Posts with pillar category, author, read time, cover
// graphic (Cloudinary Matig/blog), SEO fields and substantive body copy.
export const posts: BlogPost[] = [
  {
    slug: "reduce-where-is-my-order-tickets",
    title: "How Shopify Brands Reduce “Where Is My Order?” Tickets",
    category: "Customer Support", pillar: "support",
    excerpt: "Use 17TRACK proactively, set delivery expectations early and message customers before they open a Zendesk ticket.",
    image: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/blog-wismo-tracking.png",
    author: "Muhammad Mehboob", authorRole: "Project Manager · Business Automation Expert",
    date: "2026-12-25", readTime: "6 min read",
    tags: ["Shopify support", "17TRACK", "Zendesk", "WISMO"],
    seoTitle: "How Shopify Brands Reduce WISMO Tickets with 17TRACK",
    seoDescription: "Reduce Where Is My Order tickets with proactive 17TRACK monitoring, clear delivery expectations and Zendesk macros for Shopify brands.",
    faqs: [
      { q: "What causes most Where Is My Order tickets?", a: "Unclear delivery expectations, tracking that has not moved, and silence after a delay. Customers usually ask because they feel uninformed, not because the parcel is truly lost." },
      { q: "How does 17TRACK help reduce support tickets?", a: "17TRACK brings carrier events into one view so your team can spot delays and exceptions early and message customers proactively with a new estimate." },
      { q: "Can MATIG handle WISMO tickets in Zendesk?", a: "Yes. MATIG monitors tracking, sends proactive updates and answers tracking tickets in Zendesk with agreed macros and escalation rules." },
    ],
    body: `Most “Where is my order?” tickets are not really about a lost parcel. They are about uncertainty. A customer paid, received a tracking number, watched it sit still for two days, and heard nothing. Opening a ticket is the only way to get a human answer. Fix the uncertainty and a large share of these tickets never get created.

This guide shows the workflow MATIG uses for [order tracking with 17TRACK](/services/order-tracking-17track) alongside [Zendesk customer support](/services/zendesk-customer-support) for Shopify and DTC brands.

## Set the delivery expectation before checkout ends

The cheapest WISMO ticket is the one prevented on the product page. Show a realistic delivery window, name the carrier or shipping method where you can, and repeat the estimate in the order confirmation email. If international orders take longer, say so plainly by region instead of hiding behind one optimistic range.

- Put the delivery estimate on the product page, cart and checkout.
- Send an order confirmation that restates the estimate and what happens next.
- Send a separate dispatch email the moment the parcel actually moves, with the tracking link.

Customers forgive a slow parcel far more easily than a silent one. A clear promise, kept or updated early, is the foundation of calm support.

## Monitor exceptions daily with 17TRACK

Tracking pages only help customers who go looking. Your team should look first. With [17TRACK](https://www.17track.net/en) connected to your order flow, check exceptions every day: parcels with no movement, customs holds, failed delivery attempts, returned-to-sender shipments and delivered-but-not-received cases.

Agree simple thresholds with your support team. For example, no scan movement beyond your normal carrier window triggers a proactive message, and a returned-to-sender event triggers a reship-or-refund conversation the same day. The exact thresholds depend on your carriers and regions, so write them down instead of leaving them to whoever is on shift.

## Message the customer before they ask

A proactive delay message needs four things: acknowledgement, reason in plain language, a new estimate, and a clear next step. Keep it short and human. “Your parcel is delayed at the regional hub. We now expect delivery by Thursday. If it has not arrived by then, reply to this email and we will reship or refund.” That single message prevents the ticket, the follow-up ticket and the angry review.

Connect these updates to Zendesk macros so agents send consistent answers in one click, personalised with the order number, carrier status and new date. Macros should cover dispatch confirmation, delay, customs hold, failed delivery, delivered-not-received and lost-parcel resolution.

## Connect tracking to returns and refunds

Tracking problems often become [returns and refunds](/services/returns-refunds-management) problems. A parcel returned to sender, refused at the door or lost in transit needs a fast, clear choice: reship, exchange or refund, with the timeline stated up front. Silence at this stage is what turns a delivery issue into a chargeback.

Your weekly support report should separate WISMO volume by cause: no movement, customs, wrong address, carrier delay, delivered-not-received. That breakdown tells you whether the fix is a carrier change, clearer checkout copy, better address validation or simply earlier customer messages.

## A simple weekly WISMO checklist

- Review 17TRACK exceptions and message affected customers proactively.
- Check Zendesk macros still match current carriers, regions and policies.
- Count WISMO tickets by cause and compare with last week.
- Fix one root cause: a policy page, an email template, a carrier setting.
- Report ticket drivers and actions taken, not just tickets closed.

## Start small, then scale the team

You do not need a large support department to run this workflow. Start with a [free CX audit](/contact?type=cx_audit) of your ticket types and tracking messages, then a small paid pilot on live tickets. MATIG handles Zendesk queues, returns, refunds and 17TRACK monitoring as one accountable team — see our [packages](/packages) and [use cases](/use-cases) for how the model works.`,
  },
  {
    slug: "returns-process-customers-trust",
    title: "A Simple Returns Process Customers Trust",
    category: "Returns & Refunds", pillar: "support",
    excerpt: "Clear policy, fast eligibility checks and refund status updates protect reviews, repeat sales and your chargeback rate.",
    image: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/blog-returns-trust.png",
    author: "Muhammad Mehboob", authorRole: "Project Manager · Business Automation Expert",
    date: "2026-12-25", readTime: "6 min read",
    tags: ["Returns", "Refunds", "Shopify", "Zendesk"],
    seoTitle: "A Simple Returns and Refunds Process Customers Trust",
    seoDescription: "Build a Shopify returns and refunds process customers trust: clear policy, fast eligibility checks, status updates and chargeback prevention.",
    faqs: [
      { q: "What should a returns policy page include?", a: "The return window, condition rules, who pays return shipping, how exchanges work, and exactly when and how refunds are paid." },
      { q: "How fast should return requests be answered?", a: "Acknowledge every request quickly, ideally the same business day, with eligibility, next steps and the refund timeline stated clearly." },
      { q: "Can MATIG manage returns and refunds for our store?", a: "Yes. MATIG supports eligibility checks, exchange and refund updates, carrier follow-up and customer communication in Zendesk and Shopify." },
    ],
    body: `Returns are where trust is won or lost. A customer who had a smooth return will buy again and tell friends. A customer who waited a week for a reply, then chased a refund with no date attached, leaves a review and possibly a chargeback. The process does not need to be complicated — it needs to be clear, fast and communicated at every step.

This is the approach behind MATIG [returns and refunds management](/services/returns-refunds-management) for Shopify and DTC brands.

## Publish a policy customers can actually find

Put the return window, condition rules, return shipping responsibility, exchange options and refund timeline on one plain-language page, linked from the footer, product pages and order emails. If final-sale items, hygiene products or international orders have different rules, state them before purchase, not after a dispute starts.

Vague policies create tickets. Every unanswered question on the policy page becomes a Zendesk conversation, so treat the page as part of your support team.

## Acknowledge fast, decide eligibility faster

Every return request deserves a quick acknowledgement with three facts: whether the item is eligible, exactly how to send it back, and what happens after it arrives. Eligibility checks should follow written rules — order date, condition, category — so customers get consistent answers whoever replies.

Use [Zendesk macros](/services/zendesk-customer-support) for the common paths: eligible return, exchange, damaged item, wrong item, outside window, and refund already processed. Macros keep tone consistent while agents personalise the order details.

## Communicate at every status change

Customers chase refunds when they cannot see progress. Send a short update at each step:

- Return approved, with label or drop-off instructions.
- Parcel received and checked.
- Refund approved, with amount and payment method.
- Refund sent, with the bank timeline you honestly expect.

That last point matters. “Refund processed” without a date invites a follow-up ticket two days later. “Refund sent today; your bank may take several business days to show it” closes the loop.

## Prevent chargebacks with speed and clarity

Chargebacks usually follow silence, not refusal. A customer who cannot get an answer asks their bank instead. Fast acknowledgement, a visible timeline and proactive delay messages remove the reason to dispute. When a refund genuinely cannot be issued, explain why, cite the policy the customer saw, and offer the best available alternative such as exchange or store credit where appropriate.

Track return reasons weekly. A spike in “wrong size” or “damaged” is product and packaging feedback, not just support volume. Share it with whoever owns the store so the cause gets fixed — our [Shopify support](/services/shopify-support) work connects ticket drivers to store fixes.

## Measure the process, not just the queue

Report returns requested, approved, received and refunded, plus average time from request to refund and the top return reasons. Those numbers show whether the process is healthy and where customers wait longest. Review them beside ticket volume in your weekly support report.

## Start with an audit of your current flow

If returns create reviews, disputes or repeat tickets, start with a [free CX audit](/contact?type=cx_audit). MATIG reviews your policy page, macros and refund timeline, then runs a small paid pilot on live requests before any monthly commitment. See [packages](/packages) and [client proof](/testimonials) for how engagements start.`,
  },
  {
    slug: "verified-b2b-prospect-list",
    title: "How to Build a Verified B2B Prospect List",
    category: "Lead Generation", pillar: "grow",
    excerpt: "Start with a tight ICP, verify every email and deliver outreach-ready data your sales team can trust.",
    image: "https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/blog-verified-prospect-list.png",
    author: "Muhammad Mehboob", authorRole: "Project Manager · Business Automation Expert",
    date: "2026-12-25", readTime: "6 min read",
    tags: ["Lead generation", "B2B", "LinkedIn outreach", "CRM"],
    seoTitle: "How to Build a Verified B2B Prospect List That Converts",
    seoDescription: "Build a verified B2B prospect list: define your ICP, research decision-makers, verify emails, deduplicate against your CRM and deliver outreach-ready data.",
    faqs: [
      { q: "What fields should a B2B prospect list include?", a: "Name, job title, company, website, LinkedIn URL, verified business email, location and relevant company context for personalised outreach." },
      { q: "Why does email verification matter?", a: "Unverified emails bounce, damage sender reputation and waste outreach. Verification keeps campaigns deliverable and data trustworthy." },
      { q: "Can we start with a sample list?", a: "Yes. MATIG recommends a small sample or paid pilot so you can check ICP fit, fields and verification quality before a larger list." },
    ],
    body: `A prospect list is only as good as its worst data. Bounced emails damage sender reputation, wrong titles waste outreach, and duplicates make your CRM look careless. A verified list costs a little more effort up front and saves weeks of cleanup later. Here is the process MATIG uses for [B2B lead generation](/services/b2b-lead-generation).

## Start with a tight ICP, not a big number

Define industry, company size, geography, technology or business model, and the exact decision-maker titles you sell to. “Marketing managers in SaaS” is a starting point; “Heads of Growth at B2B SaaS companies with 20–200 staff in the UK and USA” is a list you can actually build and judge.

Write down exclusions too: competitors, existing customers, companies too small to buy, regions you cannot serve. Exclusions protect outreach quality as much as inclusions do.

## Research decision-makers, then enrich

Find the people who own the problem you solve, not just anyone with a senior title. For each prospect capture name, title, company, website, LinkedIn URL, location and one line of company context — a recent hire, a product launch, a market they serve. That context is what makes first outreach feel researched instead of sprayed.

LinkedIn is the natural source for role and company verification, and a [LinkedIn outreach](/services/b2b-lead-generation) motion works best when the list and the message are built together.

## Verify every email before delivery

Run every address through verification and remove hard bounces, role accounts you do not want, and catch-all addresses your sending setup cannot handle safely. A smaller list that delivers beats a larger list that burns your domain. Keep verification status in the file so your team can see exactly what was checked.

## Deduplicate against your CRM

Check the list against existing customers, open opportunities, unsubscribes and previous campaigns before delivery. Duplicates are not a small annoyance — emailing a current customer a cold pitch damages the relationship. Deliver the file CRM-ready: consistent columns, clean company names, no merged cells, one prospect per row.

## Judge quality with a sample first

Before ordering a large list, approve a small sample. Check ICP fit, title accuracy, field completeness and verification results. If the sample is right, scale with confidence; if it is off, fix the brief while it is still cheap. MATIG starts most engagements this way, alongside a small paid pilot — see [packages](/packages) and [use cases](/use-cases).

## Keep the list alive

Prospect data decays as people change jobs. Refresh priority accounts regularly, remove bounces after every campaign, and feed replies and meetings back into your ICP definition. Over time the list becomes a pipeline asset instead of a one-off spreadsheet. Automation can help here too — our [development and automation](/services/development-automation) team connects CRM, spreadsheet and outreach data so updates stop depending on copy-paste.

## Get a sample list for your ICP

Tell us your ideal customer and we will recommend a starting scope. Start with a [free audit](/contact?type=cx_audit) or read [verified client testimonials](/testimonials) from lead generation engagements, then begin with a sample you can judge before committing.`,
  },
];
export const team = [
  { name: "Komal Bilal", role: "CEO & Founder", image: cloudinaryAssets.komalBilal, linkedin: "https://www.linkedin.com/in/komal-bilal-2368211bb/", email: "komal@matigtechnologix.online" },
  { name: "Hafiz Tajwer Kamran", role: "Co-Founder", image: cloudinaryAssets.hafizTajwerKamran, linkedin: "https://www.linkedin.com/in/hafiz-tajwer-kamran-3ba1a1411/", email: "" },
  { name: "Muhammad Saqib Sajjad", role: "Managing Partner", image: cloudinaryAssets.muhammadSaqibSajjad, linkedin: "https://www.linkedin.com/in/chmsaqibsajjad/", email: "saqib@matigtechnologix.online" },
  { name: "Rao Shahzaib", role: "Assistant Manager", image: cloudinaryAssets.raoShahzaib, linkedin: "", email: "" },
  { name: "Muhammad Mehboob", role: "Project Manager · Business Automation Expert", image: cloudinaryAssets.muhammadMehboob, linkedin: "https://www.linkedin.com/in/muhammadmehboob-matig-technologix-projectmanager/", email: "mehboob@matigtechnologix.online" },
];
export const faqs = [
  { q: "What is MATIG Technologix's main service?", a: "Customer service for Shopify and DTC brands via Zendesk, including returns, refunds and 17TRACK order tracking, plus lead generation and development/automation." },
  { q: "Which countries do you support?", a: "We work with international clients, especially in the USA, UK, Australia, Canada, Europe and UAE, with remote coverage aligned to client business hours." },
  { q: "Can we start with a trial?", a: "Yes. We recommend a small paid trial or pilot so you can see real work, response quality and reporting before a monthly retainer." },
  { q: "How do contact messages get handled?", a: "Website form messages are saved to Supabase and handled from the MATIG admin panel inbox with status, priority and assignment." },
];

export const businessEmails = [
  { label: "General inquiries", name: "MATIG Technologix", role: "Support · Grow · Build", email: "hello@matigtechnologix.online", image: cloudinaryAssets.logo, imageAlt: "MATIG Technologix logo", imageKind: "logo", subject: "New inquiry for MATIG Technologix", note: "Best for new projects, audits and partnerships." },
  { label: "CEO & Founder", name: "Komal Bilal", role: "CEO & Founder", email: "komal@matigtechnologix.online", image: cloudinaryAssets.komalBilal, imageAlt: "Komal Bilal, CEO and Founder of MATIG Technologix", imageKind: "photo", subject: "Business inquiry — Komal Bilal, MATIG Technologix", note: "Company, partnership and leadership inquiries." },
  { label: "Managing Partner", name: "Muhammad Saqib Sajjad", role: "Managing Partner", email: "saqib@matigtechnologix.online", image: cloudinaryAssets.muhammadSaqibSajjad, imageAlt: "Muhammad Saqib Sajjad, Managing Partner at MATIG Technologix", imageKind: "photo", subject: "Business inquiry — Muhammad Saqib Sajjad, MATIG Technologix", note: "Business development and client partnerships." },
  { label: "Project Manager", name: "Muhammad Mehboob", role: "Project Manager", email: "mehboob@matigtechnologix.online", image: cloudinaryAssets.muhammadMehboob, imageAlt: "Muhammad Mehboob, Project Manager at MATIG Technologix", imageKind: "photo", subject: "Project inquiry — Muhammad Mehboob, MATIG Technologix", note: "Project delivery, pilots and ongoing team setup." },
];
export const mailto = (email: string, subject = "New inquiry for MATIG Technologix") => `mailto:${email}?subject=${encodeURIComponent(subject)}`;
