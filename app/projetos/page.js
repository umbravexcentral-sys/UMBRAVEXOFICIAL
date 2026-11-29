import Link from "next/link";
import Voltar from "@/components/Voltar";
import Arte from "@/components/Arte";
import { projetos, mostrarEmBreve } from "@/content/projetos";

export const metadata = { title: "Projetos" };

export default function Projetos() {
  return (
    <section className="page">
      <Voltar fallback="/" />
      <h1 className="pt">Projetos</h1>
      <p className="sub">Toque em um pôster para ver a premissa, como funciona e os downloads.</p>
      <div className="pgrid">
        {projetos.map((p) => (
          <Link key={p.slug} className="poster" href={`/projetos/${p.slug}`} aria-label={`Abrir ${p.nome}`}>
            <Arte src={p.capa} />
            <div className="cap"><b>{p.nome}</b><span>{(p.tags || []).join(" / ")}</span></div>
          </Link>
        ))}
        {mostrarEmBreve && <div className="poster soon">Próximo projeto em breve</div>}
      </div>
    </section>
  );
}
