import {NextResponse} from "next/server";
import {getAdmin} from "@/lib/admin-auth";
import {supabaseAsUser} from "@/lib/supabase";
const FIELDS=["site_name","tagline","logo_url","logo_cloudinary_public_id","team_image_url","contact_email","whatsapp_number","booking_url","linkedin_url","upwork_url","facebook_url","hero_eyebrow","hero_title","hero_text","proof","seo_title","seo_description"];
export async function GET(){
  const admin=await getAdmin(); if(!admin) return NextResponse.json({error:"Unauthorized"},{status:401});
  const r=await supabaseAsUser(admin.accessToken,"site_settings?select=*&id=eq.1");
  return NextResponse.json({settings:Array.isArray(r.data)?r.data[0]||null:null});
}
export async function PUT(req:Request){
  const admin=await getAdmin(); if(!admin) return NextResponse.json({error:"Unauthorized"},{status:401});
  const b=await req.json().catch(()=>({})); const row:any={id:1,updated_at:new Date().toISOString()};
  for(const f of FIELDS) if(b[f]!==undefined) row[f]=b[f]===""?null:b[f];
  const r=await supabaseAsUser(admin.accessToken,"site_settings?on_conflict=id",{method:"POST",headers:{Prefer:"return=representation,resolution=merge-duplicates"},body:JSON.stringify(row)});
  if(!r.ok) return NextResponse.json({error:"Could not save settings",detail:r.data},{status:502});
  return NextResponse.json({settings:Array.isArray(r.data)?r.data[0]:r.data});
}
