"use client";
import {useEffect,useState} from "react";
export default function Media(){
  const [rows,setRows]=useState<any[]>([]); const [msg,setMsg]=useState("Loading…");
  async function load(){const r=await fetch("/api/admin/media_assets");const d=await r.json().catch(()=>({}));
    if(r.ok){setRows(d.rows||[]);setMsg("");}else setMsg(d.error||"Could not load media.");}
  useEffect(()=>{load();},[]);
  async function upload(e:React.ChangeEvent<HTMLInputElement>){
    const file=e.target.files?.[0]; if(!file)return; setMsg("Uploading to Cloudinary…");
    const folder=(document.querySelector<HTMLSelectElement>("#media-folder")?.value)||"matig/media";
    const s=await fetch("/api/cloudinary/sign",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({folder})});
    const sig=await s.json().catch(()=>({})); if(!s.ok){setMsg(sig.error||"Signing failed.");return;}
    const fd=new FormData(); fd.append("file",file); fd.append("api_key",sig.apiKey);
    fd.append("timestamp",String(sig.timestamp)); fd.append("folder",sig.folder); fd.append("signature",sig.signature);
    const up=await fetch(sig.uploadUrl,{method:"POST",body:fd}); const d=await up.json().catch(()=>({}));
    if(!up.ok){setMsg("Cloudinary upload failed.");return;}
    await fetch("/api/admin/media_assets",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({cloudinary_public_id:d.public_id,secure_url:d.secure_url,alt_text:file.name,folder,width:d.width,height:d.height})});
    setMsg("Uploaded and saved to media library."); load();
  }
  async function del(id:string){ if(!confirm("Remove this media record? The Cloudinary file itself is kept."))return;
    await fetch(`/api/admin/media_assets/${id}`,{method:"DELETE"}); load(); }
  return <><h1>Media / Cloudinary</h1><p>Upload images to Cloudinary folders; metadata is stored in Supabase <code>media_assets</code>.</p>
  {msg&&<p className="notice" role="status">{msg}</p>}
  <div className="card editor"><div className="form">
    <label>Folder<select id="media-folder">{["matig/logo","matig/team","matig/services","matig/use-cases","matig/blogs","matig/testimonials","matig/packages","matig/media"].map(f=><option key={f}>{f}</option>)}</select></label>
    <label>Image<input type="file" accept="image/*" onChange={upload}/></label>
  </div></div>
  <div className="grid">{rows.map(r=><article className="card" key={r.id}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={r.secure_url} alt={r.alt_text||""} style={{width:"100%",height:160,objectFit:"cover",borderRadius:10}}/>
    <p><small>{r.folder}<br/>{r.cloudinary_public_id}</small></p>
    <div className="actions"><button className="btn small-btn" onClick={()=>{navigator.clipboard.writeText(r.secure_url);setMsg("Image URL copied.");}}>Copy URL</button>
    <button className="btn small-btn danger" onClick={()=>del(r.id)}>Remove</button></div></article>)}
    {!rows.length&&<p>No media assets yet.</p>}</div></>;
}
