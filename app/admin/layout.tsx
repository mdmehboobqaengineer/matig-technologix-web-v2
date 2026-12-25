import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Logout from "@/components/admin/logout";
import AdminNav from "@/components/admin/admin-nav";
import { cloudinaryAssets } from "@/lib/assets";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin admin-shell">
      <aside className="side">
        <Link href="/admin" className="admin-brand" aria-label="MATIG Technologix admin home">
          <span className="admin-logo">
            <Image src={cloudinaryAssets.logo} alt="MATIG Technologix logo" width={168} height={119} priority />
          </span>
          <span className="admin-brand-text">
            <strong>MATIG Technologix</strong>
            <small>Admin Panel</small>
          </span>
        </Link>
        <div className="admin-user">
          <span className="admin-avatar" aria-hidden="true">MM</span>
          <span>
            <strong>Muhammad Mehboob</strong>
            <small>Project Manager</small>
          </span>
        </div>
        <AdminNav />
        <div className="side-foot">
          <p className="side-stack">Supabase CMS · Cloudinary media</p>
          <a href="/" className="visit-site">Visit Site <span aria-hidden="true">↗</span></a>
          <Logout />
        </div>
      </aside>
      <div className="main">{children}</div>
    </div>
  );
}
