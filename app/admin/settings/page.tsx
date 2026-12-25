import {redirect} from "next/navigation";import {getAdmin} from "@/lib/admin-auth";
import SettingsForm from "@/components/admin/settings-form";
export const dynamic="force-dynamic";
export default async function Page(){ if(!(await getAdmin())) redirect("/admin/login"); return <SettingsForm/>; }
