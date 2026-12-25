import {NextResponse} from "next/server";
import {getAdmin} from "@/lib/admin-auth";
import {supabaseAsUser} from "@/lib/supabase";
export async function GET(){
  const admin=await getAdmin();
  if(!admin) return NextResponse.json({error:"Unauthorized"},{status:401});
  const tables=["services","packages","use_cases","testimonials","blog_posts","team_members","faqs","media_assets","contact_messages","newsletter_subscribers"];
  const counts:any={};
  await Promise.all(tables.map(async t=>{
    const r=await supabaseAsUser(admin.accessToken,`${t}?select=id`);
    counts[t]=r.ok&&Array.isArray(r.data)?r.data.length:null;
  }));
  const recent=await supabaseAsUser(admin.accessToken,"contact_messages?select=*&order=created_at.desc&limit=5");
  const newMsgs=await supabaseAsUser(admin.accessToken,"contact_messages?select=id&status=eq.new");
  return NextResponse.json({admin:admin.user,counts,newMessages:Array.isArray(newMsgs.data)?newMsgs.data.length:0,recent:recent.ok?recent.data:[]});
}
