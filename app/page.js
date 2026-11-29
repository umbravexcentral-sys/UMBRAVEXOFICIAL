import Link from "next/link";
import LogoAnimada from "@/components/LogoAnimada";
import Destaque from "@/components/Destaque";
import { site } from "@/content/site";
import { projetos } from "@/content/projetos";

export default function Inicio() {
  const slides = projetos.filter((p) => p.destaque !== false);
  return (
    <section className="page" id="pg-inicio">
      <div className="hero">
        <LogoAnimada />
        <div className="copy">
          <div className="mark"><span className="name">{site.nome}</span><span className="tag">{site.etiqueta}</span></div>
          <h1>{site.titulo[0]}<em>{site.titulo[1]}</em>{site.titulo[2]}</h1>
          <p className="lead">{site.chamada}</p>
          <div className="cta">
            <Link className="btn primary" href="/projetos">Ver projetos</Link>
            <Link className="btn ghost" href="/sobre">Sobre a {site.nome}</Link>
          </div>
        </div>
      </div>
      <Destaque projetos={slides} />
      <div className="shortcuts">
        {site.atalhos.map((a) => (
          <Link key={a.href} href={a.href} className="cc sc" style={{ "--c": a.cor }}>
            <b>{a.titulo}</b><span>{a.texto}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
