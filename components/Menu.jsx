"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

// Itens do menu ☰. Para mudar nomes ou adicionar páginas, edite esta lista.
const ITENS = [
  ["/", "Início"],
  ["/projetos", "Projetos"],
  ["/sobre", "Sobre"],
  ["/valores", "Missão e valores"],
  ["/contato", "Contato"],
];

export default function Menu() {
  const [aberto, setAberto] = useState(false);
  const ref = useRef(null);
  const path = usePathname();
  useEffect(() => { setAberto(false); }, [path]);
  useEffect(() => {
    const fora = (e) => { if (ref.current && !ref.current.contains(e.target)) setAberto(false); };
    const esc = (e) => { if (e.key === "Escape") setAberto(false); };
    document.addEventListener("click", fora);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("click", fora); document.removeEventListener("keydown", esc); };
  }, []);
  return (
    <div className="menu" ref={ref}>
      <button className="dots" aria-label="Abrir menu" aria-expanded={aberto} aria-controls="menuList" onClick={() => setAberto((v) => !v)}>
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M3 5h14M3 10h14M3 15h14" stroke="#c084fc" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      </button>
      {aberto && (
        <div className="menu-list" id="menuList">
          {ITENS.map(([href, nome]) => <Link key={href} href={href}>{nome}</Link>)}
        </div>
      )}
    </div>
  );
}
