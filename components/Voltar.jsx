"use client";
import { useRouter } from "next/navigation";

// Botão "Voltar": volta para a página anterior; se não houver, vai para "fallback".
export default function Voltar({ fallback = "/" }) {
  const r = useRouter();
  return (
    <a className="back" href={fallback} onClick={(e) => {
      e.preventDefault();
      if (window.history.length > 1) r.back(); else r.push(fallback);
    }}>‹ Voltar</a>
  );
}
