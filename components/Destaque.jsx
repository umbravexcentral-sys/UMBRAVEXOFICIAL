"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Arte from "./Arte";

// Banner da página inicial: passa sozinho pelos projetos (a cada ~5,5 s). Arraste ou toque nas bolinhas para trocar.
export default function Destaque({ projetos }) {
  const n = projetos.length;
  const [i, setI] = useState(0);
  const pausa = useRef(false), x0 = useRef(0), moveu = useRef(false);
  useEffect(() => {
    if (n < 2) return;
    const t = setInterval(() => { if (!pausa.current && !document.hidden) setI((v) => (v + 1) % n); }, 5500);
    return () => clearInterval(t);
  }, [n]);
  if (!n) return null;
  const ir = (k) => setI((k + n) % n);
  return (
    <div className="bbwrap"
      onPointerEnter={() => (pausa.current = true)} onPointerLeave={() => (pausa.current = false)}
      onPointerDown={(e) => { x0.current = e.clientX; moveu.current = false; pausa.current = true; }}
      onPointerUp={(e) => { const dx = e.clientX - x0.current; if (Math.abs(dx) > 40) { moveu.current = true; ir(i + (dx < 0 ? 1 : -1)); } pausa.current = false; }}
      onPointerCancel={() => (pausa.current = false)}>
      <div className="bbtrack" style={{ transform: `translateX(-${i * 100}%)` }}>
        {projetos.map((p, k) => (
          <Link key={p.slug} href={`/projetos/${p.slug}`} draggable={false} aria-label={p.nome} className={`bb${k === i ? " on" : ""}`}
            onClick={(e) => { if (moveu.current) { e.preventDefault(); moveu.current = false; } }}>
            <div className="bbart"><Arte src={p.banner || p.capa} /></div>
            <div className="txt"><h3>{p.nome}</h3><p>{p.premissa}</p><span className="btn primary">Ver projeto</span></div>
          </Link>
        ))}
      </div>
      {n > 1 && (
        <div className="bbdots">
          {projetos.map((p, k) => <button key={p.slug} type="button" aria-label={`Projeto ${k + 1}`} className={k === i ? "on" : ""} onClick={() => ir(k)} />)}
        </div>
      )}
    </div>
  );
}
