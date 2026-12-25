import {redirect} from "next/navigation";import {getAdmin} from "@/lib/admin-auth";

import {notFound} from "next/navigation";
import Manager,{CONFIGS} from "@/components/admin/manager";
export const dynamic="force-dynamic";
export default async function Page({params}:{params:Promise<{type:string}>}){
  const {type}=await params;
  if(!CONFIGS[type]) notFound();
  if(!(await getAdmin())) redirect("/admin/login");
  return <Manager table={type}/>;
}
