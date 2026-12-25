import {NextResponse} from "next/server";
import {getAdmin} from "@/lib/admin-auth";
import {supabaseAsUser} from "@/lib/supabase";
import {ADMIN_TABLES,cleanRow} from "@/lib/admin-tables";
export async function PATCH(req:Request,{params}:{params:Promise<{table:string;id:string}>}){
  const {table,id}=await params; if(!ADMIN_TABLES[table]) return NextResponse.json({error:"Unknown table"},{status:404});
  const admin=await getAdmin(); if(!admin) return NextResponse.json({error:"Unauthorized"},{status:401});
  const row=cleanRow(table,await req.json().catch(()=>({})));
  const r=await supabaseAsUser(admin.accessToken,`${table}?id=eq.${encodeURIComponent(id)}`,{method:"PATCH",body:JSON.stringify(row)});
  if(!r.ok) return NextResponse.json({error:"Could not update record",detail:r.data},{status:502});
  return NextResponse.json({row:Array.isArray(r.data)?r.data[0]:r.data});
}
export async function DELETE(req:Request,{params}:{params:Promise<{table:string;id:string}>}){
  const {table,id}=await params; if(!ADMIN_TABLES[table]) return NextResponse.json({error:"Unknown table"},{status:404});
  const admin=await getAdmin(); if(!admin) return NextResponse.json({error:"Unauthorized"},{status:401});
  const r=await supabaseAsUser(admin.accessToken,`${table}?id=eq.${encodeURIComponent(id)}`,{method:"DELETE",headers:{Prefer:"return=minimal"}});
  if(!r.ok) return NextResponse.json({error:"Could not delete record",detail:r.data},{status:502});
  return NextResponse.json({ok:true});
}
