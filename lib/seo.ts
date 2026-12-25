import type { Metadata } from "next";
import { site } from "./site";
export function pageMeta(title: string, description: string, path = "/"): Metadata {
  const url = `${site.url}${path}`;
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: site.name, type: "website", locale: "en_US", images: [{ url: "https://res.cloudinary.com/folpmq9g/image/upload/c_crop,h_625,w_1280,x_0,y_0/c_fill,h_630,w_1200,f_jpg,q_auto/v1795272062/1766650508731.jpg", width: 1200, height: 630, alt: "MATIG Technologix logo" }] },
    twitter: { card: "summary_large_image", title, description, images: ["https://res.cloudinary.com/folpmq9g/image/upload/c_crop,h_625,w_1280,x_0,y_0/c_fill,h_630,w_1200,f_jpg,q_auto/v1795272062/1766650508731.jpg"] },
    robots: { index: true, follow: true },
  };
}
export const organizationJsonLd = {
  "@context": "https://schema.org", "@type": "Organization",
  name: site.name, url: site.url, description: site.description,
  foundingDate: "2020", logo: `${site.url}/images/matig-logo.svg`, image: `${site.url}/images/matig-team.svg`, sameAs: [site.linkedin, site.upwork, site.facebook],
};
