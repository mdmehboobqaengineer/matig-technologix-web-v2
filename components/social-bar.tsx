type Settings = { linkedin?: string; upwork?: string; facebook?: string; whatsapp?: string; email?: string };

const paths: Record<string, string> = {
  linkedin: "M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z",
  facebook: "M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z",
  whatsapp: "M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.89 1.22 3.09.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35zM12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 1 1 8.38 4.63zm0-21.79C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9C23.94 5.34 18.6 0 12.05 0z",
  mail: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm8 7.4L4.6 6h14.8L12 11.4zM20 8.2l-8 5.8-8-5.8V18h16V8.2z",
};

function Icon({ name }: { name: string }) {
  if (name === "upwork") return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M18.6 12.9c-.9 0-1.7.3-2.4.8l-2.5-4.1h3V7.2h-4.5L9.7 3H7.2l3.5 5.7H7.4c-.9 0-1.6.3-2.1.9-.5.6-.7 1.3-.7 2.2 0 1 .3 1.8.9 2.4.6.6 1.3.9 2.2.9.7 0 1.4-.2 2-.7l1.1 1.8-2.1 3.4h2.7l1-1.6 1 1.6h2.7l-2.5-4.1c.5-.4 1.1-.6 1.8-.6 1.4 0 2.5 1.1 2.5 2.5 0 .6-.2 1.2-.6 1.7l1.8 1.1c.6-.8 1-1.8 1-2.8 0-2.6-2.1-4.7-4.7-4.7zM7.6 13.5c-.9 0-1.6-.7-1.6-1.6s.7-1.6 1.6-1.6h1.7l1.6 2.6c-.5.4-1 .6-1.6.6H7.6z"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d={paths[name]} /></svg>;
}

export function SocialBar({ settings, variant = "footer" }: { settings: Settings; variant?: "topbar" | "footer" }) {
  const wa = String(settings.whatsapp || "").replace(/[^0-9]/g, "");
  const items = [
    settings.linkedin && { key: "linkedin", label: "LinkedIn", href: settings.linkedin },
    settings.upwork && { key: "upwork", label: "Upwork", href: settings.upwork },
    settings.facebook && { key: "facebook", label: "Facebook", href: settings.facebook },
    wa && { key: "whatsapp", label: "WhatsApp", href: `https://wa.me/${wa}` },
    settings.email && { key: "mail", label: "Email", href: `mailto:${settings.email}?subject=${encodeURIComponent("New inquiry for MATIG Technologix")}` },
  ].filter(Boolean) as { key: string; label: string; href: string }[];
  return <div className={`social-bar social-${variant}`} aria-label="MATIG Technologix social profiles">
    {items.map(item => <a key={item.key} className={`social-btn social-${item.key}`} href={item.href} target={item.href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer" aria-label={`MATIG Technologix on ${item.label}`} title={item.label}><span className="social-icon"><Icon name={item.key} /></span><span className="social-label">{item.label}</span></a>)}
  </div>;
}

export function LinkedInButton({ href, name, compact = false }: { href?: string; name: string; compact?: boolean }) {
  if (!href) return <span className="member-linkedin is-unavailable" aria-label={`LinkedIn profile unavailable for ${name}`} title="LinkedIn profile unavailable"><span className="social-icon"><Icon name="linkedin" /></span>{!compact && <span>LinkedIn unavailable</span>}</span>;
  return <a className="member-linkedin" href={href} target="_blank" rel="noopener noreferrer" aria-label={`Connect with ${name} on LinkedIn`} title={`Connect with ${name} on LinkedIn`}><span className="social-icon"><Icon name="linkedin" /></span>{!compact && <span>Connect on LinkedIn</span>}</a>;
}

export function EmailButton({ email, name, compact = false }: { email?: string; name: string; compact?: boolean }) {
  if (!email) return null;
  const href = `mailto:${email}?subject=${encodeURIComponent(`Inquiry for ${name} — MATIG Technologix`)}`;
  return <a className="member-email" href={href} aria-label={`Email ${name} at ${email}`} title={`Email ${name}: ${email}`}><span className="social-icon"><Icon name="mail" /></span>{!compact && <span>{email}</span>}</a>;
}
