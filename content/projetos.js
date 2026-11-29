// ============================================================
//  PROJETOS DO PORTFÓLIO
//  Cada projeto é um bloco entre { }. Para ADICIONAR um projeto:
//    1) copie o bloco "MODELO" lá embaixo e cole antes do "];"
//    2) preencha os campos
//    3) ponha a imagem de capa em public/projetos/<slug>/capa.jpg
//  Passo a passo completo no README.md.
//
//  No texto da "explicacao", linhas em branco separam parágrafos e
//  **assim** colore um trecho (veja content/sobre.js).
// ============================================================
export const projetos = [
  {
    slug: "pronac",                       // vira o endereço: /projetos/pronac (sem espaços, sem acentos)
    nome: "PRONAC",
    tags: ["Projeto"],
    capa: "/projetos/pronac/capa.jpg",    // imagem do cartão (vertical ou quadrada)
    banner: "",                           // opcional: imagem larga no topo da página do projeto
    prints: [],                           // opcional: galeria, ex.: ["/projetos/pronac/prints/1.jpg"]
    destaque: true,                       // true = aparece no banner que troca sozinho na página inicial
    premissa: "Aqui entra a ideia central do PRONAC em uma frase.",
    explicacao: "Aqui entra a explicação completa: o que é o projeto, como funciona e para quem serve.",
    link: "",                             // endereço do projeto no ar; deixe "" se ainda não tem
    docs: [
      // Documentos para baixar (arquivos em public/downloads/pronac/). Exemplo:
      // { nome: "Documento de requisitos", desc: "PDF, 12 páginas", arquivo: "/downloads/pronac/requisitos.pdf" },
    ],
  },

  // ---------------- MODELO (copie, cole acima deste comentário e preencha) ----------------
  // {
  //   slug: "meu-projeto",
  //   nome: "Meu Projeto",
  //   tags: ["Web", "Jogo"],
  //   capa: "/projetos/meu-projeto/capa.jpg",
  //   banner: "",
  //   prints: [],
  //   destaque: true,
  //   premissa: "Uma frase com a ideia central.",
  //   explicacao: "Como funciona, para quem serve.\n\nSegundo parágrafo com **destaque colorido**.",
  //   link: "https://endereco-do-projeto.com",
  //   docs: [],
  // },
];

// true = mostra o cartão pontilhado "Próximo projeto em breve" no fim da lista
export const mostrarEmBreve = true;
