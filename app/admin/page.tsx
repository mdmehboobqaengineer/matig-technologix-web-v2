import {redirect} from "next/navigation";import {getAdmin} from "@/lib/admin-auth";
import Dashboard from "@/components/admin/dashboard";
export const dynamic="force-dynamic";
export default async function Page(){ if(!(await getAdmin())) redirect("/admin/login"); return <Dashboard/>; }
