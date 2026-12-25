import { supabaseSelect } from "@/lib/supabase";
import { cloudinaryAssets, resolveAssetUrl, packageGraphicFor, serviceGraphicFor, useCaseGraphicFor, blogGraphicFor } from "@/lib/assets";
import { services as seedServices, packages as seedPackages, useCases as seedUseCases, testimonials as seedTestimonials, posts as seedPosts, team as seedTeam, faqs as seedFaqs, proof as seedProof, site as seedSite } from "@/lib/site";
const cap=(s:string)=>s?s[0].toUpperCase()+s.slice(1):s;
export async function getServices():Promise<any[]>{
  const rows=await supabaseSelect<any>("services","select=*&status=eq.published&order=sort_order.asc");
  const seedBySlug=new Map(seedServices.map(s=>[s.slug,s]));
  const withGraphic=(s:any)=>({...s,image:resolveAssetUrl(s.image,serviceGraphicFor(s.slug,s.title))});
  if(!rows||!rows.length) return seedServices.map(withGraphic);
  const db=rows.map(r=>{
    const seed=seedBySlug.get(r.slug);
    return withGraphic({
      ...(seed||{}),
      slug:r.slug,
      title:r.title||seed?.title||"",
      pillar:cap(r.pillar||seed?.pillar||"support"),
      short:r.short_description||seed?.short||"",
      body:r.body||seed?.body||r.short_description||"",
      bullets:Array.isArray(r.bullets)&&r.bullets.length?r.bullets:(seed?.bullets||[]),
      image:r.image_url||seed?.image||"",
      seoTitle:r.seo_title||"",
      seoDescription:r.seo_description||"",
    });
  });
  // Keep the six core MATIG services complete and first; hide legacy generic rows.
  const legacy=new Set(["customer-support","digital-marketing","web-development"]);
  const core=db.filter(s=>seedBySlug.has(s.slug));
  const extra=db.filter(s=>!seedBySlug.has(s.slug)&&!legacy.has(s.slug));
  const dbSlugs=new Set(db.map(s=>s.slug));
  const orderedCore=seedServices.map(seed=>core.find(s=>s.slug===seed.slug)||withGraphic(seed));
  return [...orderedCore,...extra];
}
export async function getPackages():Promise<any[]>{
  const rows=await supabaseSelect<any>("packages","select=*&status=eq.published&order=sort_order.asc");
  const withGraphic=(pkg:any)=>({...pkg,image:resolveAssetUrl(pkg.image,packageGraphicFor(pkg.slug,pkg.title))});
  if(!rows||!rows.length) return seedPackages.map(withGraphic);
  // Public packages are exactly the three core MATIG plans, in seed order.
  // Legacy generic rows (starter/growth/scale) and any non-core row never
  // render; a matching DB row still wins so admin edits/photos apply.
  return seedPackages.map((seed:any)=>{
    const r=rows.find((x:any)=>x.slug===seed.slug);
    if(!r) return withGraphic(seed);
    const tools=Array.isArray(r.tools)&&r.tools.length?r.tools:seed.tools;
    return withGraphic({
      ...seed,
      slug:r.slug,
      title:r.title||seed.title,
      // Never invent prices: only show an admin price label that is not a
      // legacy badge such as "Most popular"; otherwise custom retainer.
      price:r.price_label&&!/most popular|^(monthly retainer|custom)$/i.test(r.price_label.trim())?r.price_label:seed.price,
      description:r.description||seed.description,
      bestFor:r.best_for||seed.bestFor,
      outcome:r.outcome||seed.outcome,
      features:Array.isArray(r.features)&&r.features.length?r.features:seed.features,
      tools,
      image:r.image_url||seed.image,
      seoTitle:r.seo_title||"",
      seoDescription:r.seo_description||"",
    });
  });
}
export async function getUseCases():Promise<any[]>{
  const rows=await supabaseSelect<any>("use_cases","select=*&status=eq.published&order=sort_order.asc");
  if(!rows) return seedUseCases.map(u=>({...u,image:u.image||useCaseGraphicFor(u.category,u.service,u.slug)}));
  return rows.map(r=>{const category=(r.category||"").toLowerCase()||(/lead|grow|prospect/i.test(`${r.service||""} ${r.meta||""} ${r.slug||""} ${r.title||""}`)?"grow":/automation|development|build|apps script/i.test(`${r.service||""} ${r.meta||""} ${r.slug||""} ${r.title||""}`)?"build":"support");const results=Array.isArray(r.results)?r.results.filter(Boolean):[];return {slug:r.slug,title:r.title,category,meta:r.meta||[r.client_type,r.country].filter(Boolean).join(" · "),clientType:r.client_type||"",country:r.country||"",service:r.service||"",result:r.result||results[0]||"",text:r.summary||r.solution||r.challenge||"",challenge:r.challenge||"",solution:r.solution||"",results,image:resolveAssetUrl(r.image_url,useCaseGraphicFor(category,r.service,r.slug)),seoTitle:r.seo_title||"",seoDescription:r.seo_description||""};});
}
const placeholderTestimonialNames=new Set(["upwork client","ecommerce client","international client","sarah mitchell","james carter","emily chen"]);
const placeholderTestimonialQuotes=new Set([
  "reliable communication, fast turnaround and work delivered exactly as briefed.",
  "a support partner that understands shopify customers, returns and refunds.",
  "professional team, clear reporting and consistent quality across projects.",
]);
export async function getTestimonials():Promise<any[]>{
  const rows=await supabaseSelect<any>("testimonials","select=*&status=eq.published&order=sort_order.asc");
  if(!rows) return seedTestimonials;
  const db=rows
    .filter(r=>!placeholderTestimonialNames.has(String(r.client_name||"").trim().toLowerCase())&&!placeholderTestimonialQuotes.has(String(r.quote||"").trim().toLowerCase()))
    .map(r=>({quote:r.quote,name:r.client_name,role:r.client_role||"",service:r.service||"",company:r.company||"",country:r.country||"",date:r.testimonial_date||"",verified:r.verified===true||r.verified==="true",image:resolveAssetUrl(r.image_url,""),rating:Number(r.rating)||5,sortOrder:Number(r.sort_order)||999}));
  // Original verified testimonials always show (seed) until schema backfill runs;
  // a DB row with the same client name wins so admin edits/photos take over.
  const dbNames=new Set(db.map(t=>String(t.name||"").trim().toLowerCase()));
  const merged=[...seedTestimonials.filter(t=>!dbNames.has(t.name.toLowerCase())),...db];
  const seedOrder=new Map(seedTestimonials.map((t,i)=>[t.name.toLowerCase(),i+1]));
  return merged.sort((a:any,b:any)=>(seedOrder.get(String(a.name).toLowerCase())??(100+(a.sortOrder||999)))-(seedOrder.get(String(b.name).toLowerCase())??(100+(b.sortOrder||999))));
}
const pillarForPost=(r:any,seed:any)=>{
  const raw=String(r?.pillar||r?.category||seed?.pillar||"").toLowerCase();
  if(raw.includes("grow")||raw.includes("lead")) return "grow";
  if(raw.includes("build")||raw.includes("automation")||raw.includes("development")) return "build";
  return "support";
};
const readTimeFor=(body:string,fallback="")=>fallback||`${Math.max(3,Math.round(String(body||"").split(/\s+/).filter(Boolean).length/200))} min read`;
export async function getPosts():Promise<any[]>{
  const rows=await supabaseSelect<any>("blog_posts","select=*&status=eq.published&order=published_at.desc.nullslast,created_at.desc");
  const seedBySlug=new Map(seedPosts.map(p=>[p.slug,p]));
  const normalize=(r:any,seed:any)=>{
    // Admin body wins once substantive; short legacy DB bodies fall back to
    // the expanded seed article so thin content never reaches Google.
    const body=String(r?.body||"").trim().length>=600?r.body:(seed?.body||r?.body||"");
    const pillar=pillarForPost(r,seed);
    return {
      slug:r?.slug||seed.slug,
      title:r?.title||seed.title,
      category:r?.category&&!/^(support|grow|build)$/i.test(r.category)?r.category:(seed?.category||"Insights"),
      pillar,
      excerpt:r?.excerpt||seed?.excerpt||"",
      body,
      image:resolveAssetUrl(r?.cover_image_url||r?.image_url,seed?.image||blogGraphicFor(r?.slug||seed?.slug,r?.category||seed?.category,r?.title||seed?.title)),
      author:r?.author||seed?.author||"Muhammad Mehboob",
      authorRole:r?.author_role||seed?.authorRole||"Project Manager · Business Automation Expert",
      date:(r?.published_at||seed?.date||"").slice(0,10),
      readTime:readTimeFor(body,r?.read_time||seed?.readTime||""),
      tags:Array.isArray(r?.tags)&&r.tags.length?r.tags:(seed?.tags||[]),
      faqs:Array.isArray(r?.faqs)&&r.faqs.length?r.faqs:(seed?.faqs||[]),
      seoTitle:r?.seo_title||seed?.seoTitle||"",
      seoDescription:r?.seo_description||seed?.seoDescription||"",
    };
  };
  if(!rows) return seedPosts.map(seed=>normalize(null,seed));
  const db=rows.map(r=>normalize(r,seedBySlug.get(r.slug)));
  const dbSlugs=new Set(db.map(p=>p.slug));
  // Quality articles only: seed articles always complete; admin articles
  // (new one every 15 days) show once excerpt + substantive body exist.
  const merged=[...db.filter(p=>seedBySlug.has(p.slug)||(p.excerpt&&String(p.body).trim().length>=300)),
    ...seedPosts.filter(seed=>!dbSlugs.has(seed.slug)).map(seed=>normalize(null,seed))];
  return merged.sort((a,b)=>String(b.date).localeCompare(String(a.date)));
}
export async function getTeam():Promise<any[]>{
  const rows=await supabaseSelect<any>("team_members","select=*&status=eq.published&order=sort_order.asc");
  if(!rows) return seedTeam;
  // Public team is exactly the five core members, in seed order. Legacy rows
  // (e.g. the duplicate "Mehboob" / support@ founder card) never render;
  // a matching DB row still wins so admin photo/LinkedIn/email edits apply.
  const norm=(s:any)=>String(s||"").trim().toLowerCase();
  const core=rows.filter(r=>seedTeam.some(m=>norm(m.name)===norm(r.name))&&!norm(r.email).startsWith("support@matigtechnologix."));
  return seedTeam.map(seed=>{
    const r=core.find(x=>norm(x.name)===norm(seed.name));
    if(!r) return seed;
    return {name:seed.name,role:r.role||seed.role,image:resolveAssetUrl(r.image_url,seed.image),bio:r.bio||"",email:r.email||seed.email,linkedin:r.linkedin_url||seed.linkedin};
  });
}
export async function getFaqs(){
  const rows=await supabaseSelect<any>("faqs","select=*&status=eq.published&order=sort_order.asc");
  if(!rows) return seedFaqs;
  return rows.map(r=>({q:r.question,a:r.answer}));
}
export async function getSettings(){
  const rows=await supabaseSelect<any>("site_settings","select=*&id=eq.1");
  const r=rows?.[0];
  if(!r) return {...seedSite,heroEyebrow:"Support · Grow · Build",heroTitle:"Your eCommerce customer operations & technology team.",heroText:"We help international Shopify and DTC brands support customers on Zendesk, handle returns and refunds, reduce tracking tickets with 17TRACK, generate B2B leads, and automate operations with Node.js, Python and Google Apps Script.",logo:cloudinaryAssets.logo,teamImage:cloudinaryAssets.team,proof:seedProof,seoTitle:"",seoDescription:""};
  return {
    ...seedSite,
    name:r.site_name||seedSite.name, tagline:r.tagline||seedSite.tagline,
    email:r.contact_email||seedSite.email, whatsapp:r.whatsapp_number||seedSite.whatsapp,
    bookingUrl:r.booking_url||seedSite.bookingUrl, linkedin:r.linkedin_url||seedSite.linkedin,
    upwork:r.upwork_url||seedSite.upwork, facebook:r.facebook_url||seedSite.facebook,
    logo:resolveAssetUrl(r.logo_url, cloudinaryAssets.logo), teamImage:resolveAssetUrl(r.team_image_url, cloudinaryAssets.team),
    heroEyebrow:r.hero_eyebrow||"Support · Grow · Build",
    heroTitle:r.hero_title||"Your eCommerce customer operations & technology team.",
    heroText:r.hero_text||seedSite.description,
    proof:Array.isArray(r.proof)&&r.proof.length?r.proof:seedProof,
    seoTitle:r.seo_title||"", seoDescription:r.seo_description||"",
  };
}
