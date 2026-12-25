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
- RESEND_API_KEY (optional)
- CONTACT_NOTIFICATION_EMAIL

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
