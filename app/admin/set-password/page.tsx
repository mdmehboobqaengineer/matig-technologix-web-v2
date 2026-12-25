import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/admin-auth";
import SetPasswordForm from "@/components/admin/set-password-form";

export const dynamic = "force-dynamic";

export default async function Page() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return (
    <div>
      <p className="login-eyebrow">MATIG Technologix Admin</p>
      <h2>Set your admin password</h2>
      <p className="login-sub">
        Signed in as {admin.user.email}. Set a password so you can sign in
        directly next time, or keep using magic links.
      </p>
      <div className="login-card" style={{ marginTop: 20 }}>
        <SetPasswordForm />
      </div>
    </div>
  );
}
