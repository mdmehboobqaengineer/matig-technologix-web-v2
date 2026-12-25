import { NextResponse } from "next/server";
import { supabaseInsert } from "@/lib/supabase";

export async function POST(req: Request) {
  let b: any;
  try { b = await req.json(); } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  if (b.honeypot) return NextResponse.json({ ok: true });
  const email = String(b.email || "").trim().toLowerCase().slice(0, 200);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ error: "Valid email is required" }, { status: 400 });
  }
  const source = String(b.source_page || "/blog").slice(0, 120);
  const result = await supabaseInsert("newsletter_subscribers", { email, source_page: source });
  // Duplicate email (unique constraint) still counts as subscribed.
  if (!result.ok && result.reason !== "supabase_not_configured" && result.reason !== "supabase_409") {
    return NextResponse.json({ error: "Could not subscribe" }, { status: 502 });
  }
  return NextResponse.json({ ok: true, stored: result.ok });
}
