import {NextResponse} from "next/server";
import {getAdmin} from "@/lib/admin-auth";
import {supabaseAsUser} from "@/lib/supabase";
import {ADMIN_TABLES,cleanRow} from "@/lib/admin-tables";
export async function GET(req:Request,{params}:{params:Promise<{table:string}>}){
  const {table}=await params; const cfg=ADMIN_TABLES[table];
  if(!cfg) return NextResponse.json({error:"Unknown table"},{status:404});
  const admin=await getAdmin(); if(!admin) return NextResponse.json({error:"Unauthorized"},{status:401});
  const r=await supabaseAsUser(admin.accessToken,`${table}?select=*&order=${cfg.order}`);
  if(!r.ok) return NextResponse.json({error:"Could not load records. Has the Supabase schema been run?",detail:r.data},{status:502});
  return NextResponse.json({rows:r.data});
}
export async function POST(req:Request,{params}:{params:Promise<{table:string}>}){
  const {table}=await params; if(!ADMIN_TABLES[table]) return NextResponse.json({error:"Unknown table"},{status:404});
  const admin=await getAdmin(); if(!admin) return NextResponse.json({error:"Unauthorized"},{status:401});
  const row=cleanRow(table,await req.json().catch(()=>({})));
  const r=await supabaseAsUser(admin.accessToken,table,{method:"POST",body:JSON.stringify(row)});
  if(!r.ok) return NextResponse.json({error:"Could not create record",detail:r.data},{status:502});
  return NextResponse.json({row:Array.isArray(r.data)?r.data[0]:r.data});
}
