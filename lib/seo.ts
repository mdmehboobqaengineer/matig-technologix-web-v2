import type { Metadata } from "next";
import { site } from "./site";
import { cloudinaryAssets } from "./assets";
export function pageMeta(title: string, description: string, path = "/", image?: string): Metadata {
  const url = `${site.url}${path}`;
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: site.name, type: "website", locale: "en_US", images: [{ url: image || cloudinaryAssets.og, width: 1200, height: 630, alt: `${title} — MATIG Technologix` }] },
    twitter: { card: "summary_large_image", title, description, images: [image || cloudinaryAssets.og] },
    robots: { index: true, follow: true },
  };
}
export const organizationJsonLd = {
  "@context": "https://schema.org", "@type": "Organization",
  name: site.name, url: site.url, description: site.description,
  foundingDate: "2020", logo: cloudinaryAssets.logo, image: cloudinaryAssets.team, sameAs: [site.linkedin, site.upwork, site.facebook],
};
