"use client";
import {useEffect,useState} from "react";
export default function LoginForm(){
  const [msg,setMsg]=useState(""); const [busy,setBusy]=useState(false);
  useEffect(()=>{ // invite / magic-link redirect tokens in hash
    const h=new URLSearchParams(window.location.hash.replace(/^#/,""));
    const at=h.get("access_token"), rt=h.get("refresh_token");
    if(at){ setMsg("Signing you in…");
      fetch("/api/admin/session",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({access_token:at,refresh_token:rt,expires_in:Number(h.get("expires_in")||3600)})})
      .then(r=>{ if(r.ok) window.location.href="/admin"; else setMsg("This link is not for an admin account."); });
    }
  },[]);
  async function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault(); setBusy(true); setMsg("");
    const fd=new FormData(e.currentTarget);
    const mode=(e.nativeEvent as SubmitEvent).submitter?.getAttribute("value")||"password";
    const r=await fetch("/api/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:fd.get("email"),password:fd.get("password"),mode})});
    const d=await r.json().catch(()=>({})); setBusy(false);
    if(r.ok&&mode==="password") window.location.href="/admin";
    else setMsg(d.message||d.error||"Sign-in failed.");
  }
  return <div className="card" style={{maxWidth:480}}><form className="form" onSubmit={submit}>
    <label className="full">Email<input name="email" type="email" required autoComplete="email" placeholder="muhammadmehboobceo@gmail.com"/></label>
    <label className="full">Password<input name="password" type="password" autoComplete="current-password"/></label>
    <div className="full actions"><button className="btn primary" name="mode" value="password" disabled={busy}>Sign in</button>
    <button className="btn" name="mode" value="magic" disabled={busy} formNoValidate>Email me a magic link</button></div>
    {msg&&<p className="full" role="status">{msg}</p>}
  </form></div>;
}
