// Mostra um texto e transforma **trechos** em destaques coloridos.
//   **texto**      -> cor automática (alterna)
//   **v:texto**    -> violeta     **m:texto** -> magenta
//   **i:texto**    -> índigo      **c:texto** -> ciano
const AUTO = ["hl", "hl2", "hl3", "hl4"];
const LETRA = { v: "hl", m: "hl2", i: "hl3", c: "hl4" };

export default function Texto({ children }) {
  const partes = String(children).split(/(\*\*[^*]+\*\*)/g);
  let n = 0;
  return partes.map((p, k) => {
    if (p.startsWith("**") && p.endsWith("**") && p.length > 4) {
      let t = p.slice(2, -2), cls = AUTO[n++ % AUTO.length];
      const m = t.match(/^([vmic]):(.*)$/s);
      if (m) { cls = LETRA[m[1]]; t = m[2]; }
      return <span key={k} className={cls}>{t}</span>;
    }
    return p;
  });
}

// Texto com vários parágrafos (separados por linha em branco)
export function Paragrafos({ texto, className }) {
  return String(texto).split(/\n\s*\n/).map((par, i) => (
    <p key={i} className={className}><Texto>{par.trim()}</Texto></p>
  ));
}
