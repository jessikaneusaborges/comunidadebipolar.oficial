# COMUNIDADE BIPOLAR

Site estático feito com **Next.js 15 + React 19 + Tailwind CSS**, inspirado na referência "ALIVE Luxury Retreats" (areia, pedra e oliva, títulos em Cormorant Garamond, botões retos). Foto do destaque: `public/images/modelo-espelho.jpg` (troque mantendo o mesmo nome).

## Antes de publicar (checklist)

1. **`lib/site.ts`**: troque `tiktokUrl`, `tiktokHandle` e `email` pelos seus dados reais.
2. **`.env.local`** (copie de `.env.example`): preencha `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GA_ID` e, se quiser, `NEXT_PUBLIC_GSC_VERIFICATION`.
3. **Capas**: abra o site e confira se as 5 capas carregaram (veja "Capas" abaixo).

## Rodar no computador

```bash
npm install
npm run dev        # abre em http://localhost:3000
npm run build      # gera o site final na pasta /out
```

## Como publicar na internet

O comando `npm run build` gera a pasta **`out/`**, um site 100% estático. Escolha uma opção:

- **Vercel (recomendado, grátis):** crie uma conta em vercel.com → "Add New Project" → importe o repositório do GitHub (ou arraste a pasta do projeto com a CLI `npx vercel`). Configure as variáveis de ambiente em *Settings → Environment Variables*. Depois, em *Domains*, conecte seu domínio.
- **Netlify:** em app.netlify.com, use "Deploy manually" e arraste a pasta `out/`.
- **Hospedagem comum (Hostinger, Locaweb, HostGator…):** envie o **conteúdo** da pasta `out/` para a pasta `public_html` via gerenciador de arquivos ou FTP.

Depois de publicar:
- **Google Search Console:** adicione a propriedade do seu domínio, escolha verificação por *tag HTML*, coloque o código em `NEXT_PUBLIC_GSC_VERIFICATION`, publique de novo e envie o sitemap: `https://seudominio/sitemap.xml`.
- **Google Analytics 4:** crie uma propriedade, copie o ID (G-XXXXXXX) para `NEXT_PUBLIC_GA_ID` e publique de novo.

## Como adicionar um novo livro

Edite **`lib/books.ts`** e copie um dos blocos `{ ... }` dentro de `books`. Campos:

| Campo | O que é |
|---|---|
| `slug` | parte da URL: `/livros/<slug>/` (minúsculas, sem acento, com hífens) |
| `title`, `subtitle`, `authors` | dados da obra |
| `category` | rótulo pequeno acima do título (ex.: "Relato pessoal") |
| `themes` | temas para os filtros: `entender`, `diagnostico`, `tratamento`, `familia`, `guias`, `relatos` |
| `affiliateUrl` | seu link de afiliado, exatamente como a Amazon gerou |
| `asin` | ISBN-10 / ASIN da edição (está na URL da Amazon depois de `/dp/`). Usado para a capa |
| `coverImage` | opcional: caminho de uma capa salva em `public/covers/` |
| `edition` | editora, ano, páginas, tradutor e formato (só preencha o que tiver confirmado) |
| `short`, `synopsis`, `presentation`, `topics`, `audience` | textos do card e da página do livro |

Salve e publique de novo. Card, página própria, filtros, "Outros livros", rodapé e sitemap são atualizados automaticamente.

## Como alterar um link de afiliado

Em `lib/books.ts`, troque apenas o valor de `affiliateUrl` do livro. Todos os botões daquele livro (cards, página, barra lateral) usam esse mesmo campo.

## Capas

Por padrão a capa é a imagem original da Amazon, carregada a partir do `asin`, ou seja, é a capa da **mesma edição** do link. Se uma capa não existir, aparece automaticamente um espaço reservado "Capa em breve".
Para usar uma imagem sua: salve em `public/covers/nome.jpg` e adicione `coverImage: "/covers/nome.jpg"` no livro.

## Rastreamento

- Cada clique em "Conhecer o livro" envia ao GA4 o evento **`affiliate_click`** com `book_slug`, `book_title`, `placement` (onde estava o botão) e a origem da visita.
- A origem é lida de `utm_source/utm_medium/utm_campaign` ou do referrer (TikTok é identificado automaticamente).
- Dica: no TikTok use links como `https://seudominio/livros/uma-mente-inquieta/?utm_source=tiktok&utm_campaign=video-05`.
- No GA4, marque `affiliate_click` como **evento-chave** e registre `book_slug` e `placement` como *dimensões personalizadas* para ver os relatórios por livro.

## Estrutura

```
app/                  páginas (início, biblioteca, livros/[slug], sobre, contato, legais, sitemap, robots)
components/           componentes reutilizáveis (Header, BookCard, BookCover, AffiliateButton, Sidebar…)
lib/books.ts          cadastro dos livros
lib/site.ts           nome, TikTok, e-mail e avisos
lib/track.ts          eventos e origem do tráfego
tailwind.config.ts    paleta (cream, sage, peach, ink) e fontes
```

## Guia sobre transtorno bipolar

- Conteúdo: `lib/guide.ts` (capítulos, subpáginas, referências e livros relacionados de cada capítulo).
- Páginas: `/guia/` (sumário), `/guia/<capitulo>/` e `/guia/diario-de-humor/`.
- Para editar um texto, altere o capítulo correspondente em `lib/guide.ts`; navegação, "anterior/próximo", sitemap e menus se atualizam sozinhos.
- Fontes usadas: Ministério da Saúde (PCDT do TAB tipo I e Prevenção do suicídio), NIMH (2025), CANMAT/ISBD (atualização 2023) e Manual MSD.
- **Antes de publicar, peça a revisão de um(a) psiquiatra** e, se quiser, inclua o nome e o CRM da pessoa revisora na página do guia.

### Diário de humor — privacidade

Os registros ficam apenas no navegador de quem usa (localStorage). Nada é enviado a servidores nem ao Google Analytics; a pessoa pode exportar (CSV), imprimir ou apagar tudo. Se no futuro quiser sincronizar entre aparelhos, isso exigirá login, criptografia e adequação à LGPD (dados de saúde são dados sensíveis).

### Prévia com basePath (uso interno)

`PREVIEW_BASE=/caminho npm run build` gera o site sob um subcaminho. No site real, não defina essa variável.

## Profissionais (rede)

- Edite `lib/professionals.ts`. A lista começa vazia de propósito: inclua apenas profissionais que pediram para participar e cujo registro foi conferido (CRM + RQE no portal do CFM; CRP no Cadastro Nacional do CFP).
- Solicitações chegam pelo formulário da página /profissionais/ (abre o e-mail configurado em `lib/site.ts`).

## Medidor de humor

- `components/MoodMeter.tsx`. Anônimo: os dados ficam só no navegador (localStorage). Registros antigos do Diário de humor são importados automaticamente.
- Três etapas: Registrar → Meus gráficos (7/30/90 dias) → Levar ao médico (imprimir/PDF, WhatsApp, copiar, CSV).
