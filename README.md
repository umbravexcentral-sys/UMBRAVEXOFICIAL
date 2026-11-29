# UMBRAVE X · site em Next.js

Portfólio da UMBRAVE X com páginas separadas: **Início, Projetos, Sobre, Missão e valores, Contato**, mais uma página para cada projeto e uma página de **Downloads** dentro de cada projeto.

A ideia deste projeto é que **você atualize o site mexendo só em textos e imagens**, sem tocar em código de verdade. Tudo o que muda com o tempo fica na pasta `content/` e na pasta `public/`.

---

## 1. Rodar no seu computador (só na primeira vez)

1. Instale o **Node.js** (versão 18 ou mais nova) em https://nodejs.org (baixe a versão "LTS").
2. Abra a pasta deste projeto no terminal (no Windows: clique com o botão direito na pasta > "Abrir no Terminal").
3. Instale as dependências (demora uns minutos):
   ```
   npm install
   ```
4. Ligue o site:
   ```
   npm run dev
   ```
5. Abra **http://localhost:3000** no navegador. Pronto: é o site.

Enquanto o `npm run dev` estiver ligado, **cada vez que você salvar um arquivo o site atualiza sozinho** na tela. Para desligar, aperte `Ctrl + C` no terminal.

> Não consegui rodar `npm install` nem `npm run build` no ambiente onde montei este projeto (ele não tem internet). Se na primeira vez aparecer algum erro, copie a mensagem e me mande que eu corrijo.

---

## 2. Onde fica cada coisa

| Quero mudar... | Edite este arquivo |
|---|---|
| Nome, frase da página inicial, e-mail, Discord, Instagram, Telegram | `content/site.js` |
| Texto do **Sobre** | `content/sobre.js` (parte de cima) |
| **Missão, visão e valores** | `content/sobre.js` (parte de baixo, `mvv`) |
| **Projetos** (adicionar, editar, remover) | `content/projetos.js` |
| Imagem de capa, banner, prints de um projeto | pasta `public/projetos/<nome-do-projeto>/` |
| Arquivos para download | pasta `public/downloads/<nome-do-projeto>/` |
| Logo | `public/logo/logo.png` (veja o item 3.8) |
| Itens do menu ☰ | `components/Menu.jsx` (lista `ITENS` no começo) |
| Cores e tamanhos do visual | `app/globals.css` (começo do arquivo, em `:root`) |

Regra de ouro: **mexa só no que está entre aspas** (`"assim"`). Não apague vírgulas, chaves `{ }` nem colchetes `[ ]`.

---

## 3. Como atualizar, passo a passo

### 3.1 Mudar textos da página inicial e os contatos
1. Abra `content/site.js`.
2. Troque o que quiser entre aspas (por exemplo, `chamada`, `email` ou o `href` do Discord).
3. Salve. O site atualiza.

Para marcar um contato como "em breve" (como o Twitter), deixe o item **sem** o campo `href`.

### 3.2 Mudar o texto do Sobre (com cores)
1. Abra `content/sobre.js`.
2. Edite os textos. Para **colorir um trecho**, coloque-o entre dois asteriscos:

   | Você escreve | Resultado |
   |---|---|
   | `**texto**` | destaque com cor automática (as cores se alternam) |
   | `**v:texto**` | violeta |
   | `**m:texto**` | magenta |
   | `**i:texto**` | índigo |
   | `**c:texto**` | ciano |

   Exemplo: `"Queria **m:construir** de verdade."`
3. Os cartões coloridos ("Curiosidade → Competência"), a lista da mentalidade e o bloco final também ficam nesse arquivo. Para **adicionar** um item, copie uma linha inteira (com a vírgula no fim) e cole logo abaixo.

Esse mesmo sistema de `**destaque**` funciona na **premissa** e na **explicação** de cada projeto, então todas as páginas ficam no mesmo estilo do Sobre.

### 3.3 Mudar missão, visão e valores
Em `content/sobre.js`, role até `export const mvv`. Edite `missao`, `visao` e a lista `valores` (cada valor tem `titulo` e `texto`). Para adicionar um valor, copie uma linha `{ titulo: "...", texto: "..." },` e cole abaixo.

### 3.4 Adicionar um projeto novo
1. Escolha um **nome curto sem espaços nem acentos** para o endereço. Exemplo: `meu-app`. (Ele vira `seusite.com/projetos/meu-app`.)
2. Crie a pasta `public/projetos/meu-app/` e coloque nela a imagem da capa com o nome **capa.jpg** (vertical ou quadrada, de preferência com uns 800 px).
3. Abra `content/projetos.js`.
4. Copie o bloco **MODELO** que está no fim do arquivo (apague os `//` do começo de cada linha) e cole **antes** do `];`.
5. Preencha os campos:
   - `slug`: o nome do passo 1 (`"meu-app"`)
   - `nome`: o nome que aparece no site
   - `tags`: palavras curtas, ex.: `["Web", "Jogo"]`
   - `capa`: `"/projetos/meu-app/capa.jpg"`
   - `premissa`: uma frase com a ideia central
   - `explicacao`: como funciona e para quem serve. Uma **linha em branco** separa parágrafos
   - `link`: o endereço do projeto no ar, ou `""` se ainda não tem
   - `destaque`: `true` para ele entrar no banner que troca sozinho na página inicial
6. Salve. O projeto aparece em **Projetos**, na página inicial e no rodapé do projeto.

### 3.5 Editar ou remover um projeto
- **Editar:** em `content/projetos.js`, ache o bloco do projeto e mude os campos.
- **Remover:** apague o bloco inteiro, de `{` até o `},` correspondente.
- **Tirar só do banner da página inicial:** troque `destaque: true` por `destaque: false`.
- **Esconder o cartão "Próximo projeto em breve":** no fim do arquivo, troque `mostrarEmBreve = true` por `false`.

### 3.6 Colocar documentos para download
1. Coloque os arquivos (PDF, DOCX, ZIP...) em `public/downloads/<slug-do-projeto>/`. Exemplo: `public/downloads/pronac/requisitos.pdf`.
2. No bloco do projeto em `content/projetos.js`, preencha `docs`:
   ```js
   docs: [
     { nome: "Documento de requisitos", desc: "PDF, 12 páginas", arquivo: "/downloads/pronac/requisitos.pdf" },
     { nome: "Apresentação", desc: "Slides", arquivo: "/downloads/pronac/apresentacao.pptx" },
   ],
   ```
3. Salve. O botão **Downloads** do projeto lista os arquivos, e cada um tem um botão **Baixar**.

### 3.7 Galeria de prints e banner
- **Galeria:** coloque as imagens em `public/projetos/<slug>/prints/` e liste os caminhos em `prints: ["/projetos/meu-app/prints/1.jpg", "/projetos/meu-app/prints/2.jpg"]`.
- **Banner largo:** coloque a imagem em `public/projetos/<slug>/banner.jpg` e use `banner: "/projetos/meu-app/banner.jpg"`. Ele passa a aparecer no topo da página do projeto e no banner da página inicial.

### 3.8 Trocar o logo ou desligar as animações
- As animações da logo (olhos que seguem o mouse e piscam, fumaça atrás dos olhos, reflexo de luz nas bordas e partículas) foram **medidas em cima do logo atual** (`public/logo/logo.png`).
- Se você trocar o logo por outro desenho, as animações dos olhos e do reflexo **não vão encaixar**. Nesse caso, em `content/site.js`, troque `animarLogo: true` por `animarLogo: false`. O site mostra só a imagem, sem animações.

### 3.9 Mudar cores e fontes
- **Cores:** em `app/globals.css`, no começo, o bloco `:root` tem as cores (`--accent`, `--glow`, `--bg`...). As cores dos cartões (violeta, magenta, índigo, ciano, verde, rosa) ficam em `lib/cores.js`.
- **Fontes:** o site usa **Sora** (textos), **Unbounded** (títulos e o nome UMBRAVE X) e **JetBrains Mono** (detalhes). Elas são carregadas em `app/layout.js`.

---

## 4. Colocar o site na internet (Vercel, grátis)

1. Crie uma conta em https://github.com e suba esta pasta como um repositório novo (o botão "Add file > Upload files" aceita arrastar a pasta, **sem** a pasta `node_modules`).
2. Crie uma conta em https://vercel.com (pode entrar com o GitHub).
3. Clique em **Add New > Project**, escolha o repositório e clique em **Deploy**. Em um ou dois minutos você recebe o endereço do site.
4. **Para atualizar o site depois:** edite os arquivos (3.1 a 3.7), envie a mudança para o GitHub (no site do GitHub, abra o arquivo, clique no lápis, edite e clique em "Commit changes"). A Vercel republica sozinha em cerca de um minuto.

Para usar um domínio próprio (por exemplo `umbravex.com`), registre o domínio e ligue-o em **Settings > Domains**, no projeto da Vercel.

Sem Vercel, dá para rodar em qualquer servidor com Node: `npm run build` e depois `npm start`.

---

## 5. Problemas comuns

- **Mudei um texto e nada aconteceu:** confira se salvou o arquivo e se o `npm run dev` ainda está ligado.
- **Tela vermelha de erro depois de editar:** quase sempre falta uma **vírgula**, uma **aspa** ou uma **chave** no arquivo que você mexeu. Desfaça a última mudança e tente de novo.
- **A imagem não aparece:** o caminho começa com `/` e **não** inclui a palavra `public`. Exemplo certo: `"/projetos/pronac/capa.jpg"`. Confira também as letras maiúsculas e minúsculas do nome do arquivo.
- **O botão de baixar não baixa:** confira se o arquivo está mesmo em `public/downloads/...` e se o nome no `arquivo:` é idêntico.
- **A página do projeto dá "não encontrada":** o `slug` não pode ter espaços, acentos ou letras maiúsculas.

---

## 6. O que não está nesta versão

- **Área de administradores e "ideia por trás" do projeto:** não vieram para o Next.js, porque proteger conteúdo de verdade exige login e banco de dados no servidor. Se quiser, essa é a próxima etapa.
- **Efeito neon no olho:** removido, como você pediu.
- Os downloads agora são **arquivos de verdade** na pasta `public/downloads/`, não mais embutidos na página.

## 7. Estrutura das pastas

```
umbravex-site/
  app/                páginas (Início, Projetos, Sobre, Valores, Contato, Projeto, Downloads) e o visual (globals.css)
  components/         peças reutilizáveis (menu ☰, rodapé, banner, logo animada, botão voltar)
  content/            ★ TEXTOS DO SITE ★ (site.js, sobre.js, projetos.js)
  lib/cores.js        cores neon dos cartões
  public/             ★ IMAGENS E ARQUIVOS ★ (logo, capas, prints, downloads)
```
