import {NextResponse} from "next/server";import {supabaseInsert} from "@/lib/supabase";
export async function POST(req:Request){let b:any;try{b=await req.json()}catch{return NextResponse.json({error:"Invalid JSON"},{status:400})}
if(b.honeypot)return NextResponse.json({ok:true});
const name=String(b.name||"").trim(),email=String(b.email||"").trim(),message=String(b.message||"").trim();
if(!name||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!message)return NextResponse.json({error:"Name, valid email and message are required"},{status:400});
const row={type:["contact","free_sample","cx_audit","book_call","package"].includes(b.type)?b.type:"contact",name,email,company:b.company||null,website:b.website||null,country:b.country||null,service:b.service||null,budget:b.budget||null,message,source_page:"/contact",status:"new",priority:"medium"};
const r=await supabaseInsert("contact_messages",row);
if(!r.ok&&r.reason!=="supabase_not_configured")return NextResponse.json({error:"Could not save message"},{status:502});
return NextResponse.json({ok:true,stored:r.ok,fallback:!r.ok});}
