import {NextResponse} from "next/server";
import {supabaseUrl,supabaseAnon} from "@/lib/supabase";
import {getAdmin} from "@/lib/admin-auth";
// Set/change the signed-in admin's Supabase Auth password (invite flow).
export async function POST(req:Request){
  const admin=await getAdmin();
  if(!admin) return NextResponse.json({error:"Not signed in"},{status:401});
  const b=await req.json().catch(()=>({}));
  const password=String(b.password||"");
  if(password.length<8) return NextResponse.json({error:"Password must be at least 8 characters."},{status:400});
  const r=await fetch(`${supabaseUrl}/auth/v1/user`,{method:"PUT",headers:{apikey:supabaseAnon,Authorization:`Bearer ${admin.accessToken}`,"Content-Type":"application/json"},body:JSON.stringify({password}),cache:"no-store"});
  if(!r.ok) return NextResponse.json({error:"Could not set password. Try a stronger password."},{status:502});
  return NextResponse.json({ok:true});
}
