"use client";
export default function Logout(){ return <button className="side-btn" onClick={async()=>{
  await fetch("/api/admin/session",{method:"DELETE"}); window.location.href="/admin/login";}}>Log out</button>; }
