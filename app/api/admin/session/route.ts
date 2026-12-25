import {NextResponse} from "next/server";
import {supabaseUrl,supabaseAnon} from "@/lib/supabase";
import {sessionCookies,getAdmin,verifyAdminToken,ACCESS_COOKIE,REFRESH_COOKIE} from "@/lib/admin-auth";
// Accepts tokens from Supabase invite/magic-link redirect hash (client posts
// them here; stored httpOnly), or a PKCE ?code= to exchange server-side.
// Only sets cookies after verifying the user is in admin_users.
export async function POST(req:Request){
  const b=await req.json().catch(()=>({}));
  let session=b;
  if(!b.access_token && b.code){
    const r=await fetch(`${supabaseUrl}/auth/v1/token?grant_type=pkce`,{method:"POST",headers:{apikey:supabaseAnon,"Content-Type":"application/json"},body:JSON.stringify({auth_code:String(b.code),code_verifier:String(b.code_verifier||"")}),cache:"no-store"});
    session=await r.json().catch(()=>null);
    if(!r.ok||!session?.access_token) return NextResponse.json({error:"This sign-in link is invalid or expired."},{status:401});
  }
  if(!session?.access_token) return NextResponse.json({error:"Missing session"},{status:400});
  const admin=await verifyAdminToken(session.access_token);
  if(!admin) return NextResponse.json({error:"This link is not for an admin account."},{status:403});
  const res=NextResponse.json({ok:true});
  for(const c of sessionCookies(session)) res.cookies.set(c.name,c.value,c.options);
  return res;
}
export async function GET(){
  const admin=await getAdmin();
  if(!admin) return NextResponse.json({admin:null},{status:401});
  return NextResponse.json({admin:admin.user});
}
export async function DELETE(){
  const res=NextResponse.json({ok:true});
  res.cookies.set(ACCESS_COOKIE,"",{httpOnly:true,path:"/",maxAge:0});
  res.cookies.set(REFRESH_COOKIE,"",{httpOnly:true,path:"/",maxAge:0});
  return res;
}
