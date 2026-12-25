"use client";
import { useState } from "react";

export default function SetPasswordForm() {
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const password = String(fd.get("password") || "");
    const confirm = String(fd.get("confirm") || "");
    if (password.length < 8) { setMsg("Password must be at least 8 characters."); return; }
    if (password !== confirm) { setMsg("Passwords do not match."); return; }
    setBusy(true); setMsg("");
    const r = await fetch("/api/admin/password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const d = await r.json().catch(() => ({}));
    setBusy(false);
    if (r.ok) window.location.href = "/admin";
    else setMsg(d.error || "Could not set password.");
  }

  return (
    <form className="login-form" onSubmit={submit}>
      <label>
        New password
        <input name="password" type="password" required minLength={8} autoComplete="new-password" placeholder="At least 8 characters" />
      </label>
      <label>
        Confirm password
        <input name="confirm" type="password" required minLength={8} autoComplete="new-password" placeholder="Repeat new password" />
      </label>
      <button className="btn primary login-submit" disabled={busy}>
        {busy ? "Saving…" : "Set password & open admin"}
      </button>
      {msg && <p className="login-msg" role="status" aria-live="polite">{msg}</p>}
    </form>
  );
}
