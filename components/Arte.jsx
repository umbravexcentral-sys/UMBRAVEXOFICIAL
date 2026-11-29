// Imagem de capa/banner. Sem imagem, usa o logo.
export default function Arte({ src }) {
  return src
    ? <div className="art" style={{ backgroundImage: `url('${src}')` }} />
    : <div className="art"><img src="/logo/logo.png" alt="" /></div>;
}
