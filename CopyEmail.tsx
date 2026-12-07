"use client";
import { useState } from "react";
export default function CopyEmail({ email }: { email: string }) {
  const [msg, setMsg] = useState("");
  return (
    <>
      <button className="btn o" onClick={async () => { try { await navigator.clipboard.writeText(email); setMsg("Email address copied"); } catch { setMsg("Copy failed. Select the address above instead."); } }}>Copy email address</button>
      <span role="status" style={{ marginLeft: 14 }}>{msg}</span>
    </>
  );
}
