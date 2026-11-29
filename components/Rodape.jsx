import Link from "next/link";
import { site } from "@/content/site";

export default function Rodape() {
  const canais = site.contatos.filter((c) => c.href);
  return (
    <footer className="foot">
      <div className="wrap">
        <b className="fbrand">{site.nome}</b>
        <p>{site.frase}</p>
        <nav className="fcols" aria-label="Rodapé">
          <div>
            <h4>Conheça</h4>
            <Link href="/sobre">Sobre</Link>
            <Link href="/valores">Missão, visão e valores</Link>
            <Link href="/contato">Contato</Link>
          </div>
          <div>
            <h4>Canais</h4>
            {canais.map((c) => (
              <a key={c.nome} href={c.href} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>{c.nome}</a>
            ))}
          </div>
        </nav>
        <p className="copy">© {new Date().getFullYear()} {site.nome}. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
