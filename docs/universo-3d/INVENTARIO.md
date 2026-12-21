# Inventário de conteúdo do site oficial

Auditoria de 21/12/2026: repositório, 16 páginas publicadas em palomaalbieri.com e protótipo HTML. As páginas publicadas foram baixadas e comparadas, trecho a trecho, com a versão local.

## 1. Páginas

"No ar" = resposta de palomaalbieri.com no dia da auditoria. Todas existem em `/pt` e `/jp`.

| Rota | No ar | Fonte do texto | Destino no universo |
| --- | --- | --- | --- |
| `/` (home) | sim | dicionários, `lib/site/tracks.ts` | praça, Quem é a Paloma |
| `/servicos` | sim | `lib/site/services.ts` | recepção |
| `/servicos/sites-experiencias-web` | **404** | `lib/site/web-service.ts` | Digital Lab, computadores |
| `/servicos/automacao-ia-processos` | nova | catálogo | Digital Lab, robô |
| `/servicos/sistemas-produtos-digitais` | nova | catálogo | Digital Lab, servidor |
| `/servicos/direcao-digital` | nova | catálogo | Digital Lab, quadro |
| `/presenca`, `/estrutura` | sim | `lib/site/tracks.ts` | perguntas do concierge |
| `/triagem` | sim | dicionários (`triage`, `contact`, `availability`) | recepção |
| `/diagnostico` | sim | dicionários (`diagnostic`) | recepção, painel do diagnóstico |
| `/portfolio` | sim | dicionários (`portfolio`) | telão do Digital Lab (falta ligar) |
| `/portfolio/paloma-albieri` | sim | dicionários (`portfolio.paloma_case`) | telão do Digital Lab (falta ligar) |
| `/privacidade` | **404** | `lib/site/privacy.ts` | continua convencional |
| `/pacotes` | 301 para `/diagnostico` | `next.config.mjs` | mantido |

O repositório está à frente do site publicado: privacidade, página de Sites & Experiências Web, atalho de teclado e links de privacidade ainda não foram ao ar. Fora isso, o texto publicado e o local são iguais.

## 2. Serviços oficiais

| Serviço | Estabelecimento | Objeto | Entregáveis | Metodologia | Cases | JP |
| --- | --- | --- | --- | --- | --- | --- |
| Diagnóstico Estratégico Digital | Recepção | painel | sim | sim | **falta** | sim |
| Sites & Experiências Web | Sites e Sistemas | computadores | sim | 6 etapas | episódios 01 e 03, case próprio | sim |
| Automação, IA & Processos | Sites e Sistemas | robô | sim | geral, 3 passos | episódio 02 | resumido |
| Sistemas & Produtos Digitais | Sites e Sistemas | servidor | sim | geral, 3 passos | **falta** (usa a experiência dos 14 setores) | resumido |
| Direção Digital | Sites e Sistemas | quadro | sim | geral, 3 passos | **falta** | resumido |

- "Geral" é o bloco "Como começamos", igual para todos. As etapas próprias de cada serviço precisam ser escritas.
- "Resumido": o detalhamento dos cinco pilares só existe em português (61 textos sem tradução).
- Os três episódios do portfólio são arquiteturas de referência anonimizadas. A própria página avisa que os impactos são objetivos, não métricas verificadas.

## 3. Formulários e integrações

| Item | Onde | Situação |
| --- | --- | --- |
| Formulário de triagem, versões rápida e completa | `ContactForm.tsx`, `public/__forms.html` | Netlify Forms, formulário `contact`. A recepção usa o mesmo, sem campo novo |
| Honeypot antispam | campo `website` | mantido |
| Agenda de 15 minutos | `lib/site/appointments.ts` | Google Agenda incorporado em `/triagem#agenda` |
| Google Analytics 4 com consentimento | `lib/tracking.ts`, `Analytics.tsx` | eventos de página, triagem, contato e agenda |
| Origem do contato (UTM, página de entrada) | `lib/tracking.ts` | enviada com o formulário |
| Feed do Instagram | `lib/instagram` | home |
| Contato direto | rodapé, home | WhatsApp, e-mail, Instagram |
| INZAGGI Store | protótipo | só links; nenhuma integração com a loja |

## 4. Problemas encontrados

1. **`/sobre`, `/trabalho` e `/contato` terminam em 404 no ar.** O middleware de idioma responde antes dos redirecionamentos do `netlify.toml`. Corrigido na branch, em `next.config.mjs`.
2. **`/presenca` e `/estrutura` estão no ar sem acentos** ("Presenca digital para quem chega e nao sabe..."), e o bloco de trilhas da home também. Não corrigido: é texto comercial seu.
3. **O `netlify.toml` pede `noindex` para `/portfolio/*`**, mas o sitemap lista a página e o cabeçalho não aparece na resposta publicada. É preciso escolher uma das duas intenções.
4. A página de privacidade ainda não foi publicada, e o formulário publicado não aponta para ela.

## 5. Mapa de URLs

Nenhuma URL existente muda. O universo entra em `/pt/universo` e só substitui a home depois da validação.

| Antiga | Nova | Tipo |
| --- | --- | --- |
| `/sobre`, `/{idioma}/sobre` | `/{idioma}#sobre` | 301 |
| `/contato`, `/{idioma}/contato` | `/{idioma}#contato` | 301 |
| `/trabalho`, `/{idioma}/trabalho` | `/{idioma}` | 301 |
| `/{idioma}/pacotes` | `/{idioma}/diagnostico` | 301, já existia |

## 6. Idiomas

Português e japonês estão completos no site oficial. No universo, a praça e as salas só existem em português; a recepção e as páginas de serviço existem nos dois.

Para incluir o inglês:

1. Acrescentar `'en'` a `locales` em `lib/i18n/config.ts` e criar `en.json`. O TypeScript passa a acusar os textos que faltam no catálogo, na recepção e nas páginas de serviço.
2. Revisar os pontos com `pt|jp` fixo: `Header.tsx`, `layout.tsx`, `next.config.mjs`, `lib/tracking.ts`, `lib/seo/metadata.ts`, `lib/universe/seo.ts` e `app/sitemap.ts`.
