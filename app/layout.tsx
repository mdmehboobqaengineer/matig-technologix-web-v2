import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { Header, Footer, JsonLd } from "@/components/ui";
import { site } from "@/lib/site";
import { organizationJsonLd } from "@/lib/seo";
const manrope = Manrope({ subsets: ["latin"], display: "swap" });
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "MATIG Technologix | eCommerce Customer Operations & Technology Team", template: "%s | MATIG Technologix" },
  description: site.description,
  openGraph: { title: "MATIG Technologix", description: site.description, url: site.url, siteName: site.name, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title: "MATIG Technologix", description: site.description },
  robots: { index: true, follow: true },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={manrope.className}><JsonLd data={organizationJsonLd} /><Header /><main>{children}</main><Footer /></body></html>;
}
