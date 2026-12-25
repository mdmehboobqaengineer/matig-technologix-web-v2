import type { Metadata } from "next";
import { site } from "./site";
export function pageMeta(title: string, description: string, path = "/"): Metadata {
  const url = `${site.url}${path}`;
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: site.name, type: "website", locale: "en_US" },
    twitter: { card: "summary_large_image", title, description },
    robots: { index: true, follow: true },
  };
}
export const organizationJsonLd = {
  "@context": "https://schema.org", "@type": "Organization",
  name: site.name, url: site.url, description: site.description,
  foundingDate: "2020", sameAs: [site.linkedin, site.upwork, site.facebook],
};
