import {redirect} from "next/navigation";import {getAdmin} from "@/lib/admin-auth";
import Media from "@/components/admin/media";
export const dynamic="force-dynamic";
export default async function Page(){ if(!(await getAdmin())) redirect("/admin/login"); return <Media/>; }
