import {NextResponse} from "next/server";
import {sessionCookies,getAdmin,ACCESS_COOKIE,REFRESH_COOKIE} from "@/lib/admin-auth";
// Accepts tokens from Supabase invite/magic-link redirect hash (client posts them here; stored httpOnly).
export async function POST(req:Request){
  const b=await req.json().catch(()=>({}));
  if(!b.access_token) return NextResponse.json({error:"Missing session"},{status:400});
  const res=NextResponse.json({ok:true});
  for(const c of sessionCookies(b)) res.cookies.set(c.name,c.value,c.options);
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
