import Link from "next/link";import {getPosts} from "@/lib/content";import {pageMeta} from "@/lib/seo";
export const metadata=pageMeta("Blog","Insights on Shopify customer support, returns, refunds, tracking and B2B lead generation.","/blog");
export const revalidate=60;
export default async function Page(){const posts=await getPosts();return <section className="section"><div className="wrap"><p className="eyebrow">Blog</p><h1>Insights for growing brands.</h1><div className="grid">{posts.map(p=><article className="card" key={p.slug}><span className="tag">{p.category}</span><h2 style={{fontSize:24}}>{p.title}</h2><p>{p.excerpt}</p><Link href={`/blog/${p.slug}`}><strong>Read →</strong></Link></article>)}</div></div></section>}
