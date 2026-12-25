"use client";
import { useState } from "react";
import Image from "next/image";
import { businessEmails, mailto } from "@/lib/site";


export function BusinessEmailCards({ compact = false }: { compact?: boolean }) {
  const [copied, setCopied] = useState("");
  async function copy(email: string) {
    try { await navigator.clipboard.writeText(email); setCopied(email); setTimeout(() => setCopied(""), 2000); } catch { setCopied(""); }
  }
  return (
    <div className={`business-emails${compact ? " is-compact" : ""}`} aria-label="MATIG Technologix business email addresses">
      {businessEmails.map(item => (
        <article key={item.email} className="business-email-card">
          <span className={`business-email-avatar${item.imageKind === "logo" ? " is-logo" : ""}`}><Image src={item.image} alt={item.imageAlt} width={144} height={144} sizes="72px" /></span>
          <span className="business-email-copy">
            <small>{item.label}</small>
            <strong>{item.name}</strong>
            <span className="business-email-role">{item.role}</span>
          </span>
          <a className="business-email-address" href={mailto(item.email, item.subject)} aria-label={`Email ${item.name}, ${item.role}, at ${item.email}`}>{item.email}</a>
          {!compact && <span className="business-email-note">{item.note}</span>}
          <span className="business-email-actions">
            <button type="button" className="business-email-btn" onClick={() => copy(item.email)} aria-label={`Copy ${item.email}`}>
              {copied === item.email ? "Copied ✓" : "Copy"}
            </button>
            <a className="business-email-btn is-mail" href={mailto(item.email, item.subject)} aria-label={`Send email to ${item.name}`}>Email →</a>
          </span>
        </article>
      ))}
    </div>
  );
}
