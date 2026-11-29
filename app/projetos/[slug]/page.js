import Link from "next/link";
import { notFound } from "next/navigation";
import Voltar from "@/components/Voltar";
import Arte from "@/components/Arte";
import { Paragrafos } from "@/components/Texto";
import { projetos } from "@/content/projetos";
import { site } from "@/content/site";

const achar = (slug) => projetos.find((p) => p.slug === slug);

export function generateStaticParams() { return projetos.map((p) => ({ slug: p.slug })); }
export function generateMetadata({ params }) {
  const p = achar(params.slug);
  return { title: p ? p.nome : "Projeto", description: p ? p.premissa : undefined };
}

export default function Projeto({ params }) {
  const p = achar(params.slug);
  if (!p) notFound();
  return (
    <section className="page detail">
      <Voltar fallback="/projetos" />
      {p.banner && <div className="banner"><Arte src={p.banner} /></div>}
      <div className={`dgrid ${p.banner ? "" : "withcover"}`}>
        {!p.banner && <div className="cover"><Arte src={p.capa} /></div>}
        <div className="info">
          <h1>{p.nome}</h1>
          <div className="tags">{(p.tags || []).map((t) => <span key={t}>{t}</span>)}</div>
          <Paragrafos texto={p.premissa} className="prem" />
          <h3>Como funciona</h3>
          <div className="more"><Paragrafos texto={p.explicacao} /></div>
          <div className="cta">
            {p.link
              ? <a className="btn primary" href={p.link} target="_blank" rel="noopener">Abrir projeto</a>
              : <span className="btn ghost" aria-disabled="true">Link em breve</span>}
            <Link className="btn ghost" href={`/projetos/${p.slug}/downloads`}>Downloads</Link>
            <a className="btn ghost" href={`mailto:${site.email}?subject=${encodeURIComponent(p.nome)}`}>Falar sobre este projeto</a>
          </div>
        </div>
      </div>
      {(p.prints || []).length > 0 && (
        <div className="gal">{p.prints.map((s) => <img key={s} src={s} alt={`Imagem do projeto ${p.nome}`} />)}</div>
      )}
    </section>
  );
}
