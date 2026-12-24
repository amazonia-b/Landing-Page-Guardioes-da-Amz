# Guardiões da Amazônia — Landing Page

Landing page institucional do projeto **Guardiões da Amazônia** (realização Amazônia B): histórico 2025–2026, indicadores de impacto e visão 2027, com conversão para parceiros.

Construída conforme o *Briefing TI & Comunicação* de 17/12/2026.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 4** · **Framer Motion** (animações, respeitando `prefers-reduced-motion`)
- **Supabase** (Postgres) para números das edições e armazenamento de leads
- **Zod** para validação do formulário · Deploy na **Vercel**

## Rodar localmente

```bash
npm install
cp .env.example .env.local   # preencha as variáveis (opcional para ver a página)
npm run dev                  # http://localhost:3000
```

Sem variáveis de ambiente a página funciona normalmente com o conteúdo local (`src/data/content.ts`); só o envio do formulário exige destino configurado.

Outros comandos: `npm run build`, `npm start`, `npm run lint`.

## Estrutura

```
src/
  app/
    page.tsx            # composição das 16 seções do briefing
    layout.tsx          # fontes, SEO, metadados
    api/lead/route.ts   # recebe o formulário (valida, grava no Supabase, envia ao CRM)
  components/           # Nav, Hero, Impact, Journey, Gallery, Press, PartnerForm, ui
  data/content.ts       # TODO o texto/números/links do briefing (edite aqui)
  lib/data.ts           # leitura das edições no Supabase, com fallback local
supabase/gda_schema.sql # tabelas novas da LP (prefixo gda_)
public/media/           # hero.mp4, hero.jpg e fotos otimizadas
```

## Banco de dados (Supabase)

O banco é compartilhado com outras tabelas. O script [supabase/gda_schema.sql](supabase/gda_schema.sql) cria **apenas** `gda_editions` e `gda_leads` (com RLS), não toca em nada existente e pode ser reexecutado sem risco.

1. Abra o **SQL Editor** do projeto da Amazônia B e rode o conteúdo do arquivo.
2. Copie `URL`, `anon key` e `service_role key` (Project Settings → API) para o `.env.local` / variáveis da Vercel.
3. `gda_editions`: leitura pública (somente SELECT). `gda_leads`: sem acesso pelo navegador; só a API (service role) grava.

## Variáveis de ambiente

| Variável | Uso | Exposta ao navegador? |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL do projeto | sim |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | leitura de `gda_editions` | sim |
| `SUPABASE_SERVICE_ROLE_KEY` | gravar leads | **não — só servidor** |
| `CRM_WEBHOOK_URL` | webhook do CRM aprovado | não |
| `NEXT_PUBLIC_WHATSAPP` | WhatsApp comercial (DDI+DDD+número) | sim |
| `NEXT_PUBLIC_SITE_URL` | URL canônica (SEO/OG) | sim |

`.env*` está no `.gitignore`. **Nunca** commite chaves.

## Segurança

- Cabeçalhos: CSP, HSTS, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy` ([next.config.ts](next.config.ts)).
- Formulário: validação server-side (Zod), honeypot, checagem de origem, limite de tentativas por IP, consentimento LGPD obrigatório, mensagens de erro genéricas.
- Chave `service_role` apenas no servidor; RLS ativado nas tabelas novas.
- Links externos com `rel="noopener noreferrer"`.
- Observação: o limitador é em memória (por instância). Para tráfego alto, trocar por Upstash/Vercel KV.

## Acessibilidade e performance

Skip link, navegação por teclado, foco visível, `aria-*` em filtros/carrossel, redução de movimento respeitada (vídeo não autoplay e animações mínimas), imagens com `loading="lazy"`, layout responsivo (mobile, tablet, desktop).

## Pendências de conteúdo (acervo / Comunicação)

- **Mídia**: baixar do Drive (links no briefing), otimizar (WebP/AVIF para fotos, MP4 H.264 sem áudio para vídeos) e colocar em `public/media/`; depois preencher `src` em `GALLERY` e o hero (`hero.mp4`, `hero.jpg`). Enquanto isso, a página exibe placeholders.
- **Artesanato circular e culinária**: usar registros reais (não genéricos).
- **Depoimentos**: inserir apenas falas autorizadas (`TESTIMONIALS`).
- **Manchetes de mídia**: conferir fidelidade com o original (`PRESS`); incluir data e demais reportagens.
- **Fonte/tipografia oficial**: conferir licença web; logos e régua de marcas por edição; ícones oficiais dos ODS.
- **Política de privacidade**, redes sociais, WhatsApp e CRM aprovados.
- Os números de 2026 são parciais (“+”) até consolidação.

## Mídia (como está organizada)

| Tipo | Onde fica | Observação |
|---|---|---|
| Fotos (WebP, 1600 px, ~150 KB) | `public/media/photos/` | Referenciadas em `src/data/media.ts`; só entram no projeto as que o site usa |
| Hero (16 s, sem áudio) | `public/media/hero.mp4` | Se faltar, a foto estática assume |
| Fotos curadas pelo cliente (22) | `public/media/curadoria/` | Fotos aprovadas por destino (ODS, compostagem, teatro, parceiros…); substituem as com estudantes sentados no chão |
| Ícones oficiais dos ODS 4, 8, 12, 13, 15, 17 | `public/media/ods/` | Pictogramas oficiais da ONU (brasil.un.org) sobre a cor oficial de cada objetivo |
| Vídeos finais por edição (1080p) | **Supabase Storage**, bucket público `gda-media/video/` | URL via `storageUrl()` em `src/data/media.ts` |

Os originais (zips do Drive, HEIC, 4K) **não** ficam no repositório: ficam fora do projeto e são otimizados antes (fotos → WebP; vídeos → H.264 com `ffmpeg`, `+faststart`). Fotos do iPhone vêm em HEIC dentro de arquivos `.png`; converta com `heic-convert` antes do `sharp`.

Para adicionar uma foto: otimize, salve em `public/media/photos/`, e inclua em `GALLERY_2025` ou `GALLERY_2026`.
