import type {MetadataRoute} from "next";import {site} from "@/lib/site";import {getServices,getPosts} from "@/lib/content";
export const revalidate=300;
export default async function sitemap():Promise<MetadataRoute.Sitemap>{const now=new Date();
 const [services,posts]=await Promise.all([getServices(),getPosts()]);
 const paths=["/","/services","/packages","/use-cases","/testimonials","/blog","/team","/contact",...services.map(s=>`/services/${s.slug}`),...posts.map(p=>`/blog/${p.slug}`)];
 return paths.map(p=>({url:`${site.url}${p}`,lastModified:now,changeFrequency:p==="/"?"weekly":"monthly",priority:p==="/"?1:.8}))}
