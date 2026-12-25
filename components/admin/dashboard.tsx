"use client";
import {useEffect,useState} from "react"; import Link from "next/link";
export default function Dashboard(){
  const [d,setD]=useState<any>(null); const [msg,setMsg]=useState("Loading…");
  useEffect(()=>{fetch("/api/admin/dashboard").then(async r=>{const j=await r.json().catch(()=>({}));
    if(r.ok){setD(j);setMsg("");}else setMsg(j.error||"Could not load dashboard.");});},[]);
  if(!d) return <><h1>Dashboard</h1><p className="notice">{msg}</p></>;
  const cards=[["New messages",d.newMessages,"/admin/messages"],["Services",d.counts.services,"/admin/content/services"],
   ["Packages",d.counts.packages,"/admin/content/packages"],["Use Cases",d.counts.use_cases,"/admin/content/use_cases"],
   ["Testimonials",d.counts.testimonials,"/admin/content/testimonials"],["Blog Posts",d.counts.blog_posts,"/admin/content/blog_posts"],
   ["Team",d.counts.team_members,"/admin/content/team_members"],["Media",d.counts.media_assets,"/admin/media"]];
  return <><h1>Dashboard</h1><p>Welcome, {d.admin.email} ({d.admin.role}). All website content below is connected to Supabase.</p>
  <div className="stats">{cards.map(([l,v,h]:any)=><Link key={l} href={h} className="card stat-card"><strong style={{fontSize:30}}>{v??"—"}</strong><p>{l}</p></Link>)}</div>
  <h2 style={{marginTop:34}}>Latest messages</h2>
  {d.recent?.length?<div className="table-wrap"><table className="table"><thead><tr><th>Lead</th><th>Service</th><th>Status</th></tr></thead>
   <tbody>{d.recent.map((r:any)=><tr key={r.id}><td><strong>{r.name}</strong><br/><small>{r.email}</small></td><td>{r.service||r.type}</td><td><span className="pill">{r.status}</span></td></tr>)}</tbody></table></div>
   :<p>No messages yet. Contact form submissions will appear here.</p>}
  </>;
}
