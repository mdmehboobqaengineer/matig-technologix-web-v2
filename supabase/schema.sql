-- MATIG Technologix Web v2 Supabase schema
-- Run in Supabase SQL Editor for the new/existing project.
-- Public: read published content + insert contact/newsletter only.
-- Admin: authenticated users listed in admin_users can manage content/leads.

create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  role text not null default 'admin' check (role in ('owner','admin','editor')),
  created_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  id int primary key default 1 check (id = 1),
  site_name text not null default 'MATIG Technologix',
  tagline text,
  logo_cloudinary_public_id text,
  logo_url text,
  contact_email text,
  whatsapp_number text,
  booking_url text,
  linkedin_url text,
  upwork_url text,
  facebook_url text,
  updated_at timestamptz not null default now()
);

create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  cloudinary_public_id text not null unique,
  secure_url text not null,
  alt_text text,
  folder text,
  width int,
  height int,
  created_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  pillar text check (pillar in ('support','grow','build')),
  short_description text,
  body text,
  image_url text,
  cloudinary_public_id text,
  status text not null default 'draft' check (status in ('draft','published')),
  sort_order int not null default 0,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.packages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  price_label text,
  description text,
  best_for text,
  outcome text,
  features jsonb not null default '[]'::jsonb,
  tools jsonb not null default '[]'::jsonb,
  image_url text,
  cloudinary_public_id text,
  seo_title text,
  seo_description text,
  status text not null default 'draft' check (status in ('draft','published')),
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.use_cases (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  client_type text,
  country text,
  service text,
  challenge text,
  solution text,
  results jsonb not null default '[]'::jsonb,
  image_url text,
  cloudinary_public_id text,
  status text not null default 'draft' check (status in ('draft','published')),
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  client_role text,
  company text,
  country text,
  service text,
  testimonial_date text,
  verified boolean not null default false,
  quote text not null,
  rating int check (rating between 1 and 5),
  image_url text,
  cloudinary_public_id text,
  status text not null default 'draft' check (status in ('draft','published')),
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text,
  body text,
  category text,
  cover_image_url text,
  cloudinary_public_id text,
  status text not null default 'draft' check (status in ('draft','published')),
  published_at timestamptz,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  bio text,
  email text,
  linkedin_url text,
  image_url text,
  cloudinary_public_id text,
  status text not null default 'draft' check (status in ('draft','published')),
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  type text not null default 'contact' check (type in ('contact','free_sample','cx_audit','book_call','package')),
  name text not null,
  email text not null,
  company text,
  website text,
  country text,
  service text,
  package text check (package in ('cx-starter','support-growth','dedicated-team')),
  budget text check (budget in ('under-500','500-1000','1000-2500','2500-5000','5000-plus','not-sure','Under $500/mo','$500-$1,000/mo','$1,000-$2,500/mo','$2,500-$5,000/mo','$5,000+/mo','Not sure yet')),
  budget_note text,
  message text not null,
  source_page text,
  status text not null default 'new' check (status in ('new','in_progress','replied','won','lost','spam')),
  priority text not null default 'medium' check (priority in ('low','medium','high')),
  assigned_to uuid references auth.users(id),
  internal_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  source_page text,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
alter table public.site_settings enable row level security;
alter table public.media_assets enable row level security;
alter table public.services enable row level security;
alter table public.packages enable row level security;
alter table public.use_cases enable row level security;
alter table public.testimonials enable row level security;
alter table public.blog_posts enable row level security;
alter table public.team_members enable row level security;
alter table public.contact_messages enable row level security;
alter table public.newsletter_subscribers enable row level security;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid());
$$;

-- Public read published content
drop policy if exists "public read settings" on public.site_settings;
create policy "public read settings" on public.site_settings for select using (true);
drop policy if exists "public read published services" on public.services;
create policy "public read published services" on public.services for select using (status = 'published');
drop policy if exists "public read published packages" on public.packages;
create policy "public read published packages" on public.packages for select using (status = 'published');
drop policy if exists "public read published use cases" on public.use_cases;
create policy "public read published use cases" on public.use_cases for select using (status = 'published');
drop policy if exists "public read published testimonials" on public.testimonials;
create policy "public read published testimonials" on public.testimonials for select using (status = 'published');
drop policy if exists "public read published blogs" on public.blog_posts;
create policy "public read published blogs" on public.blog_posts for select using (status = 'published');
drop policy if exists "public read published team" on public.team_members;
create policy "public read published team" on public.team_members for select using (status = 'published');

-- Public insert forms only
drop policy if exists "public insert contact" on public.contact_messages;
create policy "public insert contact" on public.contact_messages for insert with check (true);
drop policy if exists "public insert newsletter" on public.newsletter_subscribers;
create policy "public insert newsletter" on public.newsletter_subscribers for insert with check (true);

-- Admin full access
drop policy if exists "admin all settings" on public.site_settings;
create policy "admin all settings" on public.site_settings for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admin all media" on public.media_assets;
create policy "admin all media" on public.media_assets for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admin all services" on public.services;
create policy "admin all services" on public.services for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admin all packages" on public.packages;
create policy "admin all packages" on public.packages for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admin all use cases" on public.use_cases;
create policy "admin all use cases" on public.use_cases for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admin all testimonials" on public.testimonials;
create policy "admin all testimonials" on public.testimonials for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admin all blogs" on public.blog_posts;
create policy "admin all blogs" on public.blog_posts for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admin all team" on public.team_members;
create policy "admin all team" on public.team_members for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admin all contact" on public.contact_messages;
create policy "admin all contact" on public.contact_messages for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admin all newsletter" on public.newsletter_subscribers;
create policy "admin all newsletter" on public.newsletter_subscribers for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admin read admin users" on public.admin_users;
create policy "admin read admin users" on public.admin_users for select using (public.is_admin());

-- ===== Web v2 admin CMS additions (additive; safe to re-run) =====
alter table public.services add column if not exists bullets jsonb not null default '[]'::jsonb;
alter table public.packages add column if not exists best_for text;
alter table public.packages add column if not exists outcome text;
alter table public.packages add column if not exists tools jsonb not null default '[]'::jsonb;
alter table public.packages add column if not exists image_url text;
alter table public.packages add column if not exists cloudinary_public_id text;
alter table public.packages add column if not exists seo_title text;
alter table public.packages add column if not exists seo_description text;
alter table public.use_cases add column if not exists meta text;
alter table public.use_cases add column if not exists result text;
alter table public.use_cases add column if not exists summary text;
alter table public.use_cases add column if not exists category text check (category in ('support','grow','build'));
alter table public.use_cases add column if not exists seo_title text;
alter table public.use_cases add column if not exists seo_description text;
alter table public.site_settings add column if not exists team_image_url text;
alter table public.site_settings add column if not exists hero_eyebrow text;
alter table public.site_settings add column if not exists hero_title text;
alter table public.site_settings add column if not exists hero_text text;
alter table public.site_settings add column if not exists proof jsonb not null default '[]'::jsonb;
alter table public.site_settings add column if not exists seo_title text;
alter table public.site_settings add column if not exists seo_description text;

-- Contact package auto-select + budget section (additive; safe to re-run).
-- Parent DB run required after deploy so admin can filter package/budget.
alter table public.contact_messages add column if not exists package text;
alter table public.contact_messages add column if not exists budget text;
alter table public.contact_messages add column if not exists budget_note text;
do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'contact_messages_package_check') then
    alter table public.contact_messages
      add constraint contact_messages_package_check
      check (package is null or package in ('cx-starter','support-growth','dedicated-team'));
  end if;
  alter table public.contact_messages drop constraint if exists contact_messages_budget_check;
  alter table public.contact_messages
    add constraint contact_messages_budget_check
    check (budget is null or budget in ('under-500','500-1000','1000-2500','2500-5000','5000-plus','not-sure','under-1000','Under $500/mo','$500-$1,000/mo','$1,000-$2,500/mo','$2,500-$5,000/mo','$5,000+/mo','Not sure yet'));
end $$;
create index if not exists contact_messages_package_idx on public.contact_messages(package);
create index if not exists contact_messages_budget_idx on public.contact_messages(budget);
create index if not exists contact_messages_status_created_idx on public.contact_messages(status, created_at desc);

create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  status text not null default 'draft' check (status in ('draft','published')),
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.faqs enable row level security;
drop policy if exists "public read published faqs" on public.faqs;
create policy "public read published faqs" on public.faqs for select using (status = 'published');
drop policy if exists "admin all faqs" on public.faqs;
create policy "admin all faqs" on public.faqs for all using (public.is_admin()) with check (public.is_admin());
-- An authenticated admin must be able to read their own admin_users row to verify access.
drop policy if exists "self read admin user" on public.admin_users;
create policy "self read admin user" on public.admin_users for select using (user_id = auth.uid());

-- Seed: site settings
insert into public.site_settings (id,site_name,tagline,logo_url,logo_cloudinary_public_id,team_image_url,contact_email,booking_url,linkedin_url,upwork_url,facebook_url,hero_eyebrow,hero_title,hero_text,proof,seo_title,seo_description)
values (1,'MATIG Technologix','eCommerce Customer Operations & Technology Team','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_400/v1798199450/matig-logo.png','matig-logo','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1400/v1798199495/matig-team.webp','hello@matigtechnologix.online','/contact?type=book_call','https://www.linkedin.com/company/matigtechnologix','https://www.upwork.com/agencies/1326827692116914176/','https://www.facebook.com/matigtechnologix/','Support · Grow · Build','Your eCommerce customer operations & technology team.','We help international Shopify and DTC brands support customers on Zendesk, handle returns and refunds, reduce tracking tickets with 17TRACK, generate B2B leads, and automate operations with Node.js, Python and Google Apps Script.','[{"value":"202+","label":"Completed jobs"},{"value":"7,172","label":"Working hours"},{"value":"$60K+","label":"Earned on Upwork"},{"value":"100%","label":"Job Success"},{"value":"500+","label":"Support tickets in 3 months"}]'::jsonb,'MATIG Technologix | eCommerce Customer Operations & Technology Team','MATIG helps Shopify brands support customers, grow sales and automate operations. 202+ jobs, 100% Job Success.')
on conflict (id) do nothing;

-- Seed: services
insert into public.services (slug,title,pillar,short_description,body,bullets,status,sort_order,seo_title,seo_description) values
('zendesk-customer-support','Zendesk Customer Support','support','Dedicated Zendesk agents for Shopify and DTC brands.','We handle customer tickets with clear macros, SLAs, escalation rules and weekly reporting so your customers get fast, consistent answers.','["Tier 1 & Tier 2 ticket handling","Macros and help-center workflows","CSAT and first-response reporting"]'::jsonb,'published',1,'Zendesk Customer Support for Shopify Brands','Dedicated Zendesk customer support team for Shopify and DTC brands.'),
('returns-refunds-management','Returns & Refunds Management','support','Returns helper, exchanges and refund processing support.','A simple returns process customers trust, with policy checks, carrier updates and refund status communication.','["Return eligibility checks","Exchange and refund updates","Chargeback-prevention communication"]'::jsonb,'published',2,'Returns & Refunds Management','Returns, exchanges and refund processing support for eCommerce brands.'),
('order-tracking-17track','Order Tracking with 17TRACK','support','Reduce “Where is my order?” tickets proactively.','We monitor tracking, message customers before they ask, and resolve delayed, lost or exception shipments.','["17TRACK monitoring","Proactive delay messages","WISMO ticket reduction"]'::jsonb,'published',3,'Order Tracking with 17TRACK','Proactive 17TRACK order tracking that reduces WISMO support tickets.'),
('shopify-support','Shopify Support','support','Store operations, product updates and customer journey fixes.','Shopify support connected to your customer service, so repeat ticket causes get fixed at the source.','["Product and order updates","Checkout and policy checks","App and workflow support"]'::jsonb,'published',4,'Shopify Support Services','Shopify store operations and customer journey support.'),
('b2b-lead-generation','B2B Lead Generation','grow','Verified prospect lists and LinkedIn outreach.','Targeted B2B prospect research with verified emails, LinkedIn URLs, company details and outreach support.','["ICP prospect lists","Email verification","LinkedIn outreach support"]'::jsonb,'published',5,'B2B Lead Generation','Verified B2B prospect lists and LinkedIn outreach support.'),
('development-automation','Development & Automation','build','Node.js, JavaScript, Python and Google Apps Script automation.','Websites, integrations, dashboards and automations that remove manual work from support and sales operations.','["Node.js / JavaScript / HTML / CSS","Python and databases","Google Apps Script workflows"]'::jsonb,'published',6,'Development & Automation','Node.js, Python and Google Apps Script development and automation.')
on conflict (slug) do nothing;

insert into public.packages (slug,title,price_label,description,best_for,outcome,features,tools,image_url,cloudinary_public_id,status,sort_order,seo_title,seo_description) values
('cx-starter','CX Starter','Custom monthly retainer','Customer operations essentials for growing Shopify and DTC brands that need calm, consistent support without hiring in-house.','Growing Shopify / DTC brands with rising Zendesk, returns and tracking volume','Customers get fast, clear answers while your team stops living in the ticket queue.','["Zendesk Tier 1 & Tier 2 tickets","Returns, exchanges & refund updates","17TRACK order tracking + WISMO prevention","Macros, escalation rules & QA checks","Weekly ticket-driver report"]'::jsonb,'["Zendesk","Shopify","17TRACK","Weekly reporting"]'::jsonb,'https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/package-cx-starter.png','package-cx-starter','published',1,'CX Starter Package — Zendesk Support, Returns & Tracking','Zendesk tickets, returns, refunds and 17TRACK tracking for Shopify brands. Start with a small paid pilot.'),
('support-growth','Support + Growth','Custom monthly retainer','Our most popular combination: reliable customer support plus a verified B2B pipeline engine, managed as one accountable team.','Brands that need support covered and new pipeline built at the same time','Happy customers today, verified prospects for tomorrow — no separate vendors to manage.','["Everything in CX Starter","B2B lead generation & ICP research","Verified emails + LinkedIn URLs","LinkedIn outreach support","CRM enrichment & clean handover lists"]'::jsonb,'["Zendesk","Shopify","LinkedIn","CRM enrichment"]'::jsonb,'https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/package-support-growth.png','package-support-growth','published',2,'Support + Growth Package — CX Support + B2B Lead Generation','Zendesk customer support plus verified B2B lead generation, LinkedIn outreach and CRM enrichment.'),
('dedicated-team','Dedicated Team','Custom monthly retainer','A dedicated remote team across support, Shopify operations, development and automation — with priority coverage and one project manager.','International teams that need ongoing capacity across Support, Grow and Build','One accountable team fixes repeat ticket causes, ships improvements and reports clearly every week.','["Dedicated support specialists","Shopify support & store operations","Development & automation capacity","Priority coverage & escalation ownership","Project manager + weekly roadmap reporting"]'::jsonb,'["Zendesk","Shopify","Node.js","Python","Google Apps Script"]'::jsonb,'https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/package-dedicated-team.png','package-dedicated-team','published',3,'Dedicated Team Package — Support, Shopify & Automation','Dedicated support specialists, Shopify support, development and automation with priority coverage.')
on conflict (slug) do nothing;

-- Backfill premium package fields on existing core rows only where empty/legacy.
-- Package graphics are hosted in Cloudinary Matig/packages (bare public IDs,
-- PNG delivery); admin-uploaded image_url values are preserved below.
update public.packages set price_label='Custom monthly retainer' where slug in ('cx-starter','support-growth','dedicated-team') and (coalesce(price_label,'')='' or price_label ilike '%most popular%' or price_label in ('Monthly retainer','Custom'));
update public.packages set best_for=coalesce(nullif(best_for,''),'Growing Shopify / DTC brands with rising Zendesk, returns and tracking volume'), outcome=coalesce(nullif(outcome,''),'Customers get fast, clear answers while your team stops living in the ticket queue.'), tools=case when tools='[]'::jsonb then '["Zendesk","Shopify","17TRACK","Weekly reporting"]'::jsonb else tools end, image_url=coalesce(nullif(image_url,''),'https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/package-cx-starter.png'), cloudinary_public_id=coalesce(nullif(cloudinary_public_id,''),'package-cx-starter'), seo_title=coalesce(nullif(seo_title,''),'CX Starter Package — Zendesk Support, Returns & Tracking'), seo_description=coalesce(nullif(seo_description,''),'Zendesk tickets, returns, refunds and 17TRACK tracking for Shopify brands. Start with a small paid pilot.') where slug='cx-starter';
update public.packages set best_for=coalesce(nullif(best_for,''),'Brands that need support covered and new pipeline built at the same time'), outcome=coalesce(nullif(outcome,''),'Happy customers today, verified prospects for tomorrow — no separate vendors to manage.'), tools=case when tools='[]'::jsonb then '["Zendesk","Shopify","LinkedIn","CRM enrichment"]'::jsonb else tools end, image_url=coalesce(nullif(image_url,''),'https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/package-support-growth.png'), cloudinary_public_id=coalesce(nullif(cloudinary_public_id,''),'package-support-growth'), seo_title=coalesce(nullif(seo_title,''),'Support + Growth Package — CX Support + B2B Lead Generation'), seo_description=coalesce(nullif(seo_description,''),'Zendesk customer support plus verified B2B lead generation, LinkedIn outreach and CRM enrichment.') where slug='support-growth';
update public.packages set best_for=coalesce(nullif(best_for,''),'International teams that need ongoing capacity across Support, Grow and Build'), outcome=coalesce(nullif(outcome,''),'One accountable team fixes repeat ticket causes, ships improvements and reports clearly every week.'), tools=case when tools='[]'::jsonb then '["Zendesk","Shopify","Node.js","Python","Google Apps Script"]'::jsonb else tools end, image_url=coalesce(nullif(image_url,''),'https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/package-dedicated-team.png'), cloudinary_public_id=coalesce(nullif(cloudinary_public_id,''),'package-dedicated-team'), seo_title=coalesce(nullif(seo_title,''),'Dedicated Team Package — Support, Shopify & Automation'), seo_description=coalesce(nullif(seo_description,''),'Dedicated support specialists, Shopify support, development and automation with priority coverage.') where slug='dedicated-team';

insert into public.use_cases (slug,title,category,meta,result,summary,client_type,country,service,challenge,solution,results,image_url,cloudinary_public_id,status,sort_order,seo_title,seo_description) values
('shopify-zendesk-support','Shopify Zendesk Support','support','eCommerce · International','500+ tickets handled in 3 months','Returns, refunds and tracking handled with macros, SLAs and proactive updates.','Shopify / DTC brand','International','Zendesk Customer Support','Ticket volume across orders, returns and tracking questions needs fast, consistent answers without losing the brand voice.','A dedicated Zendesk workflow with macros, escalation rules, returns/refund checks and proactive 17TRACK updates.','["500+ support tickets handled in 3 months","Clear macros for returns, refunds and tracking","Weekly reporting on ticket drivers"]'::jsonb,'https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/Matig/use-cases/use-case-support-dashboard.png','Matig/use-cases/use-case-support-dashboard','published',1,'Shopify Zendesk Support Use Case','How MATIG handles Shopify Zendesk tickets, returns, refunds and tracking.'),
('verified-prospect-lists','Verified B2B Prospect Lists','grow','B2B SaaS · Lead generation','202+ jobs delivered','ICP research, verified contacts and outreach-ready lists for sales teams.','B2B SaaS / services','International','B2B Lead Generation','Sales teams need decision-makers who match the ICP, not unclean spreadsheets that bounce or waste outreach.','ICP-first prospect research with verified emails, LinkedIn URLs, company context and CRM-ready formatting.','["Verified, outreach-ready prospect data","LinkedIn URLs and company context included","Part of 202+ jobs delivered with 100% Job Success"]'::jsonb,'https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/Matig/use-cases/use-case-lead-growth.png','Matig/use-cases/use-case-lead-growth','published',2,'Verified B2B Prospect Lists Use Case','How MATIG builds verified B2B prospect lists for outreach.'),
('automation-operations','Automation for Operations','build','Shopify · Google Apps Script','Manual hours reduced','Reporting and workflow automation connecting support, sales and store data.','eCommerce operations','International','Development & Automation','Manual reporting and copy-paste workflows slow support and sales teams and create avoidable errors.','Node.js, Python and Google Apps Script automations connecting store, support and sales data into clear reports.','["Manual reporting work reduced","Support and sales data connected","Repeat tasks automated with clear ownership"]'::jsonb,'https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/Matig/use-cases/use-case-automation.png','Matig/use-cases/use-case-automation','published',3,'Operations Automation Use Case','How MATIG automates eCommerce support, sales and reporting workflows.')
on conflict (slug) do nothing;

-- Backfill admin-managed use-case fields on existing seed rows only where empty.
update public.use_cases set category='support', client_type=coalesce(nullif(client_type,''),'Shopify / DTC brand'), country=coalesce(nullif(country,''),'International'), service=coalesce(nullif(service,''),'Zendesk Customer Support'), challenge=coalesce(nullif(challenge,''),'Ticket volume across orders, returns and tracking questions needs fast, consistent answers without losing the brand voice.'), solution=coalesce(nullif(solution,''),'A dedicated Zendesk workflow with macros, escalation rules, returns/refund checks and proactive 17TRACK updates.'), results=case when results='[]'::jsonb then '["500+ support tickets handled in 3 months","Clear macros for returns, refunds and tracking","Weekly reporting on ticket drivers"]'::jsonb else results end, seo_title=coalesce(nullif(seo_title,''),'Shopify Zendesk Support Use Case'), seo_description=coalesce(nullif(seo_description,''),'How MATIG handles Shopify Zendesk tickets, returns, refunds and tracking.') where slug='shopify-zendesk-support';
update public.use_cases set category='grow', client_type=coalesce(nullif(client_type,''),'B2B SaaS / services'), country=coalesce(nullif(country,''),'International'), service=coalesce(nullif(service,''),'B2B Lead Generation'), challenge=coalesce(nullif(challenge,''),'Sales teams need decision-makers who match the ICP, not unclean spreadsheets that bounce or waste outreach.'), solution=coalesce(nullif(solution,''),'ICP-first prospect research with verified emails, LinkedIn URLs, company context and CRM-ready formatting.'), results=case when results='[]'::jsonb then '["Verified, outreach-ready prospect data","LinkedIn URLs and company context included","Part of 202+ jobs delivered with 100% Job Success"]'::jsonb else results end, seo_title=coalesce(nullif(seo_title,''),'Verified B2B Prospect Lists Use Case'), seo_description=coalesce(nullif(seo_description,''),'How MATIG builds verified B2B prospect lists for outreach.') where slug='verified-prospect-lists';
update public.use_cases set category='build', client_type=coalesce(nullif(client_type,''),'eCommerce operations'), country=coalesce(nullif(country,''),'International'), service=coalesce(nullif(service,''),'Development & Automation'), challenge=coalesce(nullif(challenge,''),'Manual reporting and copy-paste workflows slow support and sales teams and create avoidable errors.'), solution=coalesce(nullif(solution,''),'Node.js, Python and Google Apps Script automations connecting store, support and sales data into clear reports.'), results=case when results='[]'::jsonb then '["Manual reporting work reduced","Support and sales data connected","Repeat tasks automated with clear ownership"]'::jsonb else results end, seo_title=coalesce(nullif(seo_title,''),'Operations Automation Use Case'), seo_description=coalesce(nullif(seo_description,''),'How MATIG automates eCommerce support, sales and reporting workflows.') where slug='automation-operations';

-- Backfill use-case graphics to Cloudinary PNG delivery (SVG delivery restricted/404).
-- Only replaces empty, legacy local, or restricted SVG values; admin-chosen images preserved.
update public.use_cases set image_url='https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/Matig/use-cases/use-case-support-dashboard.png', cloudinary_public_id='Matig/use-cases/use-case-support-dashboard' where slug='shopify-zendesk-support' and (coalesce(image_url,'')='' or image_url like '/images/use-case-%' or image_url like '%/Matig/use-cases/%.svg');
update public.use_cases set image_url='https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/Matig/use-cases/use-case-lead-growth.png', cloudinary_public_id='Matig/use-cases/use-case-lead-growth' where slug='verified-prospect-lists' and (coalesce(image_url,'')='' or image_url like '/images/use-case-%' or image_url like '%/Matig/use-cases/%.svg');
update public.use_cases set image_url='https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/Matig/use-cases/use-case-automation.png', cloudinary_public_id='Matig/use-cases/use-case-automation' where slug='automation-operations' and (coalesce(image_url,'')='' or image_url like '/images/use-case-%' or image_url like '%/Matig/use-cases/%.svg');

-- Original verified testimonials: additive columns for existing installs.
alter table public.testimonials add column if not exists testimonial_date text;
alter table public.testimonials add column if not exists verified boolean not null default false;

-- Original verified MATIG testimonials (supplied by owner; Upwork Verified, 2021-2022).
-- Homepage best three first: Kelsey D., Lucas F., Marcin U.; Steve R. fourth on /testimonials.
insert into public.testimonials (client_name,client_role,service,testimonial_date,verified,quote,rating,image_url,cloudinary_public_id,status,sort_order)
select v.client_name,v.client_role,v.service,v.testimonial_date,true,v.quote,5,'https://res.cloudinary.com/llal1jyw/image/upload/v1798204625/testimonial-client-placeholder.svg','testimonial-client-placeholder','published',v.sort_order from (values
('Kelsey D.','Intern','Lead list of Healthcare Providers','Mar 2021','I hire Komal''s company to work on a project for my company. The are currently doing an amazing job, they are very receptive with new instructions and are quick to solve problems. They have generated thousands of leads for my company, and we were so please with their work we have hired more people from her team to join the project.',1),
('Lucas F.','Founder','Web Scraping','Sep 2022','Komal and I have worked together on list building. We''ve worked together repeatedly over the last several months. I keep returning for her assistance because she is dependable, extremely fast, trust worthy, fairly priced, and always ready for more. I will continue working with Komal into the future.',2),
('Marcin U.','Sales Development Team Lead','Lead Generation','Feb 2021','I hired Komal for many Lead Generation jobs. I''m working with already for a long time. She is punctual, accurate and honest (always warned when a delay could happen). I totally recommend her, a true expert on Lead Generation.',3),
('Steve R.','Owner','Facebook Ads Lead Generation','May 2021','I really appreciated working with Komal. I was not the easiest person to work with this time around because I came to the table a little disorganized but Komal''s professionalism and patience were stellar and led to a resolution that I was very pleased with. I would be delighted to work with Komal and her team again on future projects related to lead generation via Facebook ads.',4)
) as v(client_name,client_role,service,testimonial_date,quote,sort_order)
where not exists (select 1 from public.testimonials t where t.client_name=v.client_name or t.quote=v.quote);

-- Backfill originals if rows already exist (admin-chosen real client photos preserved).
update public.testimonials set client_role='Intern', service='Lead list of Healthcare Providers', testimonial_date='Mar 2021', verified=true, rating=coalesce(rating,5), status='published', sort_order=1, image_url=coalesce(nullif(image_url,''),'https://res.cloudinary.com/llal1jyw/image/upload/v1798204625/testimonial-client-placeholder.svg'), cloudinary_public_id=coalesce(nullif(cloudinary_public_id,''),'testimonial-client-placeholder') where client_name='Kelsey D.';
update public.testimonials set client_role='Founder', service='Web Scraping', testimonial_date='Sep 2022', verified=true, rating=coalesce(rating,5), status='published', sort_order=2, image_url=coalesce(nullif(image_url,''),'https://res.cloudinary.com/llal1jyw/image/upload/v1798204625/testimonial-client-placeholder.svg'), cloudinary_public_id=coalesce(nullif(cloudinary_public_id,''),'testimonial-client-placeholder') where client_name='Lucas F.';
update public.testimonials set client_role='Sales Development Team Lead', service='Lead Generation', testimonial_date='Feb 2021', verified=true, rating=coalesce(rating,5), status='published', sort_order=3, image_url=coalesce(nullif(image_url,''),'https://res.cloudinary.com/llal1jyw/image/upload/v1798204625/testimonial-client-placeholder.svg'), cloudinary_public_id=coalesce(nullif(cloudinary_public_id,''),'testimonial-client-placeholder') where client_name='Marcin U.';
update public.testimonials set client_role='Owner', service='Facebook Ads Lead Generation', testimonial_date='May 2021', verified=true, rating=coalesce(rating,5), status='published', sort_order=4, image_url=coalesce(nullif(image_url,''),'https://res.cloudinary.com/llal1jyw/image/upload/v1798204625/testimonial-client-placeholder.svg'), cloudinary_public_id=coalesce(nullif(cloudinary_public_id,''),'testimonial-client-placeholder') where client_name='Steve R.';

-- Delete fake/placeholder testimonials. Only the 4 original verified reviews above remain seeded.
delete from public.testimonials where client_name in ('James Carter','Emily Chen','Sarah Mitchell','Upwork Client','eCommerce Client','International Client')
  or quote in ('Reliable communication, fast turnaround and work delivered exactly as briefed.','A support partner that understands Shopify customers, returns and refunds.','Professional team, clear reporting and consistent quality across projects.');

insert into public.blog_posts (slug,title,category,excerpt,body,status,published_at,seo_title,seo_description) values
('reduce-where-is-my-order-tickets','How Shopify Brands Reduce “Where Is My Order?” Tickets','Customer Support','Use 17TRACK proactively, set delivery expectations and message customers before they open a ticket.','Most WISMO tickets are preventable. Confirm dispatch clearly, share tracking early, monitor exceptions daily, and send a proactive delay message with a new delivery estimate. Connect tracking status to Zendesk macros so agents answer in one click.','published',now(),'How Shopify Brands Reduce WISMO Tickets','Use 17TRACK proactively to reduce Where Is My Order support tickets.'),
('returns-process-customers-trust','A Simple Returns Process Customers Trust','Returns & Refunds','Clear policy, fast eligibility checks and refund status updates protect reviews and repeat sales.','Publish the return window, condition rules and refund timeline where customers can find them. Acknowledge every return request quickly, confirm receipt, and message the refund date. Small updates prevent chargebacks.','published',now(),'A Simple Returns Process Customers Trust','Build a returns and refunds process customers trust.'),
('verified-b2b-prospect-list','How to Build a Verified B2B Prospect List','Lead Generation','Start with a tight ICP, verify every email and deliver outreach-ready data.','Define industry, company size, geography and decision-maker titles first. Verify emails, deduplicate against your CRM, and include LinkedIn URLs and company context so outreach can be personal.','published',now(),'How to Build a Verified B2B Prospect List','Build verified, outreach-ready B2B prospect lists.')
on conflict (slug) do nothing;

-- Remove legacy duplicate team card ("Mehboob" / support@ founder, no photo).
-- Public team is exactly: Komal Bilal, Hafiz Tajwer Kamran, Muhammad Saqib
-- Sajjad, Rao Shahzaib, Muhammad Mehboob.
delete from public.team_members
where lower(trim(name)) = 'mehboob'
   or lower(coalesce(email,'')) like 'support@matigtechnologix.%';

insert into public.team_members (name,role,email,image_url,cloudinary_public_id,linkedin_url,status,sort_order)
select v.name,v.role,v.email,v.image_url,v.cloudinary_public_id,v.linkedin_url,'published',v.sort_order from (values
('Komal Bilal','CEO & Founder','komal@matigtechnologix.online','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_800/v1798199495/komal-bilal.webp','komal-bilal','https://www.linkedin.com/in/komal-bilal-2368211bb/',1),
('Hafiz Tajwer Kamran','Co-Founder',null,'https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_800/v1798199496/hafiz-tajwer-kamran.webp','hafiz-tajwer-kamran','https://www.linkedin.com/in/hafiz-tajwer-kamran-3ba1a1411/',2),
('Muhammad Saqib Sajjad','Managing Partner','saqib@matigtechnologix.online','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_800/v1798199496/muhammad-saqib-sajjad.webp','muhammad-saqib-sajjad','https://www.linkedin.com/in/chmsaqibsajjad/',3),
('Rao Shahzaib','Assistant Manager',null,'https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_800/v1798199497/rao-shahzaib.webp','rao-shahzaib',null,4),
('Muhammad Mehboob','Project Manager · Business Automation Expert','mehboob@matigtechnologix.online','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_800/v1798199498/muhammad-mehboob.webp','muhammad-mehboob','https://www.linkedin.com/in/muhammadmehboob-matig-technologix-projectmanager/',5)
) as v(name,role,email,image_url,cloudinary_public_id,linkedin_url,sort_order)
where not exists (select 1 from public.team_members t where t.name=v.name);

-- Business emails verified from previous MATIG site. Public: hello@matigtechnologix.online.
-- Admin inbox admin@matigtechnologix.online is documented for admin context only, not promoted publicly.
-- No verified business email found for Hafiz Tajwer Kamran or Rao Shahzaib; left null.
update public.team_members set email='komal@matigtechnologix.online' where name='Komal Bilal' and coalesce(email,'')='';
update public.team_members set email='saqib@matigtechnologix.online' where name='Muhammad Saqib Sajjad' and coalesce(email,'')='';
update public.team_members set email='mehboob@matigtechnologix.online' where name='Muhammad Mehboob' and coalesce(email,'')='';
update public.site_settings set contact_email='hello@matigtechnologix.online' where id=1 and coalesce(contact_email,'')='';

-- Backfill verified LinkedIn profiles on existing rows (Rao Shahzaib intentionally left null: unavailable on old site).
update public.team_members set linkedin_url='https://www.linkedin.com/in/komal-bilal-2368211bb/' where name='Komal Bilal' and coalesce(linkedin_url,'')='';
update public.team_members set linkedin_url='https://www.linkedin.com/in/hafiz-tajwer-kamran-3ba1a1411/' where name='Hafiz Tajwer Kamran' and coalesce(linkedin_url,'')='';
update public.team_members set linkedin_url='https://www.linkedin.com/in/chmsaqibsajjad/' where name='Muhammad Saqib Sajjad' and coalesce(linkedin_url,'')='';
update public.team_members set linkedin_url='https://www.linkedin.com/in/muhammadmehboob-matig-technologix-projectmanager/' where name='Muhammad Mehboob' and coalesce(linkedin_url,'')='';

insert into public.faqs (question,answer,status,sort_order)
select v.question,v.answer,'published',v.sort_order from (values
('What is MATIG Technologix''s main service?','Customer service for Shopify and DTC brands via Zendesk, including returns, refunds and 17TRACK order tracking, plus lead generation and development/automation.',1),
('Which countries do you support?','We work with international clients, especially in the USA, UK, Australia, Canada, Europe and UAE, with remote coverage aligned to client business hours.',2),
('Can we start with a trial?','Yes. We recommend a small paid trial or pilot so you can see real work, response quality and reporting before a monthly retainer.',3),
('How do contact messages get handled?','Website form messages are saved to Supabase and handled from the MATIG admin panel inbox with status, priority and assignment.',4)
) as v(question,answer,sort_order)
where not exists (select 1 from public.faqs f where f.question=v.question);


-- Backfill designed pics to Cloudinary (cloud llal1jyw; dynamic folders Matig/logo + Matig/team, bare public IDs).
-- Only replaces legacy local /images/... paths or empty values, so admin-chosen custom images are preserved.
update public.site_settings
set logo_url='https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_400/v1798199450/matig-logo.png', logo_cloudinary_public_id='matig-logo'
where id=1 and (coalesce(logo_url,'')='' or logo_url like '/images/%');
update public.site_settings
set team_image_url='https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1400/v1798199495/matig-team.webp'
where id=1 and (coalesce(team_image_url,'')='' or team_image_url like '/images/%');
update public.team_members set image_url='https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_800/v1798199495/komal-bilal.webp', cloudinary_public_id='komal-bilal' where name='Komal Bilal' and (coalesce(image_url,'')='' or image_url like '/images/%');
update public.team_members set image_url='https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_800/v1798199496/hafiz-tajwer-kamran.webp', cloudinary_public_id='hafiz-tajwer-kamran' where name='Hafiz Tajwer Kamran' and (coalesce(image_url,'')='' or image_url like '/images/%');
update public.team_members set image_url='https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_800/v1798199496/muhammad-saqib-sajjad.webp', cloudinary_public_id='muhammad-saqib-sajjad' where name='Muhammad Saqib Sajjad' and (coalesce(image_url,'')='' or image_url like '/images/%');
update public.team_members set image_url='https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_800/v1798199497/rao-shahzaib.webp', cloudinary_public_id='rao-shahzaib' where name='Rao Shahzaib' and (coalesce(image_url,'')='' or image_url like '/images/%');
update public.team_members set image_url='https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_800/v1798199498/muhammad-mehboob.webp', cloudinary_public_id='muhammad-mehboob' where name='Muhammad Mehboob' and (coalesce(image_url,'')='' or image_url like '/images/%');

insert into public.media_assets (cloudinary_public_id,secure_url,alt_text,folder) values
('matig-logo','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_400/v1798199450/matig-logo.png','MATIG Technologix logo','Matig/logo'),
('matig-mark','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_200/v1798199467/matig-mark.png','MATIG Technologix mark','Matig/logo'),
('matig-og','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/v1798199477/matig-og.jpg','MATIG Technologix social preview','Matig/logo'),
('matig-team','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1400/v1798199495/matig-team.webp','MATIG Technologix team group photo','Matig/team'),
('komal-bilal','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_800/v1798199495/komal-bilal.webp','Komal Bilal at MATIG Technologix','Matig/team'),
('hafiz-tajwer-kamran','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_800/v1798199496/hafiz-tajwer-kamran.webp','Hafiz Tajwer Kamran at MATIG Technologix','Matig/team'),
('muhammad-saqib-sajjad','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_800/v1798199496/muhammad-saqib-sajjad.webp','Muhammad Saqib Sajjad at MATIG Technologix','Matig/team'),
('rao-shahzaib','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_800/v1798199497/rao-shahzaib.webp','Rao Shahzaib at MATIG Technologix','Matig/team'),
('muhammad-mehboob','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_800/v1798199498/muhammad-mehboob.webp','Muhammad Mehboob at MATIG Technologix','Matig/team'),
('testimonial-client-placeholder','https://res.cloudinary.com/llal1jyw/image/upload/v1798204625/testimonial-client-placeholder.svg','MATIG Technologix client testimonial placeholder','Matig/testimonials'),
('Matig/use-cases/use-case-support-dashboard','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/Matig/use-cases/use-case-support-dashboard.png','MATIG Zendesk support dashboard use-case graphic','Matig/use-cases'),
('Matig/use-cases/use-case-returns-flow','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/Matig/use-cases/use-case-returns-flow.png','MATIG returns and refunds flow use-case graphic','Matig/use-cases'),
('Matig/use-cases/use-case-lead-growth','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/Matig/use-cases/use-case-lead-growth.png','MATIG B2B lead generation growth use-case graphic','Matig/use-cases'),
('Matig/use-cases/use-case-automation','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/Matig/use-cases/use-case-automation.png','MATIG development and automation use-case graphic','Matig/use-cases')
on conflict (cloudinary_public_id) do update set secure_url=excluded.secure_url, alt_text=excluded.alt_text, folder=excluded.folder;

-- Owner admin: run AFTER inviting/creating the Auth user (Supabase Dashboard > Authentication > Users > Invite).
-- insert into public.admin_users (user_id,email,role)
-- select id,email,'owner' from auth.users where email='muhammadmehboobceo@gmail.com'
-- on conflict (user_id) do update set role='owner', email=excluded.email;

-- Service graphic design assets: uploaded to Cloudinary folder Matig/services.
-- Dynamic folder, so public IDs are bare. PNG delivery (SVG delivery blocked).
update public.services set image_url='https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/service-zendesk-support.png', cloudinary_public_id='service-zendesk-support' where slug='zendesk-customer-support' and (coalesce(image_url,'')='' or image_url like '/images/service-%' or coalesce(cloudinary_public_id,'')='' or cloudinary_public_id like 'Matig/services/%');
update public.services set image_url='https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/service-returns-refunds.png', cloudinary_public_id='service-returns-refunds' where slug='returns-refunds-management' and (coalesce(image_url,'')='' or image_url like '/images/service-%' or coalesce(cloudinary_public_id,'')='' or cloudinary_public_id like 'Matig/services/%');
update public.services set image_url='https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/service-order-tracking.png', cloudinary_public_id='service-order-tracking' where slug='order-tracking-17track' and (coalesce(image_url,'')='' or image_url like '/images/service-%' or coalesce(cloudinary_public_id,'')='' or cloudinary_public_id like 'Matig/services/%');
update public.services set image_url='https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/service-shopify-support.png', cloudinary_public_id='service-shopify-support' where slug='shopify-support' and (coalesce(image_url,'')='' or image_url like '/images/service-%' or coalesce(cloudinary_public_id,'')='' or cloudinary_public_id like 'Matig/services/%');
update public.services set image_url='https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/service-lead-generation.png', cloudinary_public_id='service-lead-generation' where slug='b2b-lead-generation' and (coalesce(image_url,'')='' or image_url like '/images/service-%' or coalesce(cloudinary_public_id,'')='' or cloudinary_public_id like 'Matig/services/%');
update public.services set image_url='https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/service-development-automation.png', cloudinary_public_id='service-development-automation' where slug='development-automation' and (coalesce(image_url,'')='' or image_url like '/images/service-%' or coalesce(cloudinary_public_id,'')='' or cloudinary_public_id like 'Matig/services/%');

insert into public.media_assets (cloudinary_public_id,secure_url,alt_text,folder) values
('service-zendesk-support','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/service-zendesk-support.png','MATIG Zendesk Customer Support service graphic','Matig/services'),
('service-returns-refunds','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/service-returns-refunds.png','MATIG Returns & Refunds Management service graphic','Matig/services'),
('service-order-tracking','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/service-order-tracking.png','MATIG Order Tracking with 17TRACK service graphic','Matig/services'),
('service-shopify-support','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/service-shopify-support.png','MATIG Shopify Support service graphic','Matig/services'),
('service-lead-generation','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/service-lead-generation.png','MATIG B2B Lead Generation service graphic','Matig/services'),
('service-development-automation','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/service-development-automation.png','MATIG Development & Automation service graphic','Matig/services')
on conflict (cloudinary_public_id) do update set secure_url=excluded.secure_url, alt_text=excluded.alt_text, folder=excluded.folder;

-- Package graphic design assets: uploaded to Cloudinary folder Matig/packages.
-- Dynamic folder, so public IDs are bare. PNG delivery (SVG delivery blocked).
-- Only replaces empty, legacy local, or restricted SVG values; admin images preserved.
update public.packages set image_url='https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/package-cx-starter.png', cloudinary_public_id='package-cx-starter' where slug='cx-starter' and (coalesce(image_url,'')='' or image_url like '/images/package-%' or image_url like '%/package-cx-starter.svg' or coalesce(cloudinary_public_id,'')='' or cloudinary_public_id like 'Matig/packages/%');
update public.packages set image_url='https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/package-support-growth.png', cloudinary_public_id='package-support-growth' where slug='support-growth' and (coalesce(image_url,'')='' or image_url like '/images/package-%' or image_url like '%/package-support-growth.svg' or coalesce(cloudinary_public_id,'')='' or cloudinary_public_id like 'Matig/packages/%');
update public.packages set image_url='https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/package-dedicated-team.png', cloudinary_public_id='package-dedicated-team' where slug='dedicated-team' and (coalesce(image_url,'')='' or image_url like '/images/package-%' or image_url like '%/package-dedicated-team.svg' or coalesce(cloudinary_public_id,'')='' or cloudinary_public_id like 'Matig/packages/%');

insert into public.media_assets (cloudinary_public_id,secure_url,alt_text,folder) values
('package-cx-starter','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/package-cx-starter.png','MATIG CX Starter package graphic','Matig/packages'),
('package-support-growth','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/package-support-growth.png','MATIG Support + Growth package graphic','Matig/packages'),
('package-dedicated-team','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/package-dedicated-team.png','MATIG Dedicated Team package graphic','Matig/packages')
on conflict (cloudinary_public_id) do update set secure_url=excluded.secure_url, alt_text=excluded.alt_text, folder=excluded.folder;

-- Blog rebuild: pillar filter, author, read time, tags, FAQs.
-- New quality SEO article every 15 days (or sooner on owner request),
-- managed in Admin -> Blog Posts. Cover graphics: Cloudinary Matig/blog.
alter table public.blog_posts add column if not exists pillar text check (pillar in ('support','grow','build'));
alter table public.blog_posts add column if not exists author text;
alter table public.blog_posts add column if not exists author_role text;
alter table public.blog_posts add column if not exists read_time text;
alter table public.blog_posts add column if not exists tags jsonb not null default '[]'::jsonb;
alter table public.blog_posts add column if not exists faqs jsonb not null default '[]'::jsonb;

-- Backfill the three quality seed articles. Admin cover images and
-- substantive admin bodies are preserved; short legacy bodies fall back to
-- the expanded seed article in lib/site.ts at read time.
update public.blog_posts set pillar='support', category='Customer Support',
  author='MATIG Technologix',
  author_role='Support · Grow · Build',
  read_time=coalesce(nullif(read_time,''),'6 min read'),
  tags=case when tags='[]'::jsonb then '["Shopify support","17TRACK","Zendesk","WISMO"]'::jsonb else tags end,
  cover_image_url=case when coalesce(cover_image_url,'') in ('','/images/blog-wismo-tracking.svg','https://res.cloudinary.com/llal1jyw/image/upload/blog-wismo-tracking.svg') then 'https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/blog-wismo-tracking.png' else cover_image_url end,
  cloudinary_public_id=coalesce(nullif(cloudinary_public_id,''),'blog-wismo-tracking'),
  seo_title=coalesce(nullif(seo_title,''),'How Shopify Brands Reduce WISMO Tickets with 17TRACK'),
  seo_description=coalesce(nullif(seo_description,''),'Reduce Where Is My Order tickets with proactive 17TRACK monitoring, clear delivery expectations and Zendesk macros for Shopify brands.'),
  status='published'
where slug='reduce-where-is-my-order-tickets';
update public.blog_posts set pillar='support', category='Returns & Refunds',
  author='MATIG Technologix',
  author_role='Support · Grow · Build',
  read_time=coalesce(nullif(read_time,''),'6 min read'),
  tags=case when tags='[]'::jsonb then '["Returns","Refunds","Shopify","Zendesk"]'::jsonb else tags end,
  cover_image_url=case when coalesce(cover_image_url,'') in ('','/images/blog-returns-trust.svg','https://res.cloudinary.com/llal1jyw/image/upload/blog-returns-trust.svg') then 'https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/blog-returns-trust.png' else cover_image_url end,
  cloudinary_public_id=coalesce(nullif(cloudinary_public_id,''),'blog-returns-trust'),
  seo_title=coalesce(nullif(seo_title,''),'A Simple Returns and Refunds Process Customers Trust'),
  seo_description=coalesce(nullif(seo_description,''),'Build a Shopify returns and refunds process customers trust: clear policy, fast eligibility checks, status updates and chargeback prevention.'),
  status='published'
where slug='returns-process-customers-trust';
update public.blog_posts set pillar='grow', category='Lead Generation',
  author='MATIG Technologix',
  author_role='Support · Grow · Build',
  read_time=coalesce(nullif(read_time,''),'6 min read'),
  tags=case when tags='[]'::jsonb then '["Lead generation","B2B","LinkedIn outreach","CRM"]'::jsonb else tags end,
  cover_image_url=case when coalesce(cover_image_url,'') in ('','/images/blog-verified-prospect-list.svg','https://res.cloudinary.com/llal1jyw/image/upload/blog-verified-prospect-list.svg') then 'https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/blog-verified-prospect-list.png' else cover_image_url end,
  cloudinary_public_id=coalesce(nullif(cloudinary_public_id,''),'blog-verified-prospect-list'),
  seo_title=coalesce(nullif(seo_title,''),'How to Build a Verified B2B Prospect List That Converts'),
  seo_description=coalesce(nullif(seo_description,''),'Build a verified B2B prospect list: define your ICP, research decision-makers, verify emails, deduplicate against your CRM and deliver outreach-ready data.'),
  status='published'
where slug='verified-b2b-prospect-list';

insert into public.media_assets (cloudinary_public_id,secure_url,alt_text,folder) values
('blog-wismo-tracking','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/blog-wismo-tracking.png','MATIG blog graphic: reduce Where Is My Order tickets with 17TRACK','Matig/blog'),
('blog-returns-trust','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/blog-returns-trust.png','MATIG blog graphic: a returns process customers trust','Matig/blog'),
('blog-verified-prospect-list','https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/blog-verified-prospect-list.png','MATIG blog graphic: build a verified B2B prospect list','Matig/blog')
on conflict (cloudinary_public_id) do update set secure_url=excluded.secure_url, alt_text=excluded.alt_text, folder=excluded.folder;


-- Blog author is the company, not an individual.
update public.blog_posts set author='MATIG Technologix', author_role='Support · Grow · Build';
