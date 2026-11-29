import { notFound } from "next/navigation";
import Voltar from "@/components/Voltar";
import { projetos } from "@/content/projetos";

const achar = (slug) => projetos.find((p) => p.slug === slug);

export function generateStaticParams() { return projetos.map((p) => ({ slug: p.slug })); }
export function generateMetadata({ params }) {
  const p = achar(params.slug);
  return { title: p ? `Downloads | ${p.nome}` : "Downloads" };
}

export default function Downloads({ params }) {
  const p = achar(params.slug);
  if (!p) notFound();
  const docs = p.docs || [];
  return (
    <section className="page detail">
      <Voltar fallback={`/projetos/${p.slug}`} />
      <h1 className="pt" style={{ marginTop: 18 }}>Downloads</h1>
      <p className="sub">Documentos do projeto {p.nome}.</p>
      {docs.length > 0 ? (
        <div className="docs">
          {docs.map((d) => (
            <div className="doc" key={d.arquivo}>
              <div className="meta"><b>{d.nome}</b><span>{d.desc || ""}</span></div>
              <a className="btn primary" href={d.arquivo} download>Baixar</a>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty">Os documentos deste projeto vão aparecer aqui em breve.</div>
      )}
    </section>
  );
}
