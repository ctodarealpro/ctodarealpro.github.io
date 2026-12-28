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

- **Rascunhos e agendamento**: todo post começa como rascunho (`draft: true` é o padrão). Em produção, só entram posts com `draft: false` e `date` igual ou anterior ao dia atual em `America/Sao_Paulo`. Em `npm run dev`, todos aparecem; posts com data futura mostram o aviso "Agendado para...".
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

Os posts publicados servem de modelo, por exemplo `src/content/blog/qual-ia-usar-na-empresa-shadow-ai.mdx`. As capas ficam em `src/content/blog/imagens/`, em JPG 16:9 com o assunto centralizado (os cards cortam as laterais).

### Agendar publicação

Use `draft: false` e informe a data futura em `date`. O workflow `.github/workflows/deploy.yml`, o mesmo que publica a cada push na `main`, também roda todo dia às 07:17 no horário de São Paulo (10:17 UTC) e gera o site de novo. Não precisa de secret nem de configuração extra.

Posts com data futura ficam fora dos caminhos estáticos, listagens, RSS e sitemap até o build do dia de publicação. Pontos de atenção:

- O agendamento só vale depois que o post e o workflow estão na `main`.
- O GitHub pode atrasar execuções agendadas. Para publicar na hora, use **Actions → Publicar no GitHub Pages → Run workflow**.
- Em repositório público, o GitHub desativa workflows agendados após 60 dias sem atividade no repositório. Se isso acontecer, reative na aba **Actions**.

### FAQ e séries

O frontmatter aceita `faq` como lista de `{ pergunta, resposta }`; o mesmo conteúdo é exibido no fim do artigo e usado no JSON-LD `FAQPage`. Para uma série, use `serie` com o nome comum e `parte` com um inteiro positivo. O bloco de navegação conta as partes encontradas e deixa as ainda não publicadas como "Em breve".

## Como adicionar um episódio do podcast

Cada episódio é um arquivo em `src/content/episodes/`. O nome do arquivo vira o endereço da página, então use o título do episódio (é melhor para busca), por exemplo `qual-a-real-missao-do-cto-nome-empresa.md` vira `/podcast/qual-a-real-missao-do-cto-nome-empresa/`.

```markdown
---
number: 6
title: Qual a real missão do CTO? Nome, Empresa
guest: Nome do Convidado
role: CTO na Empresa
youtubeUrl: https://www.youtube.com/watch?v=XXXXXXXXXXX
spotifyUrl: https://open.spotify.com/episode/XXXXXXXX   # opcional, vira o botão "Ouvir no Spotify"
cover: ../../assets/episodes/XXXXXXXXXXX.jpg            # opcional, capa do player (1280x720)
date: 2027-01-15                                        # opcional
duration: 3600                                          # opcional, em segundos
guestUrl: https://www.linkedin.com/in/convidado         # opcional
summary: Resumo curto do episódio.                      # aparece na lista e no topo da página
chapters:                                               # opcional, capítulos clicáveis
  - { start: 0, title: Abertura }
  - { start: 312, title: Como chegou à cadeira de CTO }
---

Texto sobre o episódio, em um ou dois parágrafos.
```

A ordem segue o campo `number`. A página tem o vídeo do YouTube (carrega só no clique, para não pesar), os capítulos que pulam para o ponto certo do vídeo e os dados estruturados para o Google.

## Pergunte ao CTO da Real (assistente)

O card da home responde perguntas usando só o conteúdo público do site. Funciona assim:

1. No build, o site gera `/conhecimento.json` com os posts publicados, os episódios e os serviços.
2. O formulário manda a pergunta para um webhook do n8n, junto com um token do Cloudflare Turnstile.
3. O workflow `n8n/pergunte-ao-cto.json` confere tudo, chama o Claude e devolve a resposta com até 3 fontes do site.

Sem as variáveis de ambiente abaixo, o card mostra só o exemplo e o aviso "Em breve".

### Proteções

- **Abuso e custo**: Turnstile em todo envio (barra robôs), limite por IP (5 por hora, 20 por dia), teto global de chamadas ao modelo por dia (300) e pergunta de no máximo 500 caracteres. O IP é guardado só como hash. Tudo isso é ajustável no nó "Configuração".
- **Prompt injection**: a pergunta é limpa (sem caracteres de controle nem sinais de tag) e vai isolada dentro de `<pergunta>`, tratada como dado. O modelo não tem ferramentas nem internet, só a base do site, e as regras mandam recusar pedidos fora do tema. A saída é JSON com esquema fixo.
- **Saída**: o n8n remove links do texto e só aceita fontes que existem na base. No navegador, a resposta entra só como texto (nunca HTML) e só links do próprio site viram link.
- **Origem**: CORS e checagem do cabeçalho `Origin` aceitam só `ctodareal.pro`.

### Como ligar

1. **Turnstile**: no painel da Cloudflare, crie um widget Turnstile para `ctodareal.pro`. Guarde a site key (pública) e a secret key.
2. **Chave do Claude**: crie uma chave em console.anthropic.com. No n8n, crie uma credencial do tipo **Anthropic** com ela.
3. **Importar o workflow**: no n8n, importe `n8n/pergunte-ao-cto.json`. No nó "Claude", escolha a credencial Anthropic. No nó "Configuração", cole a secret do Turnstile e troque o `salt`. Ative o workflow (os limites só valem com ele ativo, em produção).
4. **Site**: defina no build (Netlify: Site settings, Environment variables; local: copie `.env.example` para `.env`):
   - `PUBLIC_ASK_CTO_ENDPOINT=https://n8n.ctodareal.pro/webhook/pergunte-ao-cto`
   - `PUBLIC_TURNSTILE_SITE_KEY=<site key>`
5. Gere o site de novo e teste na home.

O modelo padrão é `claude-opus-5-5` com esforço baixo. Para gastar menos, troque `model` no nó "Configuração" por `claude-haiku-5-5`. A base vai com cache de prompt de 1 hora, então o custo maior por pergunta é a resposta. As perguntas ficam no histórico de execuções do n8n: bom para descobrir pautas, mas trate como dado pessoal (LGPD) e configure a retenção de execuções.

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

E-mail, telefone, LinkedIn, YouTube, Instagram e a bio curta ficam em `src/lib/site.ts`. O botão "Agendar uma conversa" usa `SCHEDULE_HREF`, no mesmo arquivo. Hoje ele abre o WhatsApp do Marco com uma mensagem pronta (`SCHEDULE_MESSAGE`). Para trocar por uma agenda online, mude o link ali.

## Publicar no GitHub Pages (atual)

O site está publicado em https://ctodareal.pro/ (domínio ativado em 2026-12-06, com HTTPS obrigatório), a partir do repositório `ctodarealpro/ctodarealpro.github.io`. O endereço https://ctodarealpro.github.io/ redireciona para o domínio.

- A cada push ou merge na branch `main`, o workflow `.github/workflows/deploy.yml` gera e publica o site em menos de 1 minuto. Também dá para rodar manualmente na aba **Actions**.
- Para mudanças, trabalhe numa branch e abra um pull request. O site só muda depois do merge.
- O assistente "Pergunte ao CTO" lê `PUBLIC_ASK_CTO_ENDPOINT` e `PUBLIC_TURNSTILE_SITE_KEY` das variáveis do repositório (**Settings > Secrets and variables > Actions > Variables**). Depois de preencher, rode a publicação de novo.

### Como o domínio ctodareal.pro foi apontado (referência)

O DNS do domínio fica na HostGator (cPanel, **Zone Editor**). Hoje o site em `ctodareal.pro` é um site do Canva (IP `103.169.142.0`, via Cloudflare). O e-mail é da HostGator e usa o registro próprio `mail.ctodareal.pro` (`162.241.2.122`), que não muda.

1. **Antes de tudo, proteja o domínio:** no GitHub, em **Settings > Pages** da conta `ctodarealpro` (configurações da conta, não do repositório), adicione `ctodareal.pro` em **Verified domains** e crie o registro TXT que o GitHub pedir (`_github-pages-challenge-ctodarealpro`). Isso impede outra conta de usar o domínio.
2. **Webmail e FTP:** hoje `webmail` e `ftp` são CNAME para `ctodareal.pro`, ou seja, apontam para o Canva e não funcionam. Troque os dois por registros **A** para `162.241.2.122` (servidor da HostGator).
3. **SPF:** no TXT `v=spf1 a mx include:websitewelcome.com ~all`, tire o `a` (ele autoriza o IP do site, que não envia e-mail). Fica `v=spf1 mx include:websitewelcome.com ~all`.
4. **Domínio principal:** apague o registro A atual de `ctodareal.pro` (`103.169.142.0`) e crie quatro registros A:
   `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
   Opcional, IPv6: quatro AAAA de `2606:50c0:8000::153` a `2606:50c0:8003::153`.
5. **www:** troque `www` por um CNAME para `ctodarealpro.github.io`.
6. **No repositório:** em **Settings > Pages**, preencha **Custom domain** com `ctodareal.pro` e marque **Enforce HTTPS** quando o certificado ficar pronto. Como a publicação é feita pelo GitHub Actions, não é preciso arquivo `CNAME`.
7. Confira com `dig +short ctodareal.pro`: devem aparecer os quatro IPs do GitHub. A propagação leva até 24 horas.
8. Depois, desconecte o domínio do site no Canva, para o Canva não tentar renovar certificado dele.

Para voltar para o site do Canva, basta restaurar o registro A antigo (`103.169.142.0`) e o `www`.

### Registros TXT que precisam ficar no DNS

- `google-site-verification=...` na raiz: verifica o domínio no Google Search Console (propriedade de domínio `ctodareal.pro`). Se for apagado, o Search Console perde o acesso.
- `_github-pages-challenge-ctodarealpro`: protege o domínio no GitHub Pages.
- O `canva-domain-verify` foi removido em 06/12/2026, porque o site não está mais no Canva.

O sitemap `https://ctodareal.pro/sitemap-index.xml` já foi enviado ao Search Console. Ele se atualiza sozinho a cada publicação.

## Publicar na Netlify (alternativa)

O arquivo `netlify.toml` já está pronto (build `npm run build`, pasta `dist`).

1. O repositório já está no GitHub.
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

## Google Analytics

O código fica em `src/components/Analytics.astro` e só entra no site quando existe a variável `PUBLIC_GA_ID` no build.

Como ligar:

1. No Google Analytics, crie uma propriedade para o site e um fluxo de dados da Web com o endereço `https://ctodareal.pro`.
2. Copie o ID de medição (começa com `G-`).
3. No GitHub, em Settings, Secrets and variables, Actions, aba Variables, crie `PUBLIC_GA_ID` com esse valor.
4. Rode o deploy de novo (Actions, "Run workflow") ou faça qualquer merge na `main`.

Eventos registrados além das visitas: `contato_whatsapp`, `contato_email`, `resumo_ia` e `compartilhar`, cada um com o texto do botão e a página. Para virarem conversões, marque `contato_whatsapp` e `contato_email` como eventos principais no Analytics.

## Google Tag Manager e aviso de cookies

A medição passa por `src/components/Analytics.astro`:

- Com `PUBLIC_GTM_ID` (GTM-XXXXXXX), o site carrega o Google Tag Manager e o Analytics vira uma tag dentro dele. Novas ferramentas (Clarity, pixels e outras) entram pelo painel do GTM, sem PR.
- Sem GTM, mas com `PUBLIC_GA_ID`, o Analytics carrega direto, como antes.
- Sem nenhum dos dois, nada carrega e o aviso de cookies não aparece.

Para ligar o GTM, crie a variável `PUBLIC_GTM_ID` no GitHub (Settings, Secrets and variables, Actions, Variables) e rode o deploy de novo. No GTM, a tag do Google Analytics 4 deve usar o gatilho "Initialization - All Pages" e **não** pode coexistir com o `PUBLIC_GA_ID` carregando direto, senão a visita conta em dobro.

O aviso de cookies (`src/components/ConsentBanner.astro`) tem só o botão OK. O consentimento começa negado (Consent Mode v2) e passa a concedido quando a pessoa clica. A escolha fica no navegador (`localStorage`, chave `consent-v1`). Os cliques medidos (`contato_whatsapp`, `contato_email`, `resumo_ia`, `compartilhar`) vão ao dataLayer com esses nomes, para serem usados como gatilhos de "Evento personalizado" no GTM.

## Imagens de compartilhamento e SEO

- Cada post usa a própria capa como imagem de compartilhamento, recortada em 1200x630 (o tamanho que WhatsApp, LinkedIn, X e Facebook esperam). Episódios usam a capa do episódio.
- Home, blog e podcast têm imagens próprias em `src/assets/og/` (`og-home.jpg`, `og-blog.jpg`, `og-podcast.jpg`). Qualquer página sem imagem usa a da home.
- Dados estruturados (JSON-LD) ficam em `src/lib/schema.ts`: WebSite e Person na home, Blog no índice do blog, BlogPosting nos posts, PodcastSeries e PodcastEpisode no podcast, e a trilha de navegação (BreadcrumbList) nas páginas internas.
- O sitemap traz a data de cada post e episódio (`updated`, ou `date`). Ao revisar um post, preencha `updated` no cabeçalho para o Google saber que mudou.

## O que ainda falta integrar

- **Newsletter** (`src/components/Newsletter.astro`): formulário pronto, sem envio. Procure o comentário `TODO`.
- **Pergunte ao CTO da Real**: código pronto, falta ligar (veja a seção do assistente acima).
