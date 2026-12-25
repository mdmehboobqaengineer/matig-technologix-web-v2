// Supabase PostgREST helpers. Anon key is public and protected by RLS.
// Service-role key is server-only and must never be exposed to the browser.
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
export const supabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
export const supabaseConfigured = Boolean(supabaseUrl && supabaseAnon);
export function serviceKey(){ return process.env.SUPABASE_SERVICE_ROLE_KEY || ""; }
export async function supabaseSelect<T>(table: string, query = "select=*&status=eq.published&order=sort_order.asc"): Promise<T[] | null> {
  if (!supabaseUrl || !supabaseAnon) return null;
  try {
    const res = await fetch(`${supabaseUrl}/rest/v1/${table}?${query}`, {
      headers: { apikey: supabaseAnon, Authorization: `Bearer ${supabaseAnon}` },
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as T[];
    return Array.isArray(data) && data.length ? data : null;
  } catch { return null; }
}
export async function supabaseInsert(table: string, row: Record<string, unknown>) {
  const key = serviceKey() || supabaseAnon;
  if (!supabaseUrl || !key) return { ok: false, reason: "supabase_not_configured" as const, id: undefined as string|undefined };
  try{
    const res = await fetch(`${supabaseUrl}/rest/v1/${table}`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=representation" },
      body: JSON.stringify(row),
    });
    const data:any = await res.json().catch(()=>null);
    return { ok: res.ok, reason: res.ok ? undefined : `supabase_${res.status}`, id: Array.isArray(data)?data[0]?.id:undefined };
  }catch{ return { ok:false, reason:"supabase_network", id:undefined }; }
}
// Authenticated PostgREST call using the admin user's own access token (RLS enforced).
export async function supabaseAsUser(accessToken:string, path:string, init:RequestInit={}){
  const res = await fetch(`${supabaseUrl}/rest/v1/${path}`, {
    ...init,
    headers: { apikey: supabaseAnon, Authorization: `Bearer ${accessToken}`, "Content-Type":"application/json", Prefer:"return=representation", ...(init.headers||{}) },
    cache:"no-store",
  });
  const text = await res.text();
  let data:any=null; try{ data=text?JSON.parse(text):null; }catch{ data=text; }
  return { ok:res.ok, status:res.status, data };
}
