"use client";
import { useState } from "react";
import { site } from "@/content/site";

export default function CopiarEmail() {
  const [txt, setTxt] = useState("Copiar e-mail");
  async function copiar() {
    try { await navigator.clipboard.writeText(site.email); setTxt("E-mail copiado!"); }
    catch { setTxt("Copie: " + site.email); }
    setTimeout(() => setTxt("Copiar e-mail"), 2400);
  }
  return <button className="btn ghost" type="button" onClick={copiar}>{txt}</button>;
}
