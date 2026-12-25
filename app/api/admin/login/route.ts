import {NextResponse} from "next/server";
import {supabaseUrl,supabaseAnon} from "@/lib/supabase";
import {sessionCookies} from "@/lib/admin-auth";
export async function POST(req:Request){
  const b=await req.json().catch(()=>({}));
  const email=String(b.email||"").trim().toLowerCase();
  if(!email) return NextResponse.json({error:"Email required"},{status:400});
  if(b.mode==="magic"){
    const origin=new URL(req.url).origin;
    const r=await fetch(`${supabaseUrl}/auth/v1/otp`,{method:"POST",headers:{apikey:supabaseAnon,"Content-Type":"application/json"},body:JSON.stringify({email,create_user:false,options:{email_redirect_to:`${origin}/admin/login`}})});
    if(!r.ok) return NextResponse.json({error:"Could not send magic link. Check the email is an invited admin."},{status:502});
    return NextResponse.json({ok:true,message:"Magic link sent. Open it on this device to sign in."});
  }
  const password=String(b.password||"");
  if(!password) return NextResponse.json({error:"Password required"},{status:400});
  const r=await fetch(`${supabaseUrl}/auth/v1/token?grant_type=password`,{method:"POST",headers:{apikey:supabaseAnon,"Content-Type":"application/json"},body:JSON.stringify({email,password})});
  const s=await r.json().catch(()=>null);
  if(!r.ok||!s?.access_token) return NextResponse.json({error:"Invalid email or password"},{status:401});
  const res=NextResponse.json({ok:true});
  for(const c of sessionCookies(s)) res.cookies.set(c.name,c.value,c.options);
  return res;
}
