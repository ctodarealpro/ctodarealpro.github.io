# [real] Site novo do CTO da Real.PRO em Astro

Cole este arquivo inteiro como primeira mensagem no Claude Code, com o repositório aberto e a pasta `ctodareal-site-kit/` na raiz.

---

## Contexto

Você vai construir o site novo de **ctodareal.pro**, a marca pessoal de consultoria de Marco Aurélio Cevey (CTO da Real.PRO). O site tem três frentes: serviços de consultoria, blog e o podcast "A Real Missão do CTO" (YouTube @ctodareal).

O design já está aprovado. Ele está em `ctodareal-site-kit/design/`:

- `home.html`: home completa
- `blog-indice.html`: índice do blog
- `blog-post.html`: página de um artigo

Esses arquivos vieram de uma ferramenta de design e usam uma marcação própria: `<x-dc>`, `<helmet>`, `<sc-for>`, `{{variavel}}` e um bloco `<script type="text/x-dc">` com os dados em `renderVals()`. Use-os só como **referência visual e de conteúdo**. Não copie essa marcação nem o `support.js`. Reproduza o layout em Astro com fidelidade: espaçamentos, tamanhos de fonte, cores, raios, bordas e a ordem das seções.

As imagens aparecem no design como `/_blob/<id>`. Use os arquivos de `ctodareal-site-kit/assets/` no lugar:

| No design | Arquivo |
|---|---|
| `/_blob/13ac4f2afe72aa0cc3f71e81e676d336` | `logo-ctodareal-pro.png` (logo horizontal, nav e rodapé) |
| `/_blob/8b18cd2343bf039a1e9ec818c0201bfe` | `marco-pb.jpg` (foto P&B do Marco) |
| `/_blob/e81cb9006bc5f20f8d349f944ef991e1` | `logo-podcast.png` (logo do podcast, sobre fundo #67B0D4) |
| `/_blob/5a0437fb0f91cd6dcdbf1ac9a7ae6886` | `mascote.png` (mascote, card do assistente) |

## Stack

- **Astro** (versão estável atual), TypeScript, saída 100% estática (`output: 'static'`).
- CSS próprio com variáveis (sem Tailwind, a não ser que fique claramente mais simples). Nada de framework de UI.
- **Content collections** com schema em Zod:
  - `blog`: `title`, `description`, `date`, `updated?`, `tag` (`Liderança` | `Estratégia` | `IA na prática`), `cover?`, `coverAlt?`, `featured?`, `draft` (padrão `true`).
  - `episodes`: `number`, `guest`, `role`, `youtubeUrl`, `date?`, `summary?`.
- Markdown e MDX para os posts. Realce de código no tema escuro, combinando com a paleta.
- Imagens com o componente `<Image>` do Astro.
- Fontes servidas localmente via Fontsource: **Instrument Serif** (400 normal e itálico), **Barlow Condensed** (500, 600, 700) e **Inter** (400, 500, 600).
- Integrações: `@astrojs/sitemap`, `@astrojs/rss`, `@astrojs/mdx`.
- Deploy na **Netlify**: crie `netlify.toml` com build `npm run build` e publish `dist`. O site precisa funcionar também em hospedagem estática comum (HostGator): só HTML, CSS e imagens, sem funções de servidor.

## Design tokens

```css
--bg: #120D1C;          /* fundo */
--bg-band: #17111F;     /* faixa Biz, Tech, Dev */
--surface: #1C1529;     /* cards e blocos */
--surface-2: #221A33;   /* placeholders de imagem */
--chip: #1F1730;        /* caixa dos ícones */
--border: #2B2340;
--border-2: #33294A;
--border-3: #3A2F52;
--border-strong: #4A3E63;
--text: #F2EDF7;
--text-body: #DCD3E8;   /* corpo do artigo */
--text-2: #C2B8D2;
--text-3: #B3A8C4;
--muted: #9E93B2;
--faint: #6E6285;       /* números 01..05 */
--accent: #E2589F;      /* destaque principal */
--accent-hover: #F07AB8;
--teal: #BFEFEE;        /* rótulos em caixa alta */
--podcast: #67B0D4;
--contact-accent: #B8287A; /* "?" no bloco claro de contato */
```

Deixe `--accent` fácil de trocar num só lugar. Alternativas já aprovadas: `#BFEFEE`, `#C9A86A`, `#9D7BE0`.

Tipografia: títulos em Instrument Serif 400 (itálico em destaques na cor do accent), rótulos em Barlow Condensed 600 com caixa alta e `letter-spacing: 0.18em` a `0.24em`, texto em Inter. Largura máxima do conteúdo 1200px com 32px de respiro lateral. Coluna do artigo com 680px.

## Páginas e rotas

1. `/`: home, seguindo `home.html` (nav, abertura com foto, faixa Biz Tech Dev, cinco serviços com ícones, IA na prática com o card do assistente, podcast com a lista de episódios, últimos três posts do blog, sobre, contato e rodapé).
2. `/blog/`: índice, seguindo `blog-indice.html` (título, filtros por tema, post em destaque, grade, bloco de newsletter).
3. `/blog/tema/[tag]/`: mesma grade filtrada por tema. Os filtros do índice são links para essas páginas, não JavaScript.
4. `/blog/[slug]/`: artigo, seguindo `blog-post.html` (voltar, tag, título, subtítulo, autor e data, capa, corpo, compartilhar, bio, continue lendo, contato).
5. `/podcast/`: lista dos episódios da coleção, no estilo da seção da home.
6. `/rss.xml`, `/sitemap-index.xml` e uma página 404 no mesmo estilo.

Componentes compartilhados: `Header`, `Footer`, `ContactBlock`, `PostCard`, `SectionLabel`, `Button`. O link do menu da página atual fica na cor do accent com `aria-current="page"`.

Tempo de leitura calculado a partir do texto do post (cerca de 200 palavras por minuto). Datas em pt-BR, por exemplo "4 de dezembro de 2026".

## Comportamentos

- Botões "Compartilhar" do post: links reais para LinkedIn e X com a URL do post, e "Copiar link" com um script mínimo.
- Formulário de newsletter e o card "Pergunte ao CTO da Real": deixe a marcação pronta e acessível, mas sem envio. Marque com um comentário `TODO` onde entra a integração. Não invente serviço de e-mail.
- "Agendar uma conversa" usa `mailto:marco.cevey@ctodareal.pro` por enquanto.
- Posts com `draft: true` não aparecem no build de produção, mas aparecem em `npm run dev`.

## SEO e acessibilidade

- `<title>` e meta description por página, Open Graph e Twitter Card (imagem de capa do post ou uma imagem padrão da marca), URL canônica com `site: 'https://ctodareal.pro'`.
- JSON-LD: `Person` na home e `BlogPosting` nos artigos.
- `lang="pt-BR"`, hierarquia de títulos correta, `alt` nas imagens, contraste mínimo 4.5:1, foco visível, alvos de toque com pelo menos 44px, layout funcionando bem em 375px de largura (menu empilha ou vira um menu simples).

## Conteúdo

- **Não invente conteúdo.** Onde o design tem placeholders entre colchetes (`[Título do artigo]`, `[Data]`, `[Imagem de capa]`), mantenha os placeholders visíveis ou crie um post de exemplo marcado como `draft: true`, com texto claramente de exemplo.
- Copie os textos reais do design como estão: abertura, serviços, IA na prática, podcast, sobre, contato.
- Episódios do podcast (temporada 1), a partir do design:
  1. Leonardo Hampel, CTO na Quiron
  2. Jackson Cenci, CTO na NDD Tech
  3. Gabriel Schenato, CTO na Ilergic Healthtech
  4. Duan Bressan, CEO na Capton
  5. Mariane Andrade, Coord. de Desenvolvimento na NDD Tech

  Use `https://www.youtube.com/@ctodareal` como link até eu passar os links de cada episódio.
- O selo "12+ anos em produto e negócios digitais" vem do design. Mantenha.

### Regras de texto (valem para qualquer texto novo que você escrever)

- Não use a palavra "orgulho".
- Não use hífen nem travessão como pontuação. Prefira vírgula, ponto ou dois pontos. Hífen dentro de palavra composta (por exemplo "e-mail") está liberado.
- Português brasileiro, tom direto e natural.

## Entregáveis

1. Projeto Astro na raiz do repositório, rodando com `npm install` e `npm run dev`.
2. `README.md` em português explicando: como rodar, como escrever um post novo (exemplo de frontmatter), como adicionar um episódio, como trocar a cor de destaque e como publicar na Netlify e, como alternativa, na HostGator (gerar `dist/` e subir por FTP).
3. Um post de exemplo em rascunho em `src/content/blog/`.
4. Commits pequenos e com mensagens começando por `[real]`.

## Como trabalhar

1. Leia os três arquivos de `design/` antes de começar.
2. Monte primeiro tokens, fontes e layout base (Header e Footer), depois a home, depois o blog, por último o post e o podcast.
3. Ao terminar cada página, compare com o design aberto no navegador e ajuste diferenças visíveis.
4. Rode `npm run build` no final e corrija qualquer erro ou aviso.
5. Me mostre um resumo do que ficou pronto, do que ficou como TODO e dos placeholders que eu preciso preencher.

Quando o site estiver pronto, a pasta `ctodareal-site-kit/` pode ser apagada ou mantida em `docs/`.
