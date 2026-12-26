# Connect Supabase, Cloudinary, Vercel

Repo is public. Never commit secrets. Add secrets only in Vercel Environment Variables.

## Vercel env variables
Add for Production, Preview, Development:
- NEXT_PUBLIC_SITE_URL=https://matigtechnologix.online
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY (server-only secret)
- NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
- CLOUDINARY_API_KEY
- CLOUDINARY_API_SECRET (server-only secret)
- CLOUDINARY_UPLOAD_FOLDER=matig
- NEXT_PUBLIC_BOOKING_URL
- NEXT_PUBLIC_WHATSAPP_NUMBER
- RESEND_API_KEY (server-only secret; enables lead email alerts)
- CONTACT_NOTIFICATION_EMAIL (optional, comma-separated; default hello@matigtechnologix.online,mehboob@matigtechnologix.online)
- CONTACT_FROM_EMAIL (optional; default `MATIG Technologix <hello@matigtechnologix.online>`)

## Supabase
1. Open existing Supabase project or create `matig-technologix-web-v2`.
2. SQL Editor → run `supabase/schema.sql`.
3. Authentication → create admin user.
4. Insert that user into `admin_users` with role `owner`.
5. Copy Project URL + anon key to Vercel. Service role key only to Vercel secret env.

## Cloudinary
Folders:
- matig/logo
- matig/services
- matig/use-cases
- matig/blogs
- matig/testimonials
- matig/team
- matig/packages

Admin uploads must be signed server-side after Supabase admin auth check.
Supabase stores cloudinary_public_id, secure_url, alt_text, width, height.

## Domain
Connect `matigtechnologix.online` in Vercel only after preview testing passes.

## Contact lead email notifications (Resend)
Flow: visitor submits /contact → lead saves to Supabase `contact_messages`
(shows in /admin/messages) → server emails the notification inboxes via
Resend with name/company/email/service/package/budget/message/source page
and an admin-inbox link. `reply_to` is the client's email, so replying to
the alert answers the client. If Resend is not configured or fails, the
lead is still saved and the form still succeeds.

Activation (one-time, owner):
1. Sign up at https://resend.com (free tier is enough to start).
2. Domains → Add Domain `matigtechnologix.online`; add the DKIM/SPF DNS
   records Resend shows at the domain's DNS host and wait for Verified.
   Until the domain is verified, Resend only allows the test sender
   `onboarding@resend.dev` and only delivers to the Resend account owner's
   own email — set CONTACT_FROM_EMAIL to that only for a quick test.
3. API Keys → Create API Key (Sending access). Copy it once.
4. Vercel → project matig-technologix-web-v2 → Settings → Environment
   Variables: add RESEND_API_KEY (Production; Preview too if wanted) by
   pasting the key directly there — never in chat or in this repo.
   Optionally set CONTACT_NOTIFICATION_EMAIL / CONTACT_FROM_EMAIL.
5. Redeploy production, submit a test lead on /contact, and confirm the
   alert arrives and Reply goes to the test client email.
