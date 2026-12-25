# MATIG designed pics — Cloudinary assets

Cloudinary cloud: `llal1jyw`. All designed/edited MATIG pics below are uploaded
and verified, and the site now serves them from Cloudinary (seed/fallback URLs in
`lib/assets.ts`, Supabase seed + backfill in `supabase/schema.sql`).

Cloudinary dynamic folders: `Matig/logo`, `Matig/team` and `Matig/testimonials`. Public IDs are bare —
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

## Use-case graphic design assets — pending Cloudinary upload

Created polished SVG graphics for use-case cards/hero when an admin use case has
no `image_url`. Upload these exact local files to Cloudinary folder
`Matig/use-cases`, then swap the four URLs in `lib/assets.ts`
(`useCaseSupportDashboard`, `useCaseReturnsFlow`, `useCaseLeadGrowth`,
`useCaseAutomation`) to the verified Cloudinary delivery URLs and record them
in Supabase `media_assets`.

| Asset | Local file for upload | Intended folder | Intended public ID | Used for |
|---|---|---|---|---|
| Support dashboard | `public/images/use-case-support-dashboard.svg` | `Matig/use-cases` | `use-case-support-dashboard` | Support use cases + /use-cases hero |
| Returns flow | `public/images/use-case-returns-flow.svg` | `Matig/use-cases` | `use-case-returns-flow` | Returns/refunds use cases |
| Lead growth | `public/images/use-case-lead-growth.svg` | `Matig/use-cases` | `use-case-lead-growth` | Grow / lead-generation use cases |
| Automation | `public/images/use-case-automation.svg` | `Matig/use-cases` | `use-case-automation` | Build / automation use cases |

Until upload, the site serves the local SVG paths from the central asset map.
Admin-uploaded use-case images (`image_url` + `cloudinary_public_id`) always
take priority over these designed graphics.
