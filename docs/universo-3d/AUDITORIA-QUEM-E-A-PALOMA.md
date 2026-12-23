# Quem é a Paloma: registro completo e auditoria

Estado em 23/12/2026, branch `universo-3d`, prévia `deploy-preview-4`. Este documento reúne tudo o que foi decidido e construído no endereço "Quem é a Paloma": a casa em 3D e a página escrita que fica abaixo dela. Serve de referência para aprofundar os próximos estabelecimentos com o mesmo nível de cuidado.

Endereço: `/pt/universo/quem-e-a-paloma`. A versão em japonês ainda não existe: `/jp/...` redireciona para a home japonesa.

---

## 1. O conceito

O Universo Paloma é uma cidade isométrica em 3D. Cada estabelecimento representa uma frente de trabalho ou um projeto da Paloma. "Quem é a Paloma" é a casa dela: o único endereço pessoal, que apresenta a pessoa por trás de todos os outros.

O endereço tem duas camadas, de propósito:

| Camada | O que é | Tom | Fonte do texto |
| --- | --- | --- | --- |
| **Casa 3D** (topo) | Sala explorável: cada objeto guarda um pedacinho da Paloma | Afetivo, brincalhão, cheio de piadas internas | `lib/universe/content.json` → `pages.quem`, revisado pelo `TEXTOS-CASA.md` |
| **Página escrita** (abaixo) | Apresentação editorial, com cara de revista de moda | Mais organizado, ainda na primeira pessoa e feminino | `lib/universe/quemEditorial.ts`, segundo o `GUIA-QUEM-E-A-PALOMA.md` |

**Regra decidida:** as duas copys ficam separadas e não se misturam no código. Elas contam a mesma história com palavras diferentes. A conferência da seção 9 garante que não se contradizem.

**Fio condutor:** as duas camadas são um **jogo**. Na casa, a visitante explora objetos e conta descobertas. Na página, cada seção tem uma missão que desbloqueia uma conquista. A linguagem visual do jogo é a mesma nos dois lugares: ametista, dourado e rubi, plaquinhas douradas e cantoneiras.

---

## 2. Identidade visual

### Paleta

A regra oficial do Universo é um acento por endereço; o de "Quem é a Paloma" é o **dourado**. Por decisão da Paloma em 23/12/2026, registrada em `DIVERGENCIAS.md`, este endereço também usa **ametista, violeta e rubi**, num visual de revista de moda.

| Token | Hex | Uso |
| --- | --- | --- |
| Dourado | `#b49a5f` | Fios, cantoneiras, botões "foil", números |
| Dourado profundo | `#86602b` | Sombras do dourado |
| Dourado claro | `#efe3cc` | Texto sobre ametista, plaquinhas |
| Creme | `#f5efe6` | Fundo principal da página e miolo dos pop-ups |
| Areia | `#d8c7b2` | Divisórias suaves |
| Café | `#4a3428` | Texto secundário, seção dos gatos |
| Tinta | `#14100e` | Texto principal |
| Rubi | `#5b0618` / profundo `#37060e` / claro `#f0dee2` | Faixa de palavras, numerais romanos, aspas, cartão de Social Media |
| Ametista | `#3c2446` / profundo `#260a30` | HUD, cartões, balões, moldura dos pop-ups, seção de habilidades |
| Violeta | `#e6dcec` | Ametista claro, fundo da sala 3D |
| Esmeralda | `#083b32` | Apenas no cartão de Sites e Sistemas (cor daquele endereço) |

**Foil dourado:** o gradiente `110deg, #b49a5f → #e6d2a0 → #c3a86c → #f2e6c8 → #b49a5f`, com brilho que desliza no hover. Aparece em botões principais, no "Saiba mais", nas plaquinhas de nome e nas barras de progresso.

### Tipografia

- **Títulos:** Cormorant Garamond (`--font-display`), peso 600, itálico nos destaques (numerais, faixa, citação, nomes nas plaquinhas).
- **Texto:** Inter (`--font-body`), 18 px na página, entrelinha 1,65.
- **Japonês (futuro):** Noto Sans JP (`--font-jp`).

### Linguagem gráfica

- **Joias:** cartões com fundo de pedra preciosa, fio dourado e cantoneiras.
- **Revista:** numerais romanos na trajetória, citação gigante em itálico, faixa de palavras em movimento.
- **Jogo:** ficha da jogadora, barras com gomos, losangos de progresso, troféus, avisos de "Conquista desbloqueada".
- **Granulado** leve, com opacidade de 0,045, para dar textura de papel.

---

## 3. A casa em 3D

### Visual

- Sala isométrica com piso de madeira, paredes creme com rodapé ametista e teto rosado. O fundo é um degradê `#f0dee2 → #e6dcec`.
- **Entrada:** os móveis "pousam" um a um, de cima para baixo, do fundo à esquerda até a frente, como numa maquete (`PopIn`).
- **Personagem:** a Paloma em estilo chibi fica no centro. O cabelo dela pode mudar pelo espelho.
- **Gatos:** os três são os reais. Kukki é laranja e branco, Oruin é todo rajado e Maron é rajado e branco.
- **Assets:** todos os modelos ainda são **provisórios (blockout)**, feitos em código. A troca por GLB segue o `ASSETS.md`.

### Interface fixa da sala

| Elemento | Onde | O que faz |
| --- | --- | --- |
| **Voltar à praça** | Alto, à esquerda | Volta à cidade |
| Dica "Psiu... cada objeto guarda um pedacinho de mim." | Ao lado | Orienta a exploração |
| **Aproximar / Afastar / Redefinir câmera** | Alto, à direita | Zoom e recentralizar |
| **Interruptores** | Direita | Modo noturno, Acender as luzes, Colocar uma trilha sonora, Convocar a diretoria |
| **Cômodos** | Embaixo, no centro | Casa toda, Cozinha, Escritório, Sala, Gatos, Pole, Quarto. A câmera passeia até cada um e mostra a frase do cômodo |
| **O que tem aqui** | Embaixo, à esquerda | Lista acessível com todos os objetos. É o caminho do teclado e do leitor de tela, e abre o pop-up direto |
| **Ler em texto / Site convencional / Recepção** | Barra abaixo da cena | Desce para a página escrita / vai para `/pt` / abre a recepção |

**Frases dos cômodos:**
- Cozinha: "Onde o café abastece as ideias e a Nutella abastece a alma."
- Escritório: "Onde a curiosidade vira estratégia e as ideias viram projetos."
- Sala: "Boa música, boas histórias e espaço para uma boa conversa."
- Gatos: "Conheça os verdadeiros proprietários desta residência."
- Pole: "Onde a força encontra a feminilidade e a mente desacelera."
- Quarto: "Meu pequeno refúgio do mundo. O Maron provavelmente chegou primeiro."

### Efeitos vivos da casa

| Efeito | Gatilho | Comportamento |
| --- | --- | --- |
| **Modo noturno** | Interruptor | A janela redonda mostra lua e estrelas, surgem pontinhos de luz no ar, as luminárias pendentes acendem fortes com cone de luz |
| **Acender as luzes** | Interruptor | Ao apagar, tudo que brilha diminui: pisca-pisca, abajur e telas (`GlowDimmer`) |
| **Trilha sonora** | Interruptor ou vitrola | Toca uma faixa original de ~10 s feita no navegador (Web Audio, sem arquivo). O disco gira mais rápido, notas musicais sobem e a Paloma balança no ritmo. Para sozinha no fim, ao desligar, ao sair da casa ou ao esconder a aba |
| **Convocar a diretoria** | Botão | Balão "Kukki! Oruin! Maron! Reunião extraordinária. Temos petiscos!" e os três gatos correm até a frente da Paloma, ficam um pouco e voltam. A câmera vai para o canto dos gatos |
| **Animações de objeto** | Clique | Pulinho (hop), balanço (wiggle), giro (spin), brilho (glow) ou aceno (wave), conforme o objeto |
| **Geladeira** | Clique | A porta abre de verdade e mostra os doces |
| **Abajur** | Clique | A luz fica mais forte |
| **Objetos "lift"** | Passar o mouse | Sobem levemente (mala, quebra-cabeça, ferramentas, telescópio, cavalete, mesinha) |
| **Marcador** | Sempre | Losango sobre cada objeto que flutua e fica amarelo no hover |

Com **movimento reduzido**, o marcador não flutua, a câmera não passeia com animação e os balões vêm escritos de uma vez.

### Balões e pop-ups com cara de jogo (só na casa)

- **Etiqueta ao passar o mouse:** plaquinha ametista com borda e seta dourada, o nome do objeto em Cormorant itálico e a dica embaixo.
- **Balão de fala:** caixa de diálogo de jogo.
  - O nome de quem fala fica numa plaquinha dourada no topo.
  - O texto aparece letra a letra, a 14 ms por letra.
  - Quando o objeto tem mais contexto, aparece o botão **"Saiba mais ›"**. Sem ele, uma setinha dourada pisca no fim do texto.
  - Dura 3,4 s mais o tempo de digitação, e ganha 6 s extras quando tem "Saiba mais".
  - Fica à frente dos controles da sala, para o botão nunca ser coberto.
- **Pop-up:** janela de jogo com moldura ametista, fio e cantoneiras douradas, miolo creme, botão fechar ametista que gira no hover e botões dourados "foil".
  - A fala do objeto aparece no topo como caixa de diálogo.
  - No pé, a barra **"Descobertas na casa"**, com um gomo por objeto (x/29). Ela conta cada objeto usado pela primeira vez.
- **Fluxo do clique:**
  - **Pela cena (mouse ou toque):** objeto com pop-up → balão com "Saiba mais" → pop-up. Se o objeto não tem fala própria, o balão usa o título do pop-up como chamada.
  - **Pela lista "O que tem aqui":** abre o pop-up direto.
  - **Ferramentas** (espelho, mesinha do café, mural): abrem direto em qualquer caminho.

### Mapa de cliques: os 29 objetos da casa

Legenda: **Balão** = fala no clique; **Saiba mais →** = pop-up oferecido no balão; **Direto** = abre sem balão.

| # | Objeto (dica) | Cômodo | Balão | Para onde leva |
| --- | --- | --- | --- | --- |
| 1 | Retrato (Sobre mim) | Sala | Título do pop-up | Saiba mais → "Muitas versões. Uma só Paloma." com foto `sobre-mim` e link "Como cheguei até aqui" → `#minha-historia` (trajetória na página escrita) |
| 2 | Quadro dos gatos (Os donos da casa) | Sala | "Kukki, Oruin e Maron: os donos da casa 🐾" | Saiba mais → pop-up com a foto dos três |
| 3 | Mala (Vamos viajar?) | Quarto | Título | Saiba mais → "Aventureira, com algumas condições." |
| 4 | Oruin (Dizer oi, de longe) | Gatos | "Sua solicitação de carinho está em análise." | Saiba mais → "O departamento de segurança." |
| 5 | Maron (Oferecer a mão) | Quarto | "Prrrr... podemos ser amigos." | Saiba mais → "O diplomata da família." |
| 6 | Kukki (Fazer carinho) | Gatos | "Miau! Humano aprovado. Agora, cadê o petisco?" | Saiba mais → "O departamento de relações públicas." |
| 7 | Geladeira (Abrir a geladeira) | Cozinha | Duas falas em rodízio: docinho e fiscais / sorvete é necessidade básica | Só balão, e a porta abre |
| 8 | Cafeteira (Aceita um café?) | Cozinha | "Um mocha quentinho com chantilly?..." | Só balão |
| 9 | Doces e batatinha (Doce ou salgado?) | Cozinha | "Pode pegar! Compartilho tudo. Menos a última porção de batatinha." | Saiba mais → "O equilíbrio alimentar segundo Paloma." |
| 10 | Mural dos endereços (Por onde começamos?) | Escritório | — | **Direto:** diretório "Por onde começamos?" com Recepção e todos os estabelecimentos, cada um com link |
| 11 | Mesa de trabalho (Onde as ideias saem do papel.) | Escritório | Título | Saiba mais → "Estratégia na cabeça, mão na execução." com link "Conheça meus projetos digitais" → `/pt/universo/sites-e-sistemas` |
| 12 | Espelho (Escolha uma versão da Paloma.) | Quarto | — | **Direto:** "Meu cabelo também tem personalidade própria." com 7 fases (Pontas vinho, Preto, Mechas rosa, Loiro, Mechas lilás, Mechas azuis, Acobreado). Muda o cabelo da Paloma na hora, e a escolha vale em todas as salas |
| 13 | Estante (As ideias em que acredito.) | Escritório | Título | Saiba mais → "Autenticidade não é enfeite. É estratégia." com três princípios |
| 14 | Parede de fotos (Vida real faz parte) | Sala | Título | Saiba mais → "A vida acontece fora das telas também." com 4 quadros: O Diabo Veste Prada, Naruto, BTS, Jack Sparrow |
| 15 | Vitrola (Escolher a trilha sonora da casa.) | Sala | 5 falas em rodízio (ARMYs, pagode, pedrada, sexta-feira, autoestima) | Liga a música, uma faixa por fala |
| 16 | Abajur (Iluminar as ideias.) | Sala | "Pronto. Um pouco mais de clareza nunca fez mal a ninguém." | Saiba mais → "Clareza antes de qualquer coisa." |
| 17 | Pole (Um momento para mim.) | Pole | "Girando! As tarefas podem esperar alguns segundos." | Saiba mais → "Delicadeza também exige força." |
| 18 | Mesinha do café (Vamos conversar sobre suas ideias?) | Sala | — | **Direto:** recepção (perguntas e recomendação de serviço, com caminho para a triagem) |
| 19 | Cama (Respeite o horário do cochilo.) | Quarto | "Shhh... o departamento responsável pelos cochilos está em expediente." | Saiba mais → "Minha produtividade também tem modo avião." |
| 20 | Arranhador dos gatos (Conhecer a INZAGGI Store) | Gatos | Título | Saiba mais → "Uma loja para quem entende quem realmente manda na casa." com link → `/pt/universo/inzaggi-store` |
| 21 | Paloma (Dizer oi) | Centro | "Entre, fique à vontade! ... Quase tudo." | Só balão, com aceno |
| 22 | Quebra-cabeça (Vamos conectar as peças?) | Sala | Título | Saiba mais → "Antes de montar, eu observo as peças." |
| 23 | Caixa de ferramentas (Eu também construo.) | Gatos | Título | Saiba mais → "Não sou apenas a pessoa das ideias." |
| 24 | Telescópio (Olhar além do óbvio.) | Cozinha | Título | Saiba mais → "Minha pergunta favorita é: por quê?" |
| 25 | Cavalete (Criatividade além das telas.) | Escritório | Título | Saiba mais → "Bonito, sim. Sem propósito, não." mais "Quando estou longe do computador..." |
| 26 | Globo (Sem fronteiras para criar.) | Pole | "E aí, de onde vem nosso próximo projeto?" | Saiba mais → "Estou no Japão. Você não precisa estar." |
| 27 | Celular Instagram | Escritório | Título | Saiba mais → "Me acompanhe no Instagram" com link para o perfil |
| 28 | Celular TikTok | Escritório | Título | Saiba mais → "Me acompanhe no TikTok" com link para `tiktok.com/@palomaalbieri` |
| 29 | Celular LinkedIn | Escritório | Título | Saiba mais → "Me acompanhe no LinkedIn" com link para `linkedin.com/in/paloma-albieri` |

A coluna "Cômodo" é aproximada, pela posição na sala.

**Entrada na casa:** pela cidade, o prédio "Quem é a Paloma" ("Entrar") faz a animação de entrada e navega para `/pt/universo/quem-e-a-paloma`.

---

## 4. A página escrita "Quem é a Paloma?"

### Estrutura, de cima para baixo

| # | Seção (âncora) | Layout | Fundo | Interação / missão |
| --- | --- | --- | --- | --- |
| 1 | **Abertura** | Título "Eu nunca coube em uma única definição." à esquerda, com as palavras subindo uma a uma. Retrato recortado à direita, sobre ametista, com a **ficha da jogadora** acima e o **inventário** junto à perna direita. Texto e botões embaixo | Creme + painel ametista | **Cafeína em dia:** tomar café até encher a energia |
| 2 | **Faixa de palavras** | Duas linhas gigantes em itálico, deslizando em sentidos opostos com a rolagem: "Criativa e analítica · Estratégia e tecnologia · Gente e silêncio" | Rubi | Decorativa (oculta de leitores de tela) |
| 3 | **Minha trajetória** (`#minha-historia`) | Título e foto emoldurada que inclina; linha do tempo com numerais romanos I–V que se desenha conforme a rolagem | Creme | **Fora do roteiro:** ler até o fim |
| 4 | **Citação** | Aspas rubi gigantes e a frase "Nunca achei que precisaria abandonar uma área para trabalhar com a outra." | Creme | Decorativa |
| 5 | **O que eu faço** (`#o-que-eu-faco`) | Texto e foto `codigo`, depois três cartões-joia com fio dourado | Cartões rubi (Social Media), esmeralda (Sites e Sistemas) e ametista (UGC Creator) | **Três joias:** coletar a joia de cada cartão |
| 6 | **Como penso e trabalho** (`#como-trabalho`) | Texto à esquerda e seis habilidades à direita, fechadas, cada uma com ícone dourado | Ametista | **Habilidades reveladas:** abrir as seis |
| 7 | **A mulher por trás dos projetos** (`#alem-das-telas`) | Texto e foto `oculos`, depois seis cartas de dois lados | Creme / café | **Por inteiro:** virar todas as cartas |
| 8 | **Meus gatos** (`#meus-gatos`) | Foto animada dos gatos (Oruin sozinho, depois os três chegam), texto e um botão de carinho por gato | Café | **Aprovação felina:** carinho nos três |
| 9 | **Meu Universo** (`#meu-universo`) | Texto centralizado e link "Voltar à praça e explorar o Universo" | Escuro | — |
| 10 | **Contato** (`#contato`) | Texto, recompensa final e três canais: WhatsApp (principal), Instagram, e-mail | Escuro | **Página zerada** aparece com as 6 conquistas |

### Ficha da jogadora (HUD) e inventário

- **Ficha:** nome "Paloma" em itálico e vida com 5 corações. A energia é uma barra de 10 gomos que começa em 7, com a nota "Recarrega com mocha com chantilly.". Também mostra o modo ("Criativa e analítica") e as conquistas (6 losangos que acendem).
- **Inventário**, junto à perna direita da foto: café (clicável), três gatos, notebook, papelaria e tintas, óculos escuros.
- **Café:** cada toque sobe um gomo de energia. Cheia, mostra "Energia cheia" e desbloqueia **Cafeína em dia**.
- A expressão "Jogadora 1" foi retirada a pedido da Paloma.

### O jogo das conquistas

| Conquista | Missão | Dica no placar |
| --- | --- | --- |
| Cafeína em dia | Encher a energia | "Encha a energia com o café do inventário." |
| Fora do roteiro | Ler a trajetória até o fim | "Leia a minha trajetória até o fim." |
| Três joias | Coletar rubi, esmeralda e ametista | "Colete as joias das três frentes em O que eu faço." |
| Habilidades reveladas | Abrir as seis habilidades | "Abra as seis formas como eu trabalho." |
| Por inteiro | Virar as seis cartas | "Vire todas as cartas de contrastes." |
| Aprovação felina | Carinho nos três gatos (o Oruin precisa de três) | "Faça carinho nos três gatos." |

**Peças do jogo:**
- **Aviso de conquista:** desliza por baixo com troféu, nome da conquista e contador x/6, e some em 4,8 s. No celular sobe para não cobrir o placar.
- **Placar flutuante:** troféu no canto inferior esquerdo, que aparece só depois da abertura (lá a ficha já mostra as conquistas) e some quando a página sai da tela. Ele abre a lista com dicas.
- **Página zerada:** com as 6 conquistas, aparece no contato: "Agora a próxima fase começa com você. Me conta a sua história."
- **Reações dos gatos:**
  - Kukki: "Kukki ronronou alto."
  - Maron: "Maron ronronou baixinho e voltou a cochilar."
  - Oruin, em três etapas: "Oruin te observou de longe." → "Oruin está pensando no assunto." → "Oruin aceitou o carinho. Você subiu algumas posições na lista de espera."

### As cartas de dois lados

Seis cartas: Força/Delicadeza, Rua/Casa, Estrada/Descanso, Papel/Tinta, Doce/Salgado, Barulho/Silêncio. Cada lado tem ícone, uma palavra e uma frase curta. Um toque vira a carta em 3D. O progresso aparece em "Lados descobertos" e, completo, mostra "Agora você me conhece por inteiro.". Virar de volta não apaga o que já foi descoberto.

### Efeitos da página

| Efeito | Detalhe |
| --- | --- |
| Título palavra a palavra | Cada palavra sobe de dentro da sua caixinha, escalonada |
| Aparecer ao rolar | Blocos entram uma vez (subir, deslizar da esquerda, girar, aproximar), escalonados entre vizinhos |
| Linha do tempo | A linha dourada se desenha conforme a leitura avança |
| Faixa de palavras | Desliza em sentidos opostos com a rolagem |
| Profundidade 3D | Retrato, foto emoldurada, cartões-joia e foto dos gatos inclinam na direção do mouse, com reflexo dourado que segue o cursor. Só em computador com mouse |
| Joias | Pulsam 4 vezes para chamar atenção; ao clicar viram ouro com estouro de brilho |
| Ficha | Entra deslizando; corações aparecem um a um; o gomo novo cresce; o café dá um "gole" |
| Carinho | Coração sobe do botão |
| Granulado | Textura de papel em toda a página |

**Acessibilidade:**
- Sem JavaScript ou com movimento reduzido, nada fica escondido: a página aparece pronta e sem animação.
- Os textos das habilidades e das cartas estão no código da página, então são lidos por leitores de tela e pelo Google.
- Botões têm estado (aria-pressed, aria-expanded), e os avisos são anunciados (aria-live).

### Para onde leva cada link da página

| Link | Destino |
| --- | --- |
| Conheça minha história | `#minha-historia` |
| Conheça o que eu faço | `#o-que-eu-faco` |
| Voltar ao mapa | `/pt/universo` |
| Conheça Social Media | `/pt/universo/social-media` |
| Conheça Sites e Sistemas | `/pt/universo/sites-e-sistemas` |
| Conheça UGC Creator | `/pt/universo/ugc-creator` |
| Voltar à praça e explorar o Universo | `/pt/universo` |
| Conversar pelo WhatsApp | wa.me (nova aba) |
| Conversar pelo Instagram | instagram.com/paloma.albieri (nova aba) |
| Enviar um e-mail | mailto do e-mail de contato |

### Fotos usadas (todas enviadas pela Paloma, só recorte e redução)

`retrato-principal` (abertura), `sobre-mim` (trajetória e retrato da casa), `codigo` (O que eu faço), `oculos` (contrastes), `gatos-inicio`/`gatos-entrada`/`gatos` (foto animada), `quadro-gatos`, `kukki-maron`, `oruin`, `natal` (Maron), `cafe`, quatro quadros da parede. Ficam guardados sem uso: `retrato`, `retrato-sem-moeda` e `moeda-caindo`.

---

## 5. Decisões tomadas (linha do tempo)

| Quando | Decisão | Motivo |
| --- | --- | --- |
| dez/2026 | Casa com objetos que contam a Paloma, textos revisados no `TEXTOS-CASA.md` | Apresentar a pessoa explorando, não lendo um currículo |
| dez/2026 | Gatos reais, com fotos e apelidos de "departamentos" | Humor e verdade; são parte da rotina de trabalho |
| dez/2026 | Vitrola com faixas originais em Web Audio | Clima de gêneros sem copiar nenhuma música existente |
| dez/2026 | Espelho com 7 fases reais do cabelo | Brincar com as "muitas versões" sem editar o rosto da Paloma |
| 21/12/2026 | Página escrita segue o `GUIA-QUEM-E-A-PALOMA.md`; copy da casa fica separada | Dois públicos: quem explora e quem quer ler |
| 23/12/2026 | Ametista, violeta e rubi liberados neste endereço; visual de revista de moda | Pedido da Paloma: "algo mais fashion" |
| 23/12/2026 | Nova foto principal recortada | Pedido da Paloma |
| 23/12/2026 | Moeda 3D trocada por ficha de jogadora | Conversar com o Universo 3D sem perder o lado fashion |
| 23/12/2026 | Sem "Jogadora 1"; inventário junto à perna; café recarrega energia | Ajustes pedidos pela Paloma |
| 23/12/2026 | "A mulher por trás dos projetos" vira cartas de dois lados | "Nem tudo precisa ser escrito": mais visual, mais jogo |
| 23/12/2026 | Conquistas em toda a página | Mesma ideia de jogo do começo ao fim |
| 23/12/2026 | Balões e pop-ups da casa com cara de jogo | Unificar a linguagem da casa com a da página |
| 23/12/2026 | Fala final do Oruin: "subiu algumas posições na lista de espera" | Não contradizer "Você ainda está na lista de espera" |
| 23/12/2026 | Balão primeiro, pop-up no "Saiba mais" | O clique fica mais leve; o contexto vem só se a pessoa quiser |
| 23/12/2026 | História sem objeto na casa; TikTok e LinkedIn ganham endereço | Decisão e dados da Paloma |
| 23/12/2026 | Pela lista "O que tem aqui", pop-up direto | A cena 3D fica fora da árvore de acessibilidade; o teclado precisa de um caminho completo |

---

## 6. Arquivos

| Arquivo | Papel |
| --- | --- |
| `lib/universe/content.json` → `pages.quem` | Textos da casa |
| `lib/universe/homeCopy.ts` | Textos da interface da casa (dica, interruptores, diretoria, "Descobertas na casa") |
| `lib/universe/objects.ts` → `quemObjects` | Os 29 objetos: posição, dica, fala, pop-up, destino |
| `lib/universe/homeZones.ts` | Cômodos e enquadramentos de câmera |
| `lib/universe/hair.ts` | Fases do cabelo |
| `lib/universe/quemEditorial.ts` | Textos da página escrita e do jogo |
| `lib/universe/photos.ts` | Fotos e textos alternativos |
| `components/universe/rooms/QuemRoom.tsx`, `quemProps.tsx`, `homeLife.tsx` | Sala 3D, objetos vivos, noite, música, gatos |
| `components/universe/ui/HomeControls.tsx`, `homeMusic.ts` | Interruptores, cômodos e faixas |
| `components/universe/interactions/InteractiveObject.tsx` | Etiqueta, balão letra a letra, "Saiba mais" |
| `components/universe/ui/Dialogs.tsx` | Pop-ups, moldura de jogo, placar de descobertas |
| `components/universe/state/store.ts` | Estado: balão, pop-up, descobertas, casa |
| `components/universe/ui/Quem*.tsx`, `quem.module.css` | Página escrita, efeitos, ficha, cartas, jogo |
| `tests/universe/flows.spec.ts` | Testes de ponta a ponta (casa e página) |

---

## 7. Testes automáticos que cobrem este endereço

- **Entrar pela cidade:** mexer nos objetos e ouvir as falas (geladeira, cafeteira, Paloma, pole, Kukki); estante pelo "Saiba mais".
- **Casa, parte 1:** gatos, mala, pole, quadro dos gatos com foto, retrato com link para a trajetória, duas falas da vitrola, espelho que muda o cabelo.
- **Casa, parte 2:** cômodos, interruptores (noite e música), gatos que correm ao chamado.
- **Casa, parte 3:** qualidades em objetos.
  - O clique mostra o balão sem abrir o pop-up.
  - O pop-up tem moldura de jogo e a barra conta 5 descobertas.
  - Celulares das redes: Instagram, TikTok e LinkedIn, cada um com o seu link.
- **Página:** o café sobe a energia; as cartas viram e liberam a conquista; as seis conquistas zeram a página; com movimento reduzido aparecem só as fotos.
- **Bateria completa:** 46 testes passando em 23/12/2026, além de lint, tipos, build e teste de copy.

---

## 8. Auditoria: o que está bom, o que falta, o que observar

### Pronto e conferido

- Fluxos principais testados na prévia online: entrada, balões, "Saiba mais", pop-ups, cômodos, interruptores, jogo completo da página (6/6 no computador e no celular).
- Sem rolagem lateral em 375, 1024 e 1440 px.
- Movimento reduzido e navegação por teclado têm caminho completo.
- Fatos iguais nas duas camadas (seção 9).

### Pendências (antes de considerar o endereço finalizado)

O brief diz: "Não considere o projeto finalizado enquanto os assets forem provisórios ou os fluxos principais ainda não tiverem sido testados."

1. **Assets provisórios:** a casa inteira ainda é blockout, incluindo a Paloma chibi e os gatos. Falta produzir os GLB (veja `ASSETS.md`) e ligar as animações de personagem.
2. **Versão em japonês:** não existe; `/jp` redireciona. É preciso traduzir as duas copys (casa e página) e o jogo.
3. **Zoom de 200%:** ainda não testado.
4. **Leitor de tela real** (NVDA/VoiceOver): os atributos estão certos, mas não houve um teste com o leitor de verdade.

### Textos da casa que não aparecem em lugar nenhum

O `content.json` tem estas seções de `pages.quem` que **nenhum objeto da casa usa** e que a página escrita não mostra, porque ela tem copy própria:

- **"Minha história"** (Muitos endereços, um coração; Antes dos códigos, os holofotes; Entre pessoas e códigos; O Japão mudou o roteiro; No fim, tudo fez sentido).
- **"Meu universo profissional"** (descrição dos seis endereços; o mural usa outros textos).
- **A chamada final** da casa ("Já exploramos o meu universo. Vamos construir o seu?").

A trajetória aparece só na versão da página escrita, e a casa só leva até ela pelo link do retrato. **Decidido pela Paloma (23/12/2026):** a casa não precisa de um objeto para a história. Ela fica na página escrita, e o retrato leva até lá. As seções continuam guardadas no `content.json`, sem uso.

### Diferenças pequenas entre casa e página (decisão da Paloma)

- "Clareza antes de qualquer coisa" (casa) e "Clareza antes de qualquer decisão." (página).
- Ordem dos contatos: Instagram primeiro na casa, WhatsApp primeiro na página.

### Pontos de atenção

- **Palavras da lista proibida do site oficial:** a página usa "facilitar" e "propósito"; a casa usa "propósito" e "paixão". O Universo tem tom afetivo próprio e está fora desse teste (veja "Diferenças de tom" no `DIVERGENCIAS.md`), mas vale confirmar se estas ficam.
- **Quadros da parede** (O Diabo Veste Prada, Naruto, BTS, Jack Sparrow): imagens de terceiros, mantidas por decisão da Paloma. Se o site virar vitrine comercial forte, reavaliar o uso.
- **Fotos guardadas sem uso** (`retrato`, `retrato-sem-moeda`, `moeda-caindo`): podem ser apagadas para aliviar o deploy, se a Paloma não quiser voltar a elas.
- **"Saiba mais"** só existe para mouse e toque, de propósito. Quem usa teclado vai pela lista "O que tem aqui".

---

## 9. Alinhamento entre casa e página (conferido em 23/12/2026)

| Tema | Casa | Página | Situação |
| --- | --- | --- | --- |
| Cidade do coração | Piracicaba | Piracicaba | Igual |
| Teatro | "aos 14 ou 15 anos" | "na adolescência" | Compatível |
| Estudos | Marketing; Eng. da Computação trancada | Igual | Igual |
| Japão | "chão de fábrica" → desenvolvedora de sistemas | "linha de produção" → desenvolvedora de sistemas | Compatível |
| Gatos | Kukki (RP), Oruin (segurança, All-in), Maron (diplomata) | Igual | Igual |
| Oruin | "Você ainda está na lista de espera." / "Sua solicitação de carinho está em análise." | Mesma frase; no jogo, "subiu algumas posições na lista de espera" | Alinhado |
| Dois lados | 6 temas | 6 cartas, mesmos temas | Igual |
| Café | Mocha com chantilly | Mocha com chantilly | Igual |
| Frases-chave | "Estratégia na cabeça, mão na execução" · "Autenticidade não é enfeite. É estratégia." · "As ideias não precisam de passaporte." | Mesmas | Igual |
| Empreendimentos | INZAGGI, Kukki Paper, PokerCat pelo nome | "meus próprios empreendimentos" | Compatível |

---

## 10. Receita para o próximo estabelecimento

O que funcionou aqui e pode ser repetido:

1. **Texto antes do 3D:** juntar a copy oficial num `.md` revisado pela Paloma (como o `TEXTOS-CASA.md` e o `GUIA`), separando o que é casa do que é página.
2. **Um objeto, uma ideia:** cada objeto da sala responde a uma pergunta ou mostra um traço. Dica curta no hover, fala no clique, contexto no "Saiba mais".
3. **Cor do endereço:** um acento principal da paleta oficial. Exceções só com decisão registrada no `DIVERGENCIAS.md`.
4. **Linguagem de jogo:** reaproveitar a moldura de jogo dos balões e pop-ups (hoje ligada à cena `quem`) com a cor do endereço, a barra de descobertas e, na página escrita, missões com conquistas.
5. **Movimento com propósito:** um momento de entrada (móveis pousando), reações ao clique e efeitos que respondem à pessoa. Sempre com movimento reduzido e sem esconder conteúdo.
6. **Caminho acessível:** lista "O que tem aqui", pop-ups nativos que prendem o foco e textos reais na página.
7. **Testes:** um teste de ponta a ponta por fluxo principal, mais a conferência online da prévia depois de cada publicação.
8. **Conferência de alinhamento:** ao fim, comparar casa e página e registrar como na seção 9.
