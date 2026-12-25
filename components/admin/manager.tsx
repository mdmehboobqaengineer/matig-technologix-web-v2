"use client";
import {useEffect,useState} from "react";
import { cloudinaryAssets } from "@/lib/assets";
type Field={name:string;label:string;type?:"text"|"textarea"|"select"|"number"|"lines"|"url";options?:string[];required?:boolean;help?:string};
export const CONFIGS:Record<string,{title:string;fields:Field[];titleField:string}> = {
  services:{title:"Services",titleField:"title",fields:[
    {name:"title",label:"Service title",required:true,help:"Example: Zendesk Customer Support."},
    {name:"slug",label:"Slug",required:true,help:"Auto-filled from the title if blank. Public URL: /services/your-slug."},
    {name:"pillar",label:"Pillar",type:"select",options:["support","grow","build"],help:"Support = CX operations, Grow = lead generation, Build = development/automation."},
    {name:"short_description",label:"Card summary",type:"textarea",help:"One clear sentence shown in search results and service summaries."},
    {name:"body",label:"Detail page introduction",type:"textarea",help:"Explain the outcome, who it helps and how MATIG delivers it."},
    {name:"bullets",label:"Deliverables / bullets (one per line)",type:"lines",help:"One deliverable per line. These appear as service inclusions."},
    {name:"image_url",label:"Service graphic / image URL",type:"url",help:"Upload a designed service graphic to Cloudinary Matig/services or paste its URL. Leave blank to use the designed MATIG service graphic."},
    {name:"cloudinary_public_id",label:"Cloudinary public ID",help:"Filled automatically after upload; intended folder: Matig/services."},
    {name:"status",label:"Status",type:"select",options:["draft","published"],help:"Published services appear on homepage, /services, dropdown and detail pages within about a minute."},
    {name:"sort_order",label:"Sort order",type:"number",help:"Lower numbers appear first."},
    {name:"seo_title",label:"SEO title",help:"Keyword-rich title for Google and social sharing."},
    {name:"seo_description",label:"SEO description",type:"textarea",help:"One or two sentences with the service, audience and outcome."}]},
  packages:{title:"Packages",titleField:"title",fields:[
    {name:"title",label:"Package title",required:true,help:"Core packages: CX Starter, Support + Growth, Dedicated Team. Only these three show publicly."},
    {name:"slug",label:"Slug",required:true,help:"Use cx-starter, support-growth or dedicated-team. Legacy starter/growth/scale rows are hidden publicly."},
    {name:"price_label",label:"Price label (no invented prices)",help:"Example: Custom monthly retainer. Only add a real approved price label."},
    {name:"description",label:"Card description",type:"textarea",help:"One or two sentences explaining who this package helps and what it covers."},
    {name:"best_for",label:"Best for",type:"textarea",help:"Example: Growing Shopify brands with rising Zendesk and returns volume."},
    {name:"outcome",label:"Outcome headline",type:"textarea",help:"Result-first sentence shown on the package card. Use verified proof only."},
    {name:"features",label:"Deliverables / features (one per line)",type:"lines",help:"One deliverable per line, e.g. Zendesk tickets, Returns & refunds, Weekly report."},
    {name:"tools",label:"Tools badges (one per line)",type:"lines",help:"Example: Zendesk, Shopify, 17TRACK, LinkedIn, Node.js."},
    {name:"image_url",label:"Package graphic / image URL",type:"url",help:"Upload a designed package graphic to Cloudinary Matig/packages or paste its URL. Leave blank to use the designed MATIG package graphic."},
    {name:"cloudinary_public_id",label:"Cloudinary public ID",help:"Filled automatically after upload; intended folder: Matig/packages."},
    {name:"status",label:"Status",type:"select",options:["draft","published"],help:"Published core packages appear on homepage and /packages within about a minute."},
    {name:"sort_order",label:"Sort order",type:"number",help:"1 = CX Starter, 2 = Support + Growth, 3 = Dedicated Team."},
    {name:"seo_title",label:"SEO title",help:"Keyword-rich package title for Google and social sharing."},
    {name:"seo_description",label:"SEO description",type:"textarea",help:"One or two sentences with package, audience and outcome."}]},
  use_cases:{title:"Use Cases",titleField:"title",fields:[
    {name:"title",label:"Use case title",required:true,help:"Example: Shopify Zendesk Support for a DTC brand."},
    {name:"slug",label:"Slug",required:true,help:"Auto-filled from the title if left blank. Keep it short and keyword-rich."},
    {name:"category",label:"Category",type:"select",options:["support","grow","build"],help:"Controls the public Support / Grow / Build filter."},
    {name:"client_type",label:"Client industry / type",help:"Example: Shopify / DTC brand, B2B SaaS, agency."},
    {name:"country",label:"Client country / region",help:"Example: USA, UK, Australia, International. Only add verified locations."},
    {name:"service",label:"Service",help:"Example: Zendesk Customer Support, B2B Lead Generation, Development & Automation."},
    {name:"meta",label:"Card meta (optional)",help:"Optional short label. If blank, client industry + country are shown."},
    {name:"result",label:"Result headline",help:"Use verified proof only, e.g. 500+ tickets handled in 3 months."},
    {name:"summary",label:"Summary",type:"textarea",help:"One or two sentences shown on the card."},
    {name:"challenge",label:"Challenge",type:"textarea",help:"What problem was the client facing?"},
    {name:"solution",label:"What MATIG did",type:"textarea",help:"Workflow, tools and delivery approach."},
    {name:"results",label:"Results / metrics (one per line)",type:"lines",help:"One outcome per line. Use verified metrics or qualitative outcomes; do not invent numbers."},
    {name:"image_url",label:"Use case image URL",type:"url",help:"Upload a client-safe image/graphic to Cloudinary or paste its URL. Leave blank to use the designed MATIG category graphic."},
    {name:"cloudinary_public_id",label:"Cloudinary public ID",help:"Filled automatically after upload; keep it with the image for media management."},
    {name:"status",label:"Status",type:"select",options:["draft","published"],help:"Published use cases appear on /use-cases and homepage within about a minute."},
    {name:"sort_order",label:"Sort order",type:"number",help:"Lower numbers appear first; the first published item is featured."},
    {name:"seo_title",label:"SEO title"},{name:"seo_description",label:"SEO description",type:"textarea"}]},
  testimonials:{title:"Testimonials",titleField:"client_name",fields:[
    {name:"client_name",label:"Client name",required:true},{name:"client_role",label:"Role"},{name:"company",label:"Company"},
    {name:"country",label:"Country"},{name:"service",label:"Service"},{name:"testimonial_date",label:"Testimonial date",help:"Example: Feb 2021. Shown with the service on the public card."},{name:"verified",label:"Verified testimonial",type:"select",options:["true","false"],help:"Choose true only for verified reviews (e.g. Upwork Verified). Shows the Verified badge."},{name:"quote",label:"Quote",type:"textarea",required:true},
    {name:"rating",label:"Rating 1-5",type:"number"},
    {name:"image_url",label:"Client image URL",type:"url",help:"Upload the real client photo to Cloudinary or paste its URL. Leave blank to use the created MATIG client placeholder."},
    {name:"cloudinary_public_id",label:"Cloudinary public ID",help:"Filled automatically after upload; keep it with the client image for media management."},
    {name:"status",label:"Status",type:"select",options:["draft","published"]},{name:"sort_order",label:"Sort order",type:"number"}]},
  blog_posts:{title:"Blog Posts",titleField:"title",fields:[
    {name:"title",label:"Article title",required:true,help:"Keyword-rich, clear promise. New quality article every 15 days."},
    {name:"slug",label:"Slug",required:true,help:"Auto-filled from title if blank. Public URL: /blog/your-slug."},
    {name:"pillar",label:"Pillar / filter",type:"select",options:["support","grow","build"],help:"Support = Zendesk/Shopify/returns/tracking, Grow = lead generation, Build = development/automation."},
    {name:"category",label:"Category label",help:"Example: Customer Support, Returns & Refunds, Lead Generation."},
    {name:"excerpt",label:"Excerpt",type:"textarea",required:true,help:"One or two sentences shown on cards and in search results."},
    {name:"body",label:"Article body",type:"textarea",required:true,help:"Substantive article. Use ## for headings, - for bullets, [label](/services/...) for internal links. Aim for a complete, helpful guide; no invented metrics."},
    {name:"author",label:"Author",help:"Default: Muhammad Mehboob."},
    {name:"author_role",label:"Author role",help:"Example: Project Manager · Business Automation Expert."},
    {name:"read_time",label:"Read time",help:"Example: 6 min read. Leave blank to auto-calculate from body length."},
    {name:"tags",label:"Tags (one per line)",type:"lines",help:"Example: Shopify support, 17TRACK, Zendesk."},
    {name:"faqs",label:"FAQs (one per line: Question | Answer)",type:"lines",help:"Optional. Powers the FAQ section + FAQ schema on the article page."},
    {name:"cover_image_url",label:"Cover graphic / image URL",type:"url",help:"Upload a designed blog graphic to Cloudinary Matig/blog or paste its URL. Leave blank to use the designed MATIG blog graphic."},
    {name:"cloudinary_public_id",label:"Cloudinary public ID",help:"Filled automatically after upload; intended folder: Matig/blog."},
    {name:"status",label:"Status",type:"select",options:["draft","published"],help:"Published articles appear on /blog, homepage and sitemap within about a minute."},
    {name:"published_at",label:"Published date (ISO)",help:"Example: 2026-12-25. Auto-set on first publish if blank."},
    {name:"seo_title",label:"SEO title",help:"Keyword-rich title for Google and social sharing."},
    {name:"seo_description",label:"SEO description",type:"textarea",help:"One or two sentences with topic, audience and outcome."}]},
  team_members:{title:"Team Members",titleField:"name",fields:[
    {name:"name",label:"Name",required:true},{name:"role",label:"Role"},{name:"bio",label:"Bio",type:"textarea"},
    {name:"email",label:"Email"},{name:"linkedin_url",label:"LinkedIn URL",type:"url"},{name:"image_url",label:"Photo URL",type:"url"},
    {name:"status",label:"Status",type:"select",options:["draft","published"]},{name:"sort_order",label:"Sort order",type:"number"}]},
  faqs:{title:"FAQs",titleField:"question",fields:[
    {name:"question",label:"Question",required:true},{name:"answer",label:"Answer",type:"textarea",required:true},
    {name:"status",label:"Status",type:"select",options:["draft","published"]},{name:"sort_order",label:"Sort order",type:"number"}]},
};
const slugify=(s:string)=>s.toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
export default function Manager({table}:{table:string}){
  const cfg=CONFIGS[table];
  const [rows,setRows]=useState<any[]>([]); const [editing,setEditing]=useState<any|null>(null);
  const [msg,setMsg]=useState("Loading…"); const [busy,setBusy]=useState(false);
  async function load(){ const r=await fetch(`/api/admin/${table}`); const d=await r.json().catch(()=>({}));
    if(r.ok){setRows(d.rows||[]);setMsg("");} else setMsg(d.error||"Could not load. Is the Supabase schema run and are you an admin?"); }
  useEffect(()=>{load();},[table]);
  function blank(){ const o:any={status:"draft",sort_order:rows.length+1}; return o; }
  async function save(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault(); setBusy(true);
    const fd=new FormData(e.currentTarget); const body:any={};
    for(const f of cfg.fields){ let v:any=fd.get(f.name);
      if(f.type==="lines") v=String(v||"").split("\n").map(s=>s.trim()).filter(Boolean);
      else if(f.type==="number") v=v===""?null:Number(v);
      body[f.name]=v; }
    if(body.slug!==undefined&&!body.slug&&body[cfg.titleField]) body.slug=slugify(body[cfg.titleField]);
    if(table==="blog_posts"&&body.status==="published"&&!editing?.published_at) body.published_at=new Date().toISOString();
    const url=editing?.id?`/api/admin/${table}/${editing.id}`:`/api/admin/${table}`;
    const r=await fetch(url,{method:editing?.id?"PATCH":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
    const d=await r.json().catch(()=>({})); setBusy(false);
    if(r.ok){setEditing(null);setMsg("Saved. Published changes appear on the site within about a minute.");load();}
    else setMsg(d.error||"Save failed.");
  }
  async function del(row:any){ if(!confirm(`Delete “${row[cfg.titleField]}”?`))return;
    const r=await fetch(`/api/admin/${table}/${row.id}`,{method:"DELETE"});
    if(r.ok){setMsg("Deleted.");load();} else setMsg("Delete failed."); }
  async function upload(file:File,field:string){
    setMsg("Uploading to Cloudinary…");
    const s=await fetch("/api/cloudinary/sign",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({folder:table==="services"?"Matig/services":table==="packages"?"Matig/packages":table==="blog_posts"?"Matig/blog":`matig/${table}`})});
    const sig=await s.json().catch(()=>({}));
    if(!s.ok){setMsg(sig.error||"Upload signing failed.");return;}
    const fd=new FormData(); fd.append("file",file); fd.append("api_key",sig.apiKey); fd.append("timestamp",String(sig.timestamp));
    fd.append("folder",sig.folder); fd.append("signature",sig.signature);
    const up=await fetch(sig.uploadUrl,{method:"POST",body:fd}); const d=await up.json().catch(()=>({}));
    if(!up.ok){setMsg("Cloudinary upload failed.");return;}
    await fetch("/api/admin/media_assets",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({cloudinary_public_id:d.public_id,secure_url:d.secure_url,alt_text:file.name,folder:sig.folder,width:d.width,height:d.height})});
    const input=document.querySelector<HTMLInputElement>(`input[name="${field}"]`); if(input) input.value=d.secure_url;
    const publicId=document.querySelector<HTMLInputElement>('input[name="cloudinary_public_id"]'); if(publicId) publicId.value=d.public_id||"";
    setMsg("Image uploaded to Cloudinary and saved to Media Library.");
  }
  return <><div className="admin-head"><h1>{cfg.title}</h1><button className="btn primary" onClick={()=>setEditing(blank())}>+ Add new</button></div>
  {msg&&<p role="status" className="notice">{msg}</p>}
  <div className="table-wrap"><table className="table"><thead><tr><th>Title</th><th>Status</th><th>Order</th><th>Actions</th></tr></thead>
  <tbody>{rows.map(r=><tr key={r.id}><td>{(table==="testimonials"||table==="use_cases"||table==="services"||table==="packages"||table==="blog_posts")&&<img className="admin-thumb" src={(table==="blog_posts"?r.cover_image_url:r.image_url)||(table==="testimonials"?cloudinaryAssets.testimonialClientPlaceholder:table==="services"?cloudinaryAssets.serviceZendeskSupport:table==="packages"?cloudinaryAssets.packageSupportGrowth:table==="blog_posts"?cloudinaryAssets.blogWismoTracking:cloudinaryAssets.useCaseSupportDashboard)} alt=""/>}<strong>{r[cfg.titleField]}</strong>{r.slug&&<><br/><small>/{r.slug}</small></>}{table==="use_cases"&&<><br/><small>{[r.category,r.client_type,r.country,r.service].filter(Boolean).join(" · ")||"Add category, industry, country and service"}</small></>}{table==="blog_posts"&&<><br/><small>{[r.pillar,r.category,r.author,r.read_time].filter(Boolean).join(" · ")||"Add pillar, category, author and read time"}</small></>}</td>
    <td><span className="pill">{r.status||"—"}</span></td><td>{r.sort_order??"—"}</td>
    <td className="row-actions"><button className="btn small-btn" onClick={()=>setEditing(r)}>Edit</button>
    <button className="btn small-btn danger" onClick={()=>del(r)}>Delete</button></td></tr>)}
    {!rows.length&&<tr><td colSpan={4}>No records yet. Add the first one.</td></tr>}</tbody></table></div>
  {editing&&<div className="card editor"><h2>{editing.id?"Edit":"Add"} {cfg.title.replace(/s$/,"")}</h2>
    {(table==="use_cases"||table==="testimonials"||table==="services"||table==="packages"||table==="blog_posts")&&<div className="admin-editor-preview"><img src={(table==="blog_posts"?editing.cover_image_url:editing.image_url)||(table==="testimonials"?cloudinaryAssets.testimonialClientPlaceholder:table==="services"?cloudinaryAssets.serviceZendeskSupport:table==="packages"?cloudinaryAssets.packageSupportGrowth:table==="blog_posts"?cloudinaryAssets.blogWismoTracking:cloudinaryAssets.useCaseSupportDashboard)} alt=""/><div><strong>{table==="use_cases"?"Use case image preview":table==="services"?"Service graphic preview":table==="packages"?"Package graphic preview":table==="blog_posts"?"Blog cover preview":"Client image preview"}</strong><span>{(table==="blog_posts"?editing.cover_image_url:editing.image_url)?"Using the saved image URL. Upload a new image below to replace it.":"No image saved yet — the designed MATIG placeholder/graphic will show publicly."}</span></div></div>}
    <form className="form" onSubmit={save} key={editing.id||"new"}>
    {cfg.fields.map(f=><label key={f.name} className={f.type==="textarea"||f.type==="lines"?"full":""}>{f.label}
      {f.type==="textarea"||f.type==="lines"
        ?<textarea name={f.name} rows={f.name==="body"?16:4} required={f.required} defaultValue={Array.isArray(editing[f.name])?editing[f.name].map((x:any)=>typeof x==="object"&&x?`${x.q||""} | ${x.a||""}`:x).join("\n"):(editing[f.name]||"")}/>
        :f.type==="select"
        ?<select name={f.name} defaultValue={editing[f.name]||f.options?.[0]}>{f.options?.map(o=><option key={o} value={o}>{o}</option>)}</select>
        :<input name={f.name} type={f.type==="number"?"number":f.type==="url"?"url":"text"} required={f.required} defaultValue={editing[f.name]??""}/>}
      {f.help&&<span className="field-help">{f.help}</span>}
      {(f.name.includes("image")||f.name.includes("cover"))&&<span className="upload-row"><input type="file" accept="image/*" onChange={e=>{const file=e.target.files?.[0]; if(file) upload(file,f.name);}}/><small>Upload to Cloudinary or paste URL above</small></span>}
    </label>)}
    <div className="full actions"><button className="btn primary" disabled={busy}>{busy?"Saving…":"Save"}</button>
    <button className="btn" type="button" onClick={()=>setEditing(null)}>Cancel</button></div>
    </form></div>}
  </>;
}
