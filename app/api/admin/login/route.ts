import {NextResponse} from "next/server";
import {supabaseUrl,supabaseAnon} from "@/lib/supabase";
import {sessionCookies} from "@/lib/admin-auth";
export async function POST(req:Request){
  const b=await req.json().catch(()=>({}));
  const email=String(b.email||"").trim().toLowerCase();
  if(!email) return NextResponse.json({error:"Email required"},{status:400});
  if(b.mode==="magic"){
    const origin=new URL(req.url).origin;
    // GoTrue reads redirect_to from the query string (the JS client's
    // options.email_redirect_to is translated to this). Putting it in the
    // body is ignored and Supabase falls back to the Site URL (homepage).
    // Plain /auth/callback (no query) so it exact-matches the dashboard
    // redirect allowlist; the callback defaults to /admin.
    const redirectTo=`${origin}/auth/callback`;
    const r=await fetch(`${supabaseUrl}/auth/v1/otp?redirect_to=${encodeURIComponent(redirectTo)}`,{method:"POST",headers:{apikey:supabaseAnon,"Content-Type":"application/json"},body:JSON.stringify({email,create_user:false})});
    if(!r.ok){
      const e=await r.json().catch(()=>null);
      const detail=String(e?.msg||e?.message||e?.error_description||e?.error||"").toLowerCase();
      if(r.status===429||detail.includes("rate limit")) return NextResponse.json({error:"Email rate limit reached. Please wait about 1 hour, then request one magic link, or sign in with password."},{status:429});
      return NextResponse.json({error:"Could not send magic link. Please try again later, or sign in with password."},{status:502});
    }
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
