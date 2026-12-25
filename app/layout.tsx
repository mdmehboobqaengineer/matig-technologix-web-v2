import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { Header, Footer, JsonLd, StickyCTA } from "@/components/ui";
import { site } from "@/lib/site";
import { organizationJsonLd } from "@/lib/seo";
const manrope = Manrope({ subsets: ["latin"], display: "swap" });
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "MATIG Technologix | eCommerce Customer Operations & Technology Team", template: "%s | MATIG Technologix" },
  description: site.description,
  openGraph: { title: "MATIG Technologix", description: site.description, url: site.url, siteName: site.name, type: "website", locale: "en_US", images: [{ url: "https://res.cloudinary.com/folpmq9g/image/upload/c_crop,h_625,w_1280,x_0,y_0/c_fill,h_630,w_1200,f_jpg,q_auto/v1795272062/1766650508731.jpg", width: 1200, height: 630, alt: "MATIG Technologix logo" }] },
  twitter: { card: "summary_large_image", title: "MATIG Technologix", description: site.description, images: ["https://res.cloudinary.com/folpmq9g/image/upload/c_crop,h_625,w_1280,x_0,y_0/c_fill,h_630,w_1200,f_jpg,q_auto/v1795272062/1766650508731.jpg"] },
  robots: { index: true, follow: true },
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }], apple: "/favicon.svg" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={manrope.className}><JsonLd data={organizationJsonLd} /><Header /><main>{children}</main><Footer /><StickyCTA /></body></html>;
}
