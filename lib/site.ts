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
export const posts = [
  { slug: "reduce-where-is-my-order-tickets", title: "How Shopify Brands Reduce “Where Is My Order?” Tickets", category: "Customer Support", excerpt: "Use 17TRACK proactively, set delivery expectations and message customers before they open a ticket.", body: "Most WISMO tickets are preventable. Confirm dispatch clearly, share tracking early, monitor exceptions daily, and send a proactive delay message with a new delivery estimate. Connect tracking status to Zendesk macros so agents answer in one click." },
  { slug: "returns-process-customers-trust", title: "A Simple Returns Process Customers Trust", category: "Returns & Refunds", excerpt: "Clear policy, fast eligibility checks and refund status updates protect reviews and repeat sales.", body: "Publish the return window, condition rules and refund timeline where customers can find them. Acknowledge every return request quickly, confirm receipt, and message the refund date. Small updates prevent chargebacks." },
  { slug: "verified-b2b-prospect-list", title: "How to Build a Verified B2B Prospect List", category: "Lead Generation", excerpt: "Start with a tight ICP, verify every email and deliver outreach-ready data.", body: "Define industry, company size, geography and decision-maker titles first. Verify emails, deduplicate against your CRM, and include LinkedIn URLs and company context so outreach can be personal." },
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
