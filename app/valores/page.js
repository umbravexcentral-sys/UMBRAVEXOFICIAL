import Voltar from "@/components/Voltar";
import { mvv } from "@/content/sobre";
import { CORES } from "@/lib/cores";

export const metadata = { title: "Missão, visão e valores" };

export default function Valores() {
  return (
    <section className="page">
      <Voltar fallback="/sobre" />
      <h1 className="pt">Missão, visão e valores</h1>
      <p className="sub">O que guia a UMBRAVE X desde o primeiro dia.</p>
      <div className="vtop">
        <div className="cc" style={{ "--c": CORES[0] }}><h3>Missão</h3><p>{mvv.missao}</p></div>
        <div className="cc" style={{ "--c": CORES[1] }}><h3>Visão</h3><p>{mvv.visao}</p></div>
      </div>
      <h2 className="pt" style={{ fontSize: "1.3rem" }}>Valores</h2>
      <div className="vgrid">
        {mvv.valores.map((v, i) => (
          <div key={v.titulo} className="cc" style={{ "--c": CORES[i % 6] }}><h3>{v.titulo}</h3><p>{v.texto}</p></div>
        ))}
      </div>
    </section>
  );
}
