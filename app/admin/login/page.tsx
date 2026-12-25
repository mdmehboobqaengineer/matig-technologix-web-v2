import { redirect } from "next/navigation";
import Image from "next/image";
import { getAdmin } from "@/lib/admin-auth";
import LoginForm from "@/components/admin/login-form";
import { cloudinaryAssets } from "@/lib/assets";

export const dynamic = "force-dynamic";

const features = [
  ["Supabase CMS", "Edit services, blog, team, testimonials and SEO — live on the site."],
  ["Leads inbox", "Every contact-form message lands here with status and notes."],
  ["Cloudinary media", "Upload and reuse optimized images across all content."],
];

export default async function Page() {
  if (await getAdmin()) redirect("/admin");
  return (
    <div className="login-wrap">
      <section className="login-brand" aria-label="About this admin panel">
        <div className="login-logo">
          <Image src={cloudinaryAssets.logo} alt="MATIG Technologix logo" width={220} height={156} priority />
        </div>
        <p className="login-eyebrow">Support · Grow · Build</p>
        <h1>MATIG Technologix Admin</h1>
        <p className="login-lead">
          Manage the whole website from one place — content, leads, media and SEO.
        </p>
        <ul className="login-features">
          {features.map(([title, text]) => (
            <li key={title}>
              <span className="login-check" aria-hidden="true">✓</span>
              <span><strong>{title}</strong><small>{text}</small></span>
            </li>
          ))}
        </ul>
        <p className="login-owner">Muhammad Mehboob — Project Manager</p>
      </section>
      <section className="login-panel" aria-label="Sign in">
        <div className="login-card">
          <p className="login-eyebrow">Welcome back</p>
          <h2>Admin Login</h2>
          <p className="login-sub">Sign in with your Supabase admin account, or email yourself a magic link.</p>
          <LoginForm />
          <p className="login-secure">Protected by Supabase Auth · Admin access only</p>
        </div>
      </section>
    </div>
  );
}
