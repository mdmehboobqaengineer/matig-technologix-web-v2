import { cookies } from "next/headers";
import { supabaseUrl, supabaseAnon, serviceKey } from "@/lib/supabase";
export const ACCESS_COOKIE="matig_admin_access";
export const REFRESH_COOKIE="matig_admin_refresh";
export type AdminUser={id:string;email:string;role:string};
async function fetchUser(token:string){
  if(!supabaseUrl||!supabaseAnon||!token) return null;
  const r=await fetch(`${supabaseUrl}/auth/v1/user`,{headers:{apikey:supabaseAnon,Authorization:`Bearer ${token}`},cache:"no-store"});
  if(!r.ok) return null; return r.json();
}
async function refresh(refreshToken:string){
  const r=await fetch(`${supabaseUrl}/auth/v1/token?grant_type=refresh_token`,{method:"POST",headers:{apikey:supabaseAnon,"Content-Type":"application/json"},body:JSON.stringify({refresh_token:refreshToken}),cache:"no-store"});
  if(!r.ok) return null; return r.json();
}
// Verify an access token belongs to a user listed in admin_users.
export async function verifyAdminToken(access:string):Promise<{user:AdminUser;accessToken:string}|null>{
  const user:any=access?await fetchUser(access):null;
  if(!user?.id) return null;
  // Service key if available, else user's own token (RLS: admin can read admin_users; also allow self-read policy in schema).
  const key=serviceKey()||access;
  const r=await fetch(`${supabaseUrl}/rest/v1/admin_users?select=user_id,email,role&user_id=eq.${user.id}`,{headers:{apikey:serviceKey()?key:supabaseAnon,Authorization:`Bearer ${key}`},cache:"no-store"});
  if(!r.ok) return null;
  const rows=await r.json().catch(()=>[]);
  if(!Array.isArray(rows)||!rows[0]) return null;
  return { user:{id:user.id,email:rows[0].email||user.email,role:rows[0].role||"admin"}, accessToken:access };
}
export async function getAdmin():Promise<{user:AdminUser;accessToken:string}|null>{
  const jar=await cookies();
  let access=jar.get(ACCESS_COOKIE)?.value||"";
  const refreshToken=jar.get(REFRESH_COOKIE)?.value||"";
  let admin=access?await verifyAdminToken(access):null;
  if(!admin && refreshToken){
    const s=await refresh(refreshToken);
    if(s?.access_token) admin=await verifyAdminToken(s.access_token);
  }
  return admin;
}
export function sessionCookies(session:any){
  const secure=process.env.NODE_ENV==="production";
  const base={httpOnly:true,sameSite:"lax" as const,secure,path:"/"};
  return [
    {name:ACCESS_COOKIE,value:session.access_token,options:{...base,maxAge:session.expires_in||3600}},
    {name:REFRESH_COOKIE,value:session.refresh_token||"",options:{...base,maxAge:60*60*24*30}},
  ];
}
