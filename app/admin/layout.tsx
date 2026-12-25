import Link from "next/link";import Image from "next/image";import type {Metadata} from "next";
import Logout from "@/components/admin/logout";
export const metadata:Metadata={title:"Admin",robots:{index:false,follow:false}};
const links:[string,string][]=[["/admin","Dashboard"],["/admin/messages","Messages / Leads"],
 ["/admin/content/services","Services"],["/admin/content/packages","Packages"],["/admin/content/use_cases","Use Cases"],
 ["/admin/content/testimonials","Testimonials"],["/admin/content/blog_posts","Blog Posts"],["/admin/content/team_members","Team Members"],
 ["/admin/content/faqs","FAQs"],["/admin/media","Media / Cloudinary"],["/admin/settings","Site Settings / SEO"]];
export default function AdminLayout({children}:{children:React.ReactNode}){
 return <div className="admin admin-shell"><aside className="side">
  <div className="admin-logo"><Image src="/images/matig-logo.svg" alt="MATIG Technologix logo" width={110} height={78} /></div>
  <strong>MATIG Technologix Admin</strong>
  <p style={{color:"#b9c6da"}}>Muhammad Mehboob — Project Manager</p>
  <p style={{color:"#b9c6da"}}>Supabase CMS · Cloudinary media</p>
  {links.map(([h,l])=><Link key={h} href={h}>{l}</Link>)}
  <a href="/" style={{background:"#12A83B",color:"#052117",fontWeight:900,marginTop:16}}>Visit Site ↗</a>
  <Logout/>
 </aside><div className="main">{children}</div></div>;
}
