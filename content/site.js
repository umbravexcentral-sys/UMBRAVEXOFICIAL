// ============================================================
//  DADOS GERAIS DO SITE  (nome, frases, contatos, atalhos)
//  Edite só o que está entre aspas. Salve o arquivo e o site atualiza.
// ============================================================
export const site = {
  nome: "UMBRAVE X",
  etiqueta: "Portfólio de projetos",
  descricao: "Portfólio da UMBRAVE X: projetos reais, código bem feito e resultados que façam sentido.",
  frase: "Uma ideia com direção: projetos reais, código bem feito e resultados que façam sentido.",

  // Título grande da página inicial: [texto normal, parte em destaque colorido, texto normal]
  titulo: ["Projetos feitos para ", "ir além", "."],
  chamada: "Conheça o que a UMBRAVE X constrói. Escolha um projeto para ver a premissa, como ele funciona e os documentos.",

  // true = logo com animações (olhos, fumaça, reflexo, partículas). false = só a imagem.
  animarLogo: true,

  email: "umbravex.central@gmail.com",

  // Página "Contato" e rodapé. cor = "R,G,B" (veja lib/cores.js).
  // Para "em breve", deixe o href de fora, como no Twitter.
  contatos: [
    { nome: "Discord", texto: "Entrar na comunidade", href: "https://discord.gg/sNhTzZW5FW", cor: "129,140,248" },
    { nome: "Instagram", texto: "@umbravex.oficial", href: "https://www.instagram.com/umbravex.oficial?fqnt=MXRjOW96aDhzNGp0cA==", cor: "232,121,249" },
    { nome: "Telegram", texto: "t.me/umbavex", href: "https://t.me/umbavex", cor: "103,232,249" },
    { nome: "E-mail", texto: "umbravex.central@gmail.com", href: "mailto:umbravex.central@gmail.com", cor: "192,132,252" },
    { nome: "Twitter", texto: "Em breve" },
  ],

  // Cartões coloridos da página inicial
  atalhos: [
    { href: "/projetos", titulo: "Projetos", texto: "Veja o que a UMBRAVE X está construindo.", cor: "192,132,252" },
    { href: "/sobre", titulo: "Sobre", texto: "A história e a direção da marca.", cor: "232,121,249" },
    { href: "/valores", titulo: "Missão e valores", texto: "No que acreditamos e para onde vamos.", cor: "129,140,248" },
    { href: "/contato", titulo: "Contato", texto: "Discord, Instagram, Telegram e e-mail.", cor: "103,232,249" },
  ],
};
