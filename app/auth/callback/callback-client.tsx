"use client";
import { useEffect, useState } from "react";

// Landing page for Supabase magic-link / invite / recovery redirects.
// Tokens arrive in the URL hash (implicit flow) or as ?code= (PKCE).
// We post them to /api/admin/session, which verifies admin_users
// membership and stores httpOnly cookies, then go to the admin panel.
export default function CallbackClient() {
  const [error, setError] = useState("");

  useEffect(() => {
    const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const query = new URLSearchParams(window.location.search);
    const type = hash.get("type") || query.get("type") || "";
    const nextParam = query.get("next") || "";
    // Only allow internal admin destinations.
    const next = nextParam.startsWith("/admin")
      ? nextParam
      : type === "invite" || type === "recovery"
        ? "/admin/set-password"
        : "/admin";

    const errDesc = hash.get("error_description") || query.get("error_description");
    if (errDesc) {
      setError(decodeURIComponent(errDesc.replace(/\+/g, " ")));
      return;
    }

    const accessToken = hash.get("access_token");
    const code = query.get("code");
    if (!accessToken && !code) {
      setError("This sign-in link is missing its session. Request a new magic link.");
      return;
    }

    const body = accessToken
      ? {
          access_token: accessToken,
          refresh_token: hash.get("refresh_token"),
          expires_in: Number(hash.get("expires_in") || 3600),
        }
      : { code };

    fetch("/api/admin/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
      .then(async (r) => {
        if (r.ok) {
          window.location.replace(next);
        } else {
          const d = await r.json().catch(() => ({}));
          setError(d.error || "Could not sign you in. Request a new magic link.");
        }
      })
      .catch(() => setError("Network error. Please try the link again."));
  }, []);

  return (
    <div className="login-panel" style={{ minHeight: "100vh" }}>
      <div className="login-card" role="status" aria-live="polite">
        <p className="login-eyebrow">MATIG Technologix Admin</p>
        <h2>{error ? "Sign-in link problem" : "Signing you in…"}</h2>
        <p className="login-sub">
          {error || "Verifying your admin session and opening the admin panel."}
        </p>
        {error && (
          <a className="btn primary" href="/admin/login">
            Back to admin login
          </a>
        )}
      </div>
    </div>
  );
}
