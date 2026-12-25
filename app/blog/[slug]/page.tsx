import {notFound} from "next/navigation";import {getPosts} from "@/lib/content";import {pageMeta} from "@/lib/seo";import {CTA} from "@/components/ui";
export const revalidate=60;
export async function generateStaticParams(){const posts=await getPosts();return posts.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const posts=await getPosts();const p=posts.find(x=>x.slug===slug);return p?pageMeta((p as any).seoTitle||p.title,(p as any).seoDescription||p.excerpt,`/blog/${p.slug}`):{}}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const posts=await getPosts();const p=posts.find(x=>x.slug===slug);if(!p)notFound();return <><article className="section"><div className="wrap" style={{maxWidth:820}}><p className="eyebrow">{p.category}</p><h1>{p.title}</h1><p className="lead">{p.excerpt}</p><p style={{lineHeight:1.8}}>{p.body}</p></div></article><CTA/></>}
