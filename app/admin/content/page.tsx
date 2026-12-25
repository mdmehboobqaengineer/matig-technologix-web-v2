import {redirect} from "next/navigation";import {getAdmin} from "@/lib/admin-auth";

import Link from "next/link";
export const dynamic="force-dynamic";
const items:[string,string][]=[["services","Services"],["packages","Packages"],["use_cases","Use Cases"],["testimonials","Testimonials"],["blog_posts","Blog Posts"],["team_members","Team Members"],["faqs","FAQs"]];
export default async function Page(){ if(!(await getAdmin())) redirect("/admin/login");
 return <><h1>Content</h1><p>All website content is stored in Supabase. Published records appear on the public site.</p>
 <div className="grid">{items.map(([t,l])=><Link key={t} href={`/admin/content/${t}`} className="card"><h2 style={{fontSize:22}}>{l}</h2><p>Add, edit, publish or delete →</p></Link>)}</div></>; }
