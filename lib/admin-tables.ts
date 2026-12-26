export const ADMIN_TABLES:Record<string,{label:string;fields:string[];order:string}> = {
  services:{label:"Services",order:"sort_order.asc",fields:["slug","title","pillar","short_description","body","bullets","image_url","cloudinary_public_id","status","sort_order","seo_title","seo_description"]},
  packages:{label:"Packages",order:"sort_order.asc",fields:["slug","title","price_label","description","best_for","outcome","features","tools","image_url","cloudinary_public_id","status","sort_order","seo_title","seo_description"]},
  use_cases:{label:"Use Cases",order:"sort_order.asc",fields:["slug","title","category","meta","result","summary","client_type","country","service","challenge","solution","results","image_url","cloudinary_public_id","status","sort_order","seo_title","seo_description"]},
  testimonials:{label:"Testimonials",order:"sort_order.asc",fields:["client_name","client_role","company","country","service","testimonial_date","verified","quote","rating","image_url","cloudinary_public_id","status","sort_order"]},
  blog_posts:{label:"Blog Posts",order:"published_at.desc.nullslast,created_at.desc",fields:["slug","title","excerpt","body","category","pillar","author","author_role","read_time","tags","faqs","cover_image_url","cloudinary_public_id","status","published_at","seo_title","seo_description"]},
  team_members:{label:"Team Members",order:"sort_order.asc",fields:["name","role","bio","email","linkedin_url","image_url","cloudinary_public_id","status","sort_order"]},
  faqs:{label:"FAQs",order:"sort_order.asc",fields:["question","answer","status","sort_order"]},
  media_assets:{label:"Media Library",order:"created_at.desc",fields:["cloudinary_public_id","secure_url","alt_text","folder","width","height"]},
  contact_messages:{label:"Messages / Leads",order:"created_at.desc",fields:["type","name","email","company","website","country","service","package","budget","budget_note","message","source_page","status","priority","assigned_to","internal_notes"]},
  newsletter_subscribers:{label:"Newsletter",order:"created_at.desc",fields:["email","source_page"]},
};
export function cleanRow(table:string,body:any){
  const cfg=ADMIN_TABLES[table]; if(!cfg) return null;
  const row:any={};
  for(const f of cfg.fields){ if(body[f]!==undefined) row[f]=body[f]===""?null:(f==="verified"?(body[f]===true||body[f]==="true"):body[f]); }
  if(table==="blog_posts"){
    if(typeof row.tags==="string") row.tags=row.tags.split(/[\n,]/).map((x:string)=>x.trim()).filter(Boolean);
    if(typeof row.faqs==="string") row.faqs=row.faqs.split("\n").map((line:string)=>{const [q,...rest]=line.split("|");return q&&rest.length?{q:q.trim(),a:rest.join("|").trim()}:null;}).filter(Boolean);
    if(Array.isArray(row.faqs)) row.faqs=row.faqs.filter((f:any)=>f&&f.q&&f.a);
    row.author="MATIG Technologix";
    row.author_role="Support · Grow · Build";
  }
  if(table!=="media_assets"&&table!=="newsletter_subscribers") row.updated_at=new Date().toISOString();
  return row;
}
