import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getServices, getPosts } from "@/lib/content";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const [services, posts] = await Promise.all([getServices(), getPosts()]);
  const staticPaths = ["/", "/services", "/packages", "/use-cases", "/testimonials", "/blog", "/team", "/contact"];
  return [
    ...staticPaths.map((p) => ({
      url: `${site.url}${p}`,
      lastModified: now,
      changeFrequency: (p === "/" || p === "/blog" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: p === "/" ? 1 : p === "/blog" ? 0.9 : 0.8,
    })),
    ...services.map((s: any) => ({
      url: `${site.url}/services/${s.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...posts.map((p: any) => ({
      url: `${site.url}/blog/${p.slug}`,
      lastModified: p.date ? new Date(`${p.date}T00:00:00Z`) : now,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];
}
