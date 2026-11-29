import Link from "next/link";

export default function NaoEncontrada() {
  return (
    <section className="page">
      <h1 className="pt">Página não encontrada</h1>
      <p className="sub">Esse endereço não existe (ainda).</p>
      <Link className="btn primary" href="/">Voltar ao início</Link>
    </section>
  );
}
