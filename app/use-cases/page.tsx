import {getUseCases} from "@/lib/content";import {pageMeta} from "@/lib/seo";import {CTA} from "@/components/ui";
export const metadata=pageMeta("Use Cases","MATIG use cases for Shopify support, lead generation and automation.","/use-cases");
export const revalidate=60;
export default async function Page(){const useCases=await getUseCases();return <><section className="hero"><div className="wrap"><p className="eyebrow">Use Cases</p><h1>Real work, measurable outcomes.</h1></div></section><section className="section"><div className="wrap"><div className="grid">{useCases.map(u=><article className="card" key={u.slug}><span className="tag">{u.meta}</span><h2 style={{fontSize:24}}>{u.title}</h2><p><strong>{u.result}</strong></p><p>{u.text}</p></article>)}</div></div></section><CTA/></>}
