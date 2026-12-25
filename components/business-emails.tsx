import { businessEmails, mailto } from "@/lib/site";

export function BusinessEmailCards({ compact = false }: { compact?: boolean }) {
  return <div className={`business-emails${compact ? " is-compact" : ""}`} aria-label="MATIG Technologix business email addresses">
    {businessEmails.map(item => <a key={item.email} className="business-email-card" href={mailto(item.email, item.subject)} aria-label={`Email ${item.name}, ${item.role}, at ${item.email}`}>
      <span className="business-email-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm8 7.4L4.6 6h14.8L12 11.4zM20 8.2l-8 5.8-8-5.8V18h16V8.2z"/></svg></span>
      <span className="business-email-copy"><small>{item.label}</small><strong>{item.name}</strong><span>{item.role}</span><em>{item.email}</em>{!compact && <span className="business-email-note">{item.note}</span>}</span>
      <span className="business-email-arrow" aria-hidden="true">→</span>
    </a>)}
  </div>;
}
