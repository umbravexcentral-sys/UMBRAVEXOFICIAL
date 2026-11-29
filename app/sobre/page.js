import Link from "next/link";
import Voltar from "@/components/Voltar";
import Texto from "@/components/Texto";
import { sobre } from "@/content/sobre";
import { CORES } from "@/lib/cores";

export const metadata = { title: "Sobre" };

const linhas = (arr) => arr.map((l, i) => (
  <span key={i}><Texto>{l}</Texto>{i < arr.length - 1 && <br />}</span>
));

export default function Sobre() {
  return (
    <section className="page about">
      <Voltar fallback="/" />
      <h1 className="pt">{sobre.titulo}</h1>
      <p className="big">{linhas(sobre.abertura)}</p>
      <div className="prose">
        {sobre.paragrafos.map((p, i) => <p key={i}><Texto>{p}</Texto></p>)}
      </div>
      <div className="flow">
        {sobre.transformacoes.map(([a, b], i) => (
          <div key={i} className="cc flowc" style={{ "--c": CORES[[0, 1, 3][i % 3]] }}>
            <span>{a}</span><i>→</i><b>{b}</b>
          </div>
        ))}
      </div>
      <div className="prose"><p><Texto>{sobre.mentalidadeIntro}</Texto></p></div>
      <div className="mind2">
        {sobre.mentalidade.map((m, i) => <div key={i} className="cc" style={{ "--c": CORES[i % 6] }}>{m}</div>)}
      </div>
      <div className="prose"><p><Texto>{sobre.objetivo}</Texto></p></div>
      <div className="quote2">{linhas(sobre.fecho)}</div>
      <Link className="btn primary" href="/valores">Ver missão, visão e valores</Link>
    </section>
  );
}
