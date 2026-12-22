# Universo Paloma 3D

O universo é a evolução do site oficial, não um site paralelo. Ele é desenvolvido na branch `universo-3d` e só substitui a home depois da validação. Leia também o [inventário](INVENTARIO.md) e as [divergências comerciais](DIVERGENCIAS.md).

Estado: **Fases 1 e 2 prontas, com arte provisória, mais a recepção e o catálogo de serviços.** As páginas estão fora dos buscadores (`noindex`) e nenhum menu do site aponta para elas.

## Rodar

```bash
npm install
npm run dev              # http://localhost:3000/pt/universo
npm run typecheck
npm run test:universe    # Playwright com o Google Chrome instalado; usa a porta 3210
```

`?debug=1` mostra fps, draw calls, triângulos e o nível de qualidade. Use no iPhone para medir.

## Rotas

- `/pt/universo`: cidade em 3D com quatro quadras: a casa da Paloma com a praça e o lago; os serviços (Sites e Sistemas, Social Media e UGC Creator); as lojas (INZAGGI e Kukki Paper) com parquinho e coreto; e a beira do rio, com o PokerCat e o café. Tem também a lista dos sete endereços em HTML.
- `/pt/universo/sites-e-sistemas`: sala 3D e conteúdo completo em HTML.
- `/pt/universo/social-media`: estúdio com dez objetos. Cada um responde a uma dúvida do cliente, com os textos da seção "Comece por aqui" de `content.json`.
- `/pt/universo/inzaggi-store`: sala 3D com os seis produtos do protótipo. Preço e link saem de `content.json`; a compra acontece na loja.
- `/pt/universo/quem-e-a-paloma`: a casinha, com 30 objetos clicáveis: a história no álbum, os três gatos (Oruin, Kukki e Maron), a parede de fotos reais (`lib/universe/photos.ts`), o espelho que muda o cabelo da Paloma (`lib/universe/hair.ts`), os que mostram o jeito de trabalhar dela e a parede das redes (perfis em `lib/universe/socials.ts`): geladeira que abre, cafeteira com café quente, doces, vitrola, mesa de trabalho, espelho, estante, chaves, pole, cama, gatos e outros.
  O texto da página tem layout próprio (`ui/QuemPage.tsx` e `ui/quem.module.css`): os dois lados da mesma moeda, em dourado e neutros. Nos pares de "Os dois lados", a quebra de linha em `content.json` separa o texto de cada lado.

A casa em 3D funciona como uma maquete viva (`rooms/homeLife.tsx`, `ui/HomeControls.tsx`, `lib/universe/homeZones.ts`): os móveis se montam na chegada, a câmera passeia por seis cômodos, os interruptores ligam noite, luzes e vitrola (música gerada pelo navegador, sem arquivo de áudio) e os gatos atendem ao chamado. Com movimento reduzido, tudo aparece pronto e os gatos ficam onde estão. As fotos da Paloma e dos gatos são animações enviadas por ela, convertidas em WebP que toca uma vez (`ui/MotionPhoto.tsx`); a dos gatos veio de um GIF de 312 px e pode ser trocada por um vídeo maior.
- `/pt/universo/pokercat`: estúdio com nove objetos. Aulas, podcast, reviews e os produtos digitais em preparação, sem preço nem venda.
- `/pt/universo/ugc-creator`: estúdio com onze objetos. Beleza, skincare, moda e tech têm um canto cada, por enquanto só com frases (seção "Áreas" de `content.json`). As três telas esperam os primeiros vídeos.
- `/pt/universo/kukki-paper`: loja com dez objetos, um canto para cada categoria já definida pela marca. Sem produto, preço nem link até a inauguração. `/pt/universo/mae-de-pet` redireciona para cá.
- `/{pt,jp}/universo/recepcao`: concierge e formulário de triagem, em HTML.
- `/{pt,jp}/servicos/{automacao-ia-processos,sistemas-produtos-digitais,direcao-digital}`: páginas completas dos serviços que não tinham URL.
- `/jp/universo` e os demais endereços em japonês: redirecionam para `/jp`, porque a cidade só existe em português.

## O que veio do protótipo

O original está intacto em `prototipo/prototipo-universo-paloma.html`. Textos, produtos, preços, links, mensagens, status e easter eggs foram extraídos para `lib/universe/content.json`; um teste compara os dois.

## Conteúdo centralizado

Nenhum texto comercial fica na geometria nem nos GLB. As placas de fachada são desenhadas por código, por cima do modelo.

| Para mudar | Edite |
| --- | --- |
| Texto, entregas ou CTA de um serviço | `lib/site/services.ts` e, nos detalhes, os dicionários |
| Prédio, objeto, URL ou cases de um serviço | `lib/content/services.ts` |
| Perguntas e regras da recepção | `lib/content/concierge.ts` |
| Preço ou link de produto da loja | `lib/universe/content.json` |

A mudança aparece ao mesmo tempo no painel 3D, na recepção e na página convencional.

Revelação progressiva: 1) nome ao passar o mouse; 2) dica curta na etiqueta e na lista; 3) painel do objeto, com problema e resumo; 4) página completa em HTML; 5) triagem, agenda ou diagnóstico pago.

## Arquitetura

| Pasta | Papel |
| --- | --- |
| `lib/universe` | Dados e lógica pura: endereços, conteúdo, objetos, rotas de NPC, SEO |
| `lib/content` | Catálogo de serviços e concierge, comuns ao 3D e às páginas convencionais |
| `components/universe/world` | Cidade: praça, ruas, parque, café e terrenos |
| `components/universe/buildings` | Fachadas |
| `components/universe/rooms` | Interiores, carregados sob demanda |
| `components/universe/characters` | Pessoas, gatos, robô e poses |
| `components/universe/navigation` | Movimento por waypoints |
| `components/universe/camera` | Câmera ortográfica |
| `components/universe/interactions` | Clique, destaque, etiqueta, easter egg |
| `components/universe/assets` | Manifesto, troca por GLB, blockouts |
| `components/universe/ui` | Interface e conteúdo HTML |
| `components/universe/state` | Zustand |
| `tests/universe` | Playwright |

## Decisões

- **Next.js mantido**, sem Vite nem React Router. React 18 exige React Three Fiber 8 e Drei 9.
- **O canvas mora no layout** de `/universo` e sobrevive à troca de rota. A URL define a cena, por isso links e botão voltar funcionam.
- **Sem GSAP:** o `camera-controls`, que o Drei já usa, faz as transições.
- **Blockouts mesclados por material:** cada cena fica perto de 50 draw calls.
- **Barra fora do canvas:** o canvas captura arraste e roda do mouse; a barra garante a saída para o texto no celular.
- **Nada é buscado em CDN** (HDRI, fontes ou decodificadores).
- **O cabeçalho e o rodapé do site continuam**, então a navegação convencional está sempre à mão.

## Adicionar uma sala

1. Criar `rooms/NovaSala.tsx` e os objetos em `lib/universe/objects.ts`.
2. Incluir o id em `SceneId` e preencher `scene` em `establishments.ts`.
3. Registrar a sala em `rooms/loaders.ts` e `UniverseCanvas.tsx`, o prédio (`predio-<chave>`) em `City.tsx`, a câmera em `CameraRig.tsx` e os obstáculos em `navigation.ts`.
4. Trocar os textos fixos do Digital Lab em `UniverseStage.tsx` (título, contato e pré-carregamento).
5. Criar o prédio na praça com id `predio-<chave>`.

## Limitações

- Toda a arte é provisória. A carga de GLB está escrita, mas ainda não foi exercitada com um arquivo real.
- Não testado em Safari, iPhone ou aparelho físico. O teste "celular" é emulação no Chrome.
- Não há avatar do visitante, pathfinding, multiplayer nem som.
- Os produtos não têm foto: o protótipo só usava um desenho de gato.

## Antes de publicar

1. Trocar os assets provisórios e medir em aparelhos reais.
2. Decidir as sete divergências comerciais e revisar o japonês novo com alguém nativo.
3. Validar as três páginas de serviço, mudar `published` em `lib/content/services.ts`, incluí-las no sitemap e ligá-las em `/servicos`.
4. Mudar `UNIVERSE_LAUNCHED` para `true` em `lib/universe/seo.ts` e incluir as rotas em `app/sitemap.ts`.
5. Ligar a home ao universo.
6. Decidir o tom: `tests/copy.test.mjs` proíbe no site travessão, preços e palavras como "essência" e "vitrine", que o protótipo usa. O teste só lê os dicionários, então não acusa o conflito.
