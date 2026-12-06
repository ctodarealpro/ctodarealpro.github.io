# ctodareal.pro

Site do CTO da Real.PRO: serviços de consultoria, blog e o podcast A Real Missão do CTO.

Feito em [Astro](https://astro.build) com saída 100% estática. O resultado do build é só HTML, CSS e imagens, então funciona na Netlify e em qualquer hospedagem comum (HostGator, por exemplo).

## Como rodar

Precisa de Node.js 22 ou mais novo.

```bash
npm install
npm run dev
```

Abra http://localhost:4321. As alterações aparecem na hora.

Outros comandos:

| Comando | O que faz |
|---|---|
| `npm run build` | Gera o site final na pasta `dist/` |
| `npm run preview` | Mostra localmente o que foi gerado em `dist/` |
| `npm run check` | Confere tipos e erros dos arquivos `.astro` |

## Estrutura

```
src/
  assets/            imagens do site (logo, foto, mascote)
  components/        Header, Footer, ContactBlock, PostCard, Button, SectionLabel...
  content/
    blog/            posts em .md ou .mdx
    episodes/        episódios do podcast, um arquivo por episódio
  layouts/           layout base com SEO (title, Open Graph, Twitter, canônica)
  lib/
    site.ts          dados de contato, redes e bio
    blog.ts          temas, datas em pt-BR e tempo de leitura
  pages/             rotas do site
  styles/
    tokens.css       cores, fontes e medidas
    global.css       estilos gerais
public/              arquivos copiados como estão (favicon, imagem padrão de compartilhamento, robots.txt)
```

## Como escrever um post novo

Crie um arquivo em `src/content/blog/`. O nome do arquivo vira o endereço: `src/content/blog/cto-sob-demanda.md` fica em `/blog/cto-sob-demanda/`.

```markdown
---
title: CTO sob demanda ou full time?
description: Como decidir o modelo de liderança técnica certo para o momento da empresa.
date: 2026-12-10
tag: Liderança            # Liderança, Estratégia ou IA na prática
cover: ./capas/cto-sob-demanda.jpg   # opcional, caminho relativo ao arquivo
coverAlt: Descrição da imagem de capa # recomendado quando houver capa
featured: true            # opcional, coloca o post em destaque no topo do blog
draft: false              # o padrão é true (rascunho)
# updated: 2026-12-20     # opcional, data de atualização
---

Texto do post em Markdown.

## Subtítulo

Mais texto.

> Uma frase de destaque vira a citação grande com aspas.
```

Pontos importantes:

- **Rascunhos**: todo post começa como rascunho (`draft: true` é o padrão). Rascunhos aparecem em `npm run dev`, mas ficam fora do site publicado. Para publicar, coloque `draft: false`.
- **Capa**: guarde a imagem perto do post (por exemplo em `src/content/blog/capas/`) e aponte em `cover`. O Astro otimiza e gera os tamanhos certos. Sem capa, o card mostra o placeholder `[Imagem de capa]`, e o compartilhamento usa a imagem padrão da marca.
- **Destaque**: o post com `featured: true` vai para o topo de `/blog/`. Sem nenhum marcado, o mais recente fica em destaque.
- **Tempo de leitura e data** são calculados sozinhos (cerca de 200 palavras por minuto, data no formato "4 de dezembro de 2026").
- **Código**: blocos com três crases e a linguagem (```` ```ts ````) ganham realce no tema escuro do site.
- **Caixa "Em resumo"**: use um arquivo `.mdx` e o componente `Resumo`:

  ```mdx
  import Resumo from '../../components/Resumo.astro';

  <Resumo>
  - Primeiro ponto
  - Segundo ponto
  </Resumo>
  ```

O arquivo `src/content/blog/exemplo-de-post.mdx` é um rascunho de exemplo com todos os elementos. Apague quando publicar o primeiro post de verdade.

## Como adicionar um episódio do podcast

Crie um arquivo em `src/content/episodes/`, por exemplo `06-nome-do-convidado.md`:

```markdown
---
number: 6
guest: Nome do Convidado
role: CTO na Empresa
youtubeUrl: https://www.youtube.com/watch?v=XXXXXXXXXXX
date: 2027-01-15                       # opcional
summary: Resumo curto do episódio.     # opcional, aparece em /podcast/
---
```

A ordem segue o campo `number`. Os cinco episódios da temporada 1 ainda apontam para o canal (`https://www.youtube.com/@ctodareal`). Troque o `youtubeUrl` de cada um quando tiver os links.

## Como trocar a cor de destaque

Abra `src/styles/tokens.css` e troque as duas primeiras variáveis:

```css
--accent: #E2589F;
--accent-hover: #F07AB8;
```

Combinações aprovadas:

| Destaque | Hover |
|---|---|
| `#E2589F` (rosa, padrão) | `#F07AB8` |
| `#BFEFEE` (água) | `#DDF8F7` |
| `#C9A86A` (dourado) | `#DCC08C` |
| `#9D7BE0` (lilás) | `#B79CEB` |

Botões, links, filtros, ícones e destaques em itálico mudam juntos.

## Dados de contato e redes

E-mail, telefone, LinkedIn, YouTube, Instagram e a bio curta ficam em `src/lib/site.ts`. O botão "Agendar uma conversa" usa `SCHEDULE_HREF`, no mesmo arquivo. Hoje ele abre o e-mail. Quando houver agenda online, troque o link ali.

## Publicar na Netlify

O arquivo `netlify.toml` já está pronto (build `npm run build`, pasta `dist`).

1. Suba o repositório para o GitHub.
2. Na Netlify, clique em **Add new site > Import an existing project** e escolha o repositório.
3. Confirme as configurações (elas vêm do `netlify.toml`) e publique.
4. Em **Domain management**, adicione `ctodareal.pro` e siga as instruções de DNS.

A cada push na branch principal, a Netlify gera e publica o site de novo.

## Publicar na HostGator (alternativa)

1. Gere o site:

   ```bash
   npm install
   npm run build
   ```

2. Abra um cliente FTP (FileZilla, por exemplo) com os dados de FTP do cPanel da HostGator.
3. Envie **todo o conteúdo** da pasta `dist/` (não a pasta em si) para `public_html/`. Inclua o arquivo oculto `.htaccess`, que liga a página 404 do site.
4. Para atualizar, gere de novo e envie os arquivos outra vez, substituindo os antigos.

## O que ainda falta integrar

- **Newsletter** (`src/components/Newsletter.astro`): formulário pronto, sem envio. Procure o comentário `TODO`.
- **Pergunte ao CTO da Real** (`src/pages/index.astro`): formulário pronto, sem envio. Procure o comentário `TODO`.
- **Links dos episódios**: hoje apontam para o canal do YouTube.
