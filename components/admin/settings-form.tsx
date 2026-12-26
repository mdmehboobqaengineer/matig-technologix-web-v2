"use client";
import {useEffect,useState} from "react";
const F:[string,string,string?][]=[
 ["site_name","Site name"],["tagline","Tagline"],["logo_url","Logo URL"],["team_image_url","Team image URL"],
 ["contact_email","Contact email"],["whatsapp_number","WhatsApp number"],["booking_url","Booking URL"],
 ["linkedin_url","LinkedIn URL"],["upwork_url","Upwork URL"],["facebook_url","Facebook URL"],
 ["hero_eyebrow","Hero eyebrow"],["hero_title","Hero title"],["hero_text","Hero text","textarea"],
 ["seo_title","SEO title"],["seo_description","SEO description","textarea"]];
export default function SettingsForm(){
  const [s,setS]=useState<any>(null); const [msg,setMsg]=useState("Loading…");
  useEffect(()=>{fetch("/api/admin/settings").then(async r=>{const d=await r.json().catch(()=>({}));
    if(r.ok){setS(d.settings||{});setMsg(d.settings?"":"No settings row yet — save to create it.");}else setMsg(d.error||"Could not load settings.");});},[]);
  if(!s) return <><h1>Site Settings / SEO</h1><p className="notice">Business emails: public hello@matigtechnologix.online · admin inbox admin@matigtechnologix.online (kept in admin context, not promoted publicly). Lead email alerts: set RESEND_API_KEY in Vercel (server-only); optional CONTACT_NOTIFICATION_EMAIL (default hello@matigtechnologix.online,mehboob@matigtechnologix.online) and CONTACT_FROM_EMAIL (default MATIG Technologix &lt;hello@matigtechnologix.online&gt;).</p><p className="notice">{msg}</p></>;
  async function save(e:React.FormEvent<HTMLFormElement>){ e.preventDefault();
    const fd=new FormData(e.currentTarget); const body:any={};
    for(const [n] of F) body[n]=fd.get(n);
    try{ body.proof=JSON.parse(String(fd.get("proof")||"[]")); }catch{ setMsg("Proof stats must be valid JSON."); return; }
    const r=await fetch("/api/admin/settings",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
    const d=await r.json().catch(()=>({})); setMsg(r.ok?"Settings saved. Site updates within about a minute.":(d.error||"Save failed."));
    if(r.ok) setS(d.settings);
  }
  return <><h1>Site Settings / SEO</h1><p className="notice">Business emails: public hello@matigtechnologix.online · admin inbox admin@matigtechnologix.online (kept in admin context, not promoted publicly). Lead email alerts: set RESEND_API_KEY in Vercel (server-only); optional CONTACT_NOTIFICATION_EMAIL (default hello@matigtechnologix.online,mehboob@matigtechnologix.online) and CONTACT_FROM_EMAIL (default MATIG Technologix &lt;hello@matigtechnologix.online&gt;).</p>{msg&&<p className="notice" role="status">{msg}</p>}
  <div className="card editor"><form className="form" onSubmit={save}>
   {F.map(([n,l,t])=><label key={n} className={t==="textarea"?"full":""}>{l}
     {t==="textarea"?<textarea name={n} rows={4} defaultValue={s[n]||""}/>:<input name={n} defaultValue={s[n]||""}/>}</label>)}
   <label className="full">Proof stats JSON<textarea name="proof" rows={5} defaultValue={JSON.stringify(s.proof||[],null,1)}/></label>
   <div className="full"><button className="btn primary">Save settings</button></div>
  </form></div></>;
}
