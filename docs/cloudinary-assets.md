# MATIG designed pics — Cloudinary upload manifest

Cloudinary cloud: `llal1jyw` (confirm in dashboard before upload). Keep current local `/images/...` URLs live until uploads are verified and public IDs/secure URLs are confirmed; then update Supabase `site_settings`, `team_members.image_url`, `cloudinary_public_id`, and `media_assets`.

## Upload these designed/edited assets

| Local file | Cloudinary folder | Suggested public ID | Used for |
|---|---|---|---|
| `public/images/matig-logo.png` | `matig/logo` | `matig/logo/matig-logo` | Header, footer, admin, audit/CTA logo |
| `public/images/matig-mark.png` | `matig/logo` | `matig/logo/matig-mark` | Favicon/app mark/social avatar |
| `public/images/matig-team.webp` | `matig/team` | `matig/team/matig-team` | Homepage hero + team group photo |
| `public/images/matig-team.jpg` | `matig/team` | `matig/team/matig-team-jpg` | JPG fallback/source |
| `public/images/komal-bilal.webp` | `matig/team` | `matig/team/komal-bilal` | Komal Bilal profile |
| `public/images/hafiz-tajwer-kamran.webp` | `matig/team` | `matig/team/hafiz-tajwer-kamran` | Hafiz Tajwer Kamran profile |
| `public/images/muhammad-saqib-sajjad.webp` | `matig/team` | `matig/team/muhammad-saqib-sajjad` | Muhammad Saqib Sajjad profile |
| `public/images/rao-shahzaib.webp` | `matig/team` | `matig/team/rao-shahzaib` | Rao Shahzaib profile |
| `public/images/muhammad-mehboob.webp` | `matig/team` | `matig/team/muhammad-mehboob` | Muhammad Mehboob profile |
| `public/images/matig-og.jpg` | `matig/og` | `matig/og/matig-og` | OpenGraph/Twitter preview |

## After upload

1. Record each `public_id`, `secure_url`, width, height and alt text in Supabase `media_assets`.
2. Update `site_settings.logo_url`, `site_settings.logo_cloudinary_public_id`, and `site_settings.team_image_url`.
3. Update each `team_members.image_url` and `team_members.cloudinary_public_id`.
4. Prefer delivery transforms: `f_auto,q_auto` and responsive widths; keep local files as fallback until production images verify HTTP 200.
