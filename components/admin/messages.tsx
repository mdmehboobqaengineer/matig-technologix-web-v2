"use client";
import { useEffect, useState } from "react";
import { budgetLabel, budgetOptions, normalizeBudget, normalizePackage, packageLabel, packageOptions } from "@/lib/contact-options";

export default function Messages() {
  const [rows, setRows] = useState<any[]>([]);
  const [sel, setSel] = useState<any | null>(null);
  const [filter, setFilter] = useState("all");
  const [packageFilter, setPackageFilter] = useState("all");
  const [budgetFilter, setBudgetFilter] = useState("all");
  const [msg, setMsg] = useState("Loading…");

  async function load() {
    const r = await fetch("/api/admin/contact_messages");
    const d = await r.json().catch(() => ({}));
    if (r.ok) {
      setRows(d.rows || []);
      setMsg("");
    } else setMsg(d.error || "Could not load messages.");
  }
  useEffect(() => { load(); }, []);

  async function patch(id: string, body: any) {
    const r = await fetch(`/api/admin/contact_messages/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (r.ok) {
      setMsg("Updated.");
      load();
      const d = await r.json().catch(() => ({}));
      if (d.row) setSel(d.row);
    } else setMsg("Update failed.");
  }

  async function del(id: string) {
    if (!confirm("Delete this message permanently?")) return;
    const r = await fetch(`/api/admin/contact_messages/${id}`, { method: "DELETE" });
    if (r.ok) {
      setSel(null);
      setMsg("Deleted.");
      load();
    }
  }

  const shown = rows.filter((r) =>
    (filter === "all" || r.status === filter) &&
    (packageFilter === "all" || normalizePackage(r.package) === packageFilter) &&
    (budgetFilter === "all" || normalizeBudget(r.budget) === budgetFilter),
  );

  const replySubject = sel?.package
    ? `Re: ${packageLabel(sel.package)} package pricing — MATIG Technologix`
    : "Re: Your message to MATIG Technologix";
  const replyBody = sel
    ? [
        `Hi ${String(sel.name || "").trim().split(/\s+/)[0] || "there"},`,
        "",
        sel.package
          ? `Thanks for your interest in our ${packageLabel(sel.package)} package${sel.budget ? ` (budget: ${budgetLabel(sel.budget)})` : ""}. We have your message and will reply with pricing and next steps within one business day.`
          : "Thanks for contacting MATIG Technologix. We have your message and will reply with next steps within one business day.",
        "",
        "To help us scope the right team, could you share your current ticket volume / goals and the tools you use (Zendesk, Shopify, 17TRACK)?",
        "",
        "Best regards,",
        "MATIG Technologix",
        "Support · Grow · Build",
        "hello@matigtechnologix.online",
      ].join("\n")
    : "";
  const replyHref = sel
    ? `mailto:${sel.email}?subject=${encodeURIComponent(replySubject)}&body=${encodeURIComponent(replyBody)}`
    : "#";

  function replyAndMark() {
    if (sel && (sel.status === "new" || sel.status === "in_progress")) {
      patch(sel.id, { status: "replied" });
    }
  }

  return <>
    <h1>Messages / Leads</h1>
    <p>Website contact, free audit, package and booking inquiries from Supabase. Package and budget selections show on every lead. New leads are also emailed to hello@matigtechnologix.online and mehboob@matigtechnologix.online once RESEND_API_KEY is set in Vercel; replying from that email goes straight to the client.</p>
    {msg && <p className="notice" role="status">{msg}</p>}
    <div className="actions">
      {["all", "new", "in_progress", "replied", "won", "lost", "spam"].map((s) => (
        <button key={s} className={`btn small-btn ${filter === s ? "primary" : ""}`} onClick={() => setFilter(s)}>
          {s.replace("_", " ")}
        </button>
      ))}
    </div>
    <div className="admin-lead-filters">
      <label>Package
        <select value={packageFilter} onChange={(e) => setPackageFilter(e.target.value)}>
          <option value="all">All packages</option>
          {packageOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
      </label>
      <label>Monthly budget
        <select value={budgetFilter} onChange={(e) => setBudgetFilter(e.target.value)}>
          <option value="all">All budgets</option>
          {budgetOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
      </label>
      <span className="pill">{shown.length} lead{shown.length === 1 ? "" : "s"}</span>
    </div>
    <div className="admin-split">
      <div className="table-wrap">
        <table className="table">
          <thead><tr><th>Lead</th><th>Package / Budget</th><th>Type / Service</th><th>Status</th><th>Priority</th><th>Date</th></tr></thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.id} onClick={() => setSel(r)} style={{ cursor: "pointer", background: sel?.id === r.id ? "#eef4ff" : "" }}>
                <td><strong>{r.name}</strong><br /><small>{r.email}{r.country ? ` · ${r.country}` : ""}</small></td>
                <td>
                  {r.package ? <span className="pill lead-package-pill">{packageLabel(r.package)}</span> : <small>No package</small>}
                  <br />
                  {r.budget ? <span className="pill lead-budget-pill">{budgetLabel(r.budget)}</span> : <small>No budget</small>}
                </td>
                <td>{r.type}<br /><small>{r.service || ""}</small></td>
                <td><span className="pill">{r.status}</span></td>
                <td>{r.priority}</td>
                <td>{r.created_at ? new Date(r.created_at).toLocaleDateString() : ""}</td>
              </tr>
            ))}
            {!shown.length && <tr><td colSpan={6}>No messages in this view.</td></tr>}
          </tbody>
        </table>
      </div>
      {sel && (
        <div className="card editor">
          <h2>{sel.name}</h2>
          <div className="lead-detail-badges">
            {sel.package && <span className="pill lead-package-pill">Package: {packageLabel(sel.package)}</span>}
            {sel.budget && <span className="pill lead-budget-pill">Budget: {budgetLabel(sel.budget)}</span>}
            {sel.service && <span className="pill">Service: {sel.service}</span>}
            <span className="pill">{sel.type}</span>
          </div>
          {sel.budget_note && <p className="lead-budget-note"><strong>Budget note:</strong> {sel.budget_note}</p>}
          <p>
            <a href={`mailto:${sel.email}`}><strong>{sel.email}</strong></a>
            {sel.company && <> · {sel.company}</>}
            {sel.website && <> · <a href={sel.website} target="_blank" rel="noreferrer">{sel.website}</a></>}
          </p>
          {sel.source_page && <p><small>Source: {sel.source_page}</small></p>}
          <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.7 }}>{sel.message}</p>
          <form
            className="form"
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              patch(sel.id, {
                status: fd.get("status"),
                priority: fd.get("priority"),
                assigned_to: fd.get("assigned_to") || null,
                internal_notes: fd.get("internal_notes"),
              });
            }}
          >
            <label>Status
              <select name="status" defaultValue={sel.status}>
                {["new", "in_progress", "replied", "won", "lost", "spam"].map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <label>Priority
              <select name="priority" defaultValue={sel.priority}>
                {["low", "medium", "high"].map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <label className="full">Assigned to (admin user UUID, optional)<input name="assigned_to" defaultValue={sel.assigned_to || ""} /></label>
            <label className="full">Internal notes<textarea name="internal_notes" rows={4} defaultValue={sel.internal_notes || ""} /></label>
            <div className="full actions">
              <button className="btn primary">Save</button>
              <a className="btn" href={replyHref} onClick={replyAndMark}>Reply by email</a>
              {sel.status !== "replied" && (
                <button className="btn" type="button" onClick={() => patch(sel.id, { status: "replied" })}>Mark replied</button>
              )}
              <button className="btn danger" type="button" onClick={() => del(sel.id)}>Delete</button>
            </div>
          </form>
        </div>
      )}
    </div>
  </>;
}
