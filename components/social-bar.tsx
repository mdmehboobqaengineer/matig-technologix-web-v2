type Settings = { linkedin?: string; upwork?: string; facebook?: string; whatsapp?: string; email?: string };

const paths: Record<string, string> = {
  linkedin: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z",
  upwork: "M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06a2.705 2.705 0 0 1 2.703 2.703 2.707 2.707 0 0 1-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112a2.551 2.551 0 0 1-2.547 2.548 2.55 2.55 0 0 1-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z",
  facebook: "M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z",
  whatsapp: "M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.89 1.22 3.09.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35zM12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 1 1 8.38 4.63zm0-21.79C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9C23.94 5.34 18.6 0 12.05 0z",
  mail: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm8 7.4L4.6 6h14.8L12 11.4zM20 8.2l-8 5.8-8-5.8V18h16V8.2z",
};

export function SocialIcon({ name }: { name: string }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d={paths[name]} /></svg>;
}

function Icon({ name }: { name: string }) {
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

export function UpworkButton({ href, label = "View Upwork agency profile", className = "" }: { href: string; label?: string; className?: string }) {
  return <a className={`btn btn-upwork ${className}`.trim()} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`}><span className="btn-upwork-icon"><Icon name="upwork" /></span><span>{label}</span><span className="btn-upwork-arrow" aria-hidden="true">→</span></a>;
}
