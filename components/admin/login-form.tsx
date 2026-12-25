"use client";
import { useEffect, useState } from "react";

export default function LoginForm() {
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => { // invite / magic-link redirect tokens in hash
    const h = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const at = h.get("access_token"), rt = h.get("refresh_token");
    const err = h.get("error_description");
    if (err) setMsg(decodeURIComponent(err.replace(/\+/g, " ")));
    if (at) {
      setMsg("Signing you in…");
      fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ access_token: at, refresh_token: rt, expires_in: Number(h.get("expires_in") || 3600) }),
      }).then(r => {
        if (r.ok) window.location.href = (h.get("type") === "invite" || h.get("type") === "recovery") ? "/admin/set-password" : "/admin";
        else setMsg("This link is not for an admin account.");
      });
    }
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setMsg("");
    const fd = new FormData(e.currentTarget);
    const mode = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") || "password";
    const r = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: fd.get("email"), password: fd.get("password"), mode }),
    });
    const d = await r.json().catch(() => ({})); setBusy(false);
    if (r.ok && mode === "password") window.location.href = "/admin";
    else setMsg(d.message || d.error || "Sign-in failed.");
  }

  return (
    <form className="login-form" onSubmit={submit}>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" placeholder="muhammadmehboobceo@gmail.com" />
      </label>
      <label>
        Password
        <span className="password-field">
          <input name="password" type={show ? "text" : "password"} autoComplete="current-password" placeholder="Your admin password" />
          <button type="button" className="password-toggle" onClick={() => setShow(s => !s)} aria-pressed={show}>
            {show ? "Hide" : "Show"}
          </button>
        </span>
      </label>
      <button className="btn primary login-submit" name="mode" value="password" disabled={busy}>
        {busy ? "Please wait…" : "Sign in"}
      </button>
      <div className="login-divider" aria-hidden="true"><span>or</span></div>
      <button className="btn login-magic" name="mode" value="magic" disabled={busy} formNoValidate>
        Email me a magic link
      </button>
      {msg && <p className="login-msg" role="status" aria-live="polite">{msg}</p>}
    </form>
  );
}
