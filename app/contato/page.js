import Voltar from "@/components/Voltar";
import CopiarEmail from "@/components/CopiarEmail";
import { site } from "@/content/site";

export const metadata = { title: "Contato" };

export default function Contato() {
  return (
    <section className="page">
      <Voltar fallback="/" />
      <h1 className="pt">Contato</h1>
      <p className="sub">Tem uma ideia, uma proposta ou quer saber mais sobre um projeto? Escolha o canal que for melhor para você.</p>
      <div className="chans">
        {site.contatos.map((c) => c.href ? (
          <a key={c.nome} className="chan" style={{ "--c": c.cor || "192,132,252" }} href={c.href}
            {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
            <b>{c.nome}</b><span>{c.texto}</span>
          </a>
        ) : (
          <div key={c.nome} className="chan soon" style={{ "--c": "148,163,184" }} aria-disabled="true">
            <b>{c.nome}</b><span>{c.texto}</span>
          </div>
        ))}
      </div>
      <CopiarEmail />
    </section>
  );
}
