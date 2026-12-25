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
export type Service = { slug: string; title: string; pillar: string; short: string; body: string; bullets: string[] };
export const services: Service[] = [
  { slug: "zendesk-customer-support", title: "Zendesk Customer Support", pillar: "Support", short: "Dedicated Zendesk agents for Shopify and DTC brands.", body: "We handle customer tickets with clear macros, SLAs, escalation rules and weekly reporting so your customers get fast, consistent answers.", bullets: ["Tier 1 & Tier 2 ticket handling","Macros and help-center workflows","CSAT and first-response reporting"] },
  { slug: "returns-refunds-management", title: "Returns & Refunds Management", pillar: "Support", short: "Returns helper, exchanges and refund processing support.", body: "A simple returns process customers trust, with policy checks, carrier updates and refund status communication.", bullets: ["Return eligibility checks","Exchange and refund updates","Chargeback-prevention communication"] },
  { slug: "order-tracking-17track", title: "Order Tracking with 17TRACK", pillar: "Support", short: "Reduce “Where is my order?” tickets proactively.", body: "We monitor tracking, message customers before they ask, and resolve delayed, lost or exception shipments.", bullets: ["17TRACK monitoring","Proactive delay messages","WISMO ticket reduction"] },
  { slug: "shopify-support", title: "Shopify Support", pillar: "Support", short: "Store operations, product updates and customer journey fixes.", body: "Shopify support connected to your customer service, so repeat ticket causes get fixed at the source.", bullets: ["Product and order updates","Checkout and policy checks","App and workflow support"] },
  { slug: "b2b-lead-generation", title: "B2B Lead Generation", pillar: "Grow", short: "Verified prospect lists and LinkedIn outreach.", body: "Targeted B2B prospect research with verified emails, LinkedIn URLs, company details and outreach support.", bullets: ["ICP prospect lists","Email verification","LinkedIn outreach support"] },
  { slug: "development-automation", title: "Development & Automation", pillar: "Build", short: "Node.js, JavaScript, Python and Google Apps Script automation.", body: "Websites, integrations, dashboards and automations that remove manual work from support and sales operations.", bullets: ["Node.js / JavaScript / HTML / CSS","Python and databases","Google Apps Script workflows"] },
];
export const packages = [
  { title: "CX Starter", price: "Monthly retainer", features: ["Zendesk tickets","Returns & refunds","17TRACK order tracking","Weekly report"] },
  { title: "Support + Growth", price: "Most popular", features: ["Everything in CX Starter","Lead generation","LinkedIn outreach","CRM enrichment"] },
  { title: "Dedicated Team", price: "Custom", features: ["Support specialists","Shopify support","Development & automation","Priority coverage"] },
];
export const useCases = [
  { slug: "shopify-zendesk-support", title: "Shopify Zendesk Support", category: "support", meta: "eCommerce · International", clientType: "Shopify / DTC brand", country: "International", service: "Zendesk Customer Support", result: "500+ tickets handled in 3 months", text: "Returns, refunds and tracking handled with macros, SLAs and proactive updates.", challenge: "Ticket volume across orders, returns and tracking questions needs fast, consistent answers without losing the brand voice.", solution: "A dedicated Zendesk workflow with macros, escalation rules, returns/refund checks and proactive 17TRACK updates.", results: ["500+ support tickets handled in 3 months", "Clear macros for returns, refunds and tracking", "Weekly reporting on ticket drivers"], image: "" },
  { slug: "verified-prospect-lists", title: "Verified B2B Prospect Lists", category: "grow", meta: "B2B SaaS · Lead generation", clientType: "B2B SaaS / services", country: "International", service: "B2B Lead Generation", result: "202+ jobs delivered", text: "ICP research, verified contacts and outreach-ready lists for sales teams.", challenge: "Sales teams need decision-makers who match the ICP, not unclean spreadsheets that bounce or waste outreach.", solution: "ICP-first prospect research with verified emails, LinkedIn URLs, company context and CRM-ready formatting.", results: ["Verified, outreach-ready prospect data", "LinkedIn URLs and company context included", "Part of 202+ jobs delivered with 100% Job Success"], image: "" },
  { slug: "automation-operations", title: "Automation for Operations", category: "build", meta: "Shopify · Google Apps Script", clientType: "eCommerce operations", country: "International", service: "Development & Automation", result: "Manual hours reduced", text: "Reporting and workflow automation connecting support, sales and store data.", challenge: "Manual reporting and copy-paste workflows slow support and sales teams and create avoidable errors.", solution: "Node.js, Python and Google Apps Script automations connecting store, support and sales data into clear reports.", results: ["Manual reporting work reduced", "Support and sales data connected", "Repeat tasks automated with clear ownership"], image: "" },
];
export const testimonials = [
  { quote: "Reliable communication, fast turnaround and work delivered exactly as briefed.", name: "Upwork Client", role: "Lead Generation", service: "Lead Generation", rating: 5 },
  { quote: "A support partner that understands Shopify customers, returns and refunds.", name: "eCommerce Client", role: "Customer Support", service: "Customer Support", rating: 5 },
  { quote: "Professional team, clear reporting and consistent quality across projects.", name: "International Client", role: "Ongoing Partnership", service: "Ongoing Partnership", rating: 5 },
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
