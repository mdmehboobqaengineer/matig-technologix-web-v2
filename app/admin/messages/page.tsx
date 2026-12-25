import {redirect} from "next/navigation";import {getAdmin} from "@/lib/admin-auth";
import Messages from "@/components/admin/messages";
export const dynamic="force-dynamic";
export default async function Page(){ if(!(await getAdmin())) redirect("/admin/login"); return <Messages/>; }
