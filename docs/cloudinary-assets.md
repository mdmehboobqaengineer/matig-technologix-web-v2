# MATIG designed pics — Cloudinary assets

Cloudinary cloud: `llal1jyw`. All designed/edited MATIG pics below are uploaded
and verified, and the site now serves them from Cloudinary (seed/fallback URLs in
`lib/assets.ts`, Supabase seed + backfill in `supabase/schema.sql`).

Cloudinary dynamic folders: `Matig/logo`, `Matig/team`, `Matig/testimonials`, `Matig/use-cases`, `Matig/services`, `Matig/packages` and `Matig/blog`. Public IDs are bare —
the folder is not part of the delivery public ID.

| Asset | Folder | Public ID | Delivery URL | Used for |
|---|---|---|---|---|
| Logo | `Matig/logo` | `matig-logo` | https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_400/v1798199450/matig-logo.png | Header, footer, admin, audit/CTA logo, Organization JSON-LD |
| Mark | `Matig/logo` | `matig-mark` | https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_200/v1798199467/matig-mark.png | Social avatar / app mark (local favicon kept) |
| Social preview | `Matig/logo` | `matig-og` | https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/v1798199477/matig-og.jpg | OpenGraph/Twitter preview |
| Team group | `Matig/team` | `matig-team` | https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1400/v1798199495/matig-team.webp | Homepage hero + team group photo |
| Komal Bilal | `Matig/team` | `komal-bilal` | https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_800/v1798199495/komal-bilal.webp | Komal Bilal profile |
| Hafiz Tajwer Kamran | `Matig/team` | `hafiz-tajwer-kamran` | https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_800/v1798199496/hafiz-tajwer-kamran.webp | Hafiz Tajwer Kamran profile |
| Muhammad Saqib Sajjad | `Matig/team` | `muhammad-saqib-sajjad` | https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_800/v1798199496/muhammad-saqib-sajjad.webp | Muhammad Saqib Sajjad profile |
| Rao Shahzaib | `Matig/team` | `rao-shahzaib` | https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_800/v1798199497/rao-shahzaib.webp | Rao Shahzaib profile |
| Muhammad Mehboob | `Matig/team` | `muhammad-mehboob` | https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_800/v1798199498/muhammad-mehboob.webp | Muhammad Mehboob profile |
| Client placeholder | `Matig/testimonials` | `testimonial-client-placeholder` | https://res.cloudinary.com/llal1jyw/image/upload/v1798204625/testimonial-client-placeholder.svg | Circular testimonial avatar until a real client image is added in Admin → Testimonials |

## Notes

- Delivery transforms: `f_auto,q_auto` with responsive widths (`w_200`–`w_1400`).
- `next.config.ts` allows `res.cloudinary.com` in `images.remotePatterns`.
- Legacy local `/images/...` values still stored in older Supabase rows are mapped
  to these Cloudinary URLs at read time (`resolveAssetUrl` in `lib/assets.ts`);
  re-running `supabase/schema.sql` backfills `site_settings`, `team_members`
  (`image_url` + `cloudinary_public_id`) and upserts `media_assets` rows.
- Local files in `public/images/` and the local favicon are kept as source/fallback.


## Testimonial client images

The placeholder above is served from Cloudinary when a Supabase testimonial has
no `image_url`. Real client photos should be uploaded per testimonial in
Admin → Testimonials, which saves `image_url` and `cloudinary_public_id`.

## Use-case graphic design assets

Polished graphics for use-case cards/hero when an admin use case has no
`image_url`, uploaded to Cloudinary folder `Matig/use-cases`. Delivery uses
`.png` because SVG delivery is restricted (404) on this cloud; the corrected
source SVGs (escaped ampersands) remain in `public/images/`.
Admin-uploaded use-case images (`image_url` + `cloudinary_public_id`) always
take priority over these designed graphics.

| Asset | Folder | Public ID | Delivery URL | Used for |
|---|---|---|---|---|
| Support dashboard | `Matig/use-cases` | `Matig/use-cases/use-case-support-dashboard` | https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/Matig/use-cases/use-case-support-dashboard.png | Support use cases + /use-cases hero |
| Returns flow | `Matig/use-cases` | `Matig/use-cases/use-case-returns-flow` | https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/Matig/use-cases/use-case-returns-flow.png | Returns/refunds use cases |
| Lead growth | `Matig/use-cases` | `Matig/use-cases/use-case-lead-growth` | https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/Matig/use-cases/use-case-lead-growth.png | Grow / lead-generation use cases |
| Automation | `Matig/use-cases` | `Matig/use-cases/use-case-automation` | https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/Matig/use-cases/use-case-automation.png | Build / automation use cases |


## Service graphic design assets

Uploaded to Cloudinary folder `Matig/services`. Dynamic folders mean the
delivery public IDs are bare (the folder is not part of the public ID).
PNG delivery is used because SVG delivery is restricted (404) on this cloud.
The site serves these through the central asset map in `lib/assets.ts`;
admin-uploaded service images always take priority.

| Asset | Local source | Folder | Public ID | Delivery URL | Used for |
|---|---|---|---|---|---|
| Zendesk Customer Support | `public/images/service-zendesk-support.svg` | `Matig/services` | `service-zendesk-support` | `https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/service-zendesk-support.png` | Zendesk Customer Support card/detail |
| Returns & Refunds Management | `public/images/service-returns-refunds.svg` | `Matig/services` | `service-returns-refunds` | `https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/service-returns-refunds.png` | Returns & Refunds Management card/detail |
| Order Tracking with 17TRACK | `public/images/service-order-tracking.svg` | `Matig/services` | `service-order-tracking` | `https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/service-order-tracking.png` | Order Tracking with 17TRACK card/detail |
| Shopify Support | `public/images/service-shopify-support.svg` | `Matig/services` | `service-shopify-support` | `https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/service-shopify-support.png` | Shopify Support card/detail |
| B2B Lead Generation | `public/images/service-lead-generation.svg` | `Matig/services` | `service-lead-generation` | `https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/service-lead-generation.png` | B2B Lead Generation card/detail |
| Development & Automation | `public/images/service-development-automation.svg` | `Matig/services` | `service-development-automation` | `https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/service-development-automation.png` | Development & Automation card/detail |


## Package graphic design assets

Uploaded to Cloudinary folder `Matig/packages`. Dynamic folders mean the
delivery public IDs are bare (the folder is not part of the public ID).
PNG delivery is used because SVG delivery is restricted (404) on this cloud.
The site serves these through the central asset map in `lib/assets.ts`;
admin-uploaded package images (`image_url` + `cloudinary_public_id` in
Admin → Packages) always take priority. Local SVGs remain source/fallback.

| Asset | Local source | Folder | Public ID | Delivery URL | Used for |
|---|---|---|---|---|---|
| CX Starter | `public/images/package-cx-starter.svg` | `Matig/packages` | `package-cx-starter` | `https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/package-cx-starter.png` | CX Starter card (homepage + /packages) |
| Support + Growth | `public/images/package-support-growth.svg` | `Matig/packages` | `package-support-growth` | `https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/package-support-growth.png` | Support + Growth featured card |
| Dedicated Team | `public/images/package-dedicated-team.svg` | `Matig/packages` | `package-dedicated-team` | `https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/package-dedicated-team.png` | Dedicated Team card |

## Blog graphic design assets

Designed blog cover graphics (1200×760, MATIG logo embedded in each
graphic; SVG sources in `public/images/`) uploaded to Cloudinary folder
`Matig/blog`. Dynamic folders mean delivery public IDs are bare. PNG
delivery is used because SVG delivery is restricted (404) on this cloud.
The site serves these through the central asset map in `lib/assets.ts`;
legacy local/SVG values in Supabase rows map to PNG delivery at read time,
and re-running `supabase/schema.sql` backfills `blog_posts.cover_image_url`
and `media_assets.secure_url`. Admin-uploaded cover images
(`cover_image_url` + `cloudinary_public_id` in Admin → Blog Posts) always
take priority. New article every 15 days: add a matching logo-embedded
graphic here + in `lib/assets.ts` (`blogGraphicFor`).

| Asset | Local source | Folder | Public ID | Delivery URL | Used for |
|---|---|---|---|---|---|
| WISMO tracking | `public/images/blog-wismo-tracking.svg` | `Matig/blog` | `blog-wismo-tracking` | `https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/blog-wismo-tracking.png` | Reduce “Where Is My Order?” Tickets |
| Returns trust | `public/images/blog-returns-trust.svg` | `Matig/blog` | `blog-returns-trust` | `https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/blog-returns-trust.png` | A Simple Returns Process Customers Trust |
| Verified prospect list | `public/images/blog-verified-prospect-list.svg` | `Matig/blog` | `blog-verified-prospect-list` | `https://res.cloudinary.com/llal1jyw/image/upload/f_auto,q_auto,w_1200/blog-verified-prospect-list.png` | How to Build a Verified B2B Prospect List |
