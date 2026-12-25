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
  features jsonb not null default '[]'::jsonb,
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
  budget text,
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
create policy "public read settings" on public.site_settings for select using (true);
create policy "public read published services" on public.services for select using (status = 'published');
create policy "public read published packages" on public.packages for select using (status = 'published');
create policy "public read published use cases" on public.use_cases for select using (status = 'published');
create policy "public read published testimonials" on public.testimonials for select using (status = 'published');
create policy "public read published blogs" on public.blog_posts for select using (status = 'published');
create policy "public read published team" on public.team_members for select using (status = 'published');

-- Public insert forms only
create policy "public insert contact" on public.contact_messages for insert with check (true);
create policy "public insert newsletter" on public.newsletter_subscribers for insert with check (true);

-- Admin full access
create policy "admin all settings" on public.site_settings for all using (public.is_admin()) with check (public.is_admin());
create policy "admin all media" on public.media_assets for all using (public.is_admin()) with check (public.is_admin());
create policy "admin all services" on public.services for all using (public.is_admin()) with check (public.is_admin());
create policy "admin all packages" on public.packages for all using (public.is_admin()) with check (public.is_admin());
create policy "admin all use cases" on public.use_cases for all using (public.is_admin()) with check (public.is_admin());
create policy "admin all testimonials" on public.testimonials for all using (public.is_admin()) with check (public.is_admin());
create policy "admin all blogs" on public.blog_posts for all using (public.is_admin()) with check (public.is_admin());
create policy "admin all team" on public.team_members for all using (public.is_admin()) with check (public.is_admin());
create policy "admin all contact" on public.contact_messages for all using (public.is_admin()) with check (public.is_admin());
create policy "admin all newsletter" on public.newsletter_subscribers for all using (public.is_admin()) with check (public.is_admin());
create policy "admin read admin users" on public.admin_users for select using (public.is_admin());
