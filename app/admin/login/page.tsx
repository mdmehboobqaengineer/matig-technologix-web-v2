import {redirect} from "next/navigation";import {getAdmin} from "@/lib/admin-auth";
import LoginForm from "@/components/admin/login-form";
export const dynamic="force-dynamic";
export default async function Page(){ if(await getAdmin()) redirect("/admin"); return <><h1>Admin Login</h1><p>Sign in with your Supabase admin account, or email yourself a magic link.</p><LoginForm/></>; }
