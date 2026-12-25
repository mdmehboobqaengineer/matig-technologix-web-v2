# Architecture

## Public website
Home, Services, Packages, Use Cases, Testimonials, Blog, Team, Contact, Free Sample / Free CX Audit, Book a Call.

## Admin panel
- Visit Site button
- Dashboard
- Messages / Leads inbox with status, assignment, priority, reply templates
- Add/edit/publish: homepage, services, packages, use cases, testimonials, blogs, team, media/logo, SEO, site settings
- Admin users and roles

## Data
Supabase tables: profiles/admin_users, site_settings, services, packages, use_cases, testimonials, blog_posts, team_members, contact_messages, newsletter_subscribers, media_assets.

## Images
Cloudinary folders: matig/logo, matig/services, matig/use-cases, matig/blogs, matig/testimonials, matig/team, matig/packages.
Supabase stores cloudinary_public_id, secure_url, alt_text, width, height.
Admin uploads use signed uploads after Supabase admin auth check.

Project Manager: Muhammad Mehboob — Project Manager at MATIG Technologix.
