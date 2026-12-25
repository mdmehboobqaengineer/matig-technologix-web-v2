"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links: [string, string, string][] = [
  ["/admin", "Dashboard", "▦"],
  ["/admin/messages", "Messages / Leads", "✉"],
  ["/admin/content/services", "Services", "◆"],
  ["/admin/content/packages", "Packages", "▤"],
  ["/admin/content/use_cases", "Use Cases", "◎"],
  ["/admin/content/testimonials", "Testimonials", "★"],
  ["/admin/content/blog_posts", "Blog Posts", "✎"],
  ["/admin/content/team_members", "Team Members", "◉"],
  ["/admin/content/faqs", "FAQs", "?"],
  ["/admin/media", "Media / Cloudinary", "▣"],
  ["/admin/settings", "Site Settings / SEO", "⚙"],
];

export default function AdminNav() {
  const path = usePathname();
  return (
    <nav className="side-nav" aria-label="Admin">
      {links.map(([href, label, icon]) => {
        const active = href === "/admin" ? path === "/admin" : path.startsWith(href);
        return (
          <Link key={href} href={href} className={active ? "side-link is-active" : "side-link"} aria-current={active ? "page" : undefined}>
            <span className="side-icon" aria-hidden="true">{icon}</span>
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
