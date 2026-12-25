// Supabase PostgREST helpers. Anon key is public and protected by RLS.
// Service-role key is server-only and must never be exposed to the browser.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const supabaseConfigured = Boolean(url && anon);
export async function supabaseSelect<T>(table: string, query = "select=*&status=eq.published&order=sort_order.asc"): Promise<T[] | null> {
  if (!url || !anon) return null;
  try {
    const res = await fetch(`${url}/rest/v1/${table}?${query}`, {
      headers: { apikey: anon, Authorization: `Bearer ${anon}` },
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as T[];
    return Array.isArray(data) && data.length ? data : null;
  } catch { return null; }
}
export async function supabaseInsert(table: string, row: Record<string, unknown>) {
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const key = service || anon;
  if (!url || !key) return { ok: false, reason: "supabase_not_configured" as const };
  const res = await fetch(`${url}/rest/v1/${table}`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify(row),
  });
  return { ok: res.ok, reason: res.ok ? undefined : `supabase_${res.status}` };
}
