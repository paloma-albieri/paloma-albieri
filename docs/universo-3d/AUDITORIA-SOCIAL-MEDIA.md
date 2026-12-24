# Social Media: registro completo e auditoria

Estado em 24/12/2026, branch `universo-3d`, prévia `deploy-preview-4`. Reúne o que foi decidido e construído no endereço "Social Media": o estúdio em 3D e a página escrita abaixo dele. Segue o modelo do `AUDITORIA-QUEM-E-A-PALOMA.md`.

Endereço: `/pt/universo/social-media`. A versão em japonês ainda não existe: `/jp/...` redireciona para a home japonesa.

---

## 1. O conceito

**Ideia central:** publicar é apenas uma parte do trabalho. O endereço não ensina a postar nem mostra uma galeria de posts. Ele fala com quem pode contratar e mostra como a Paloma pensa.

| Camada | O que é | Tom | Fonte do texto |
| --- | --- | --- | --- |
| **Estúdio 3D** (topo) | Cada objeto responde a uma dúvida de quem quer contratar | Leve, com humor | `socialRoom`, em `lib/universe/socialCopy.ts` |
| **Página escrita** (abaixo) | Do problema ao convite, passando pelo método e pelos serviços | Direto, em primeira pessoa e no feminino | `socialPage`, no mesmo arquivo |

O texto oficial das duas camadas é o `TEXTOS-SOCIAL-MEDIA.md`. Um teste confere se cada linha dele está no site.

**Caminho da visitante:** reconhece o problema (bússola) → entende o método (90 dias) → escolhe o apoio (três serviços) → conversa (agenda, mensagem ou formulário).

---

## 2. Identidade visual

O acento do endereço é o **rubi**, com dourado. A base editorial (Cormorant Garamond nos títulos, Inter no texto, granulado leve) é a mesma de "Quem é a Paloma".

| Cor | Hex | Uso |
| --- | --- | --- |
| Rubi | `#5b0618` | Abertura, bússola, respostas, cartão da Gestão, balões |
| Rubi profundo | `#37060e` | Degradês, aro da bússola |
| Rubi claro | `#f0dee2` | Fundo dos 90 dias, cartão da Assessoria |
| Dourado | `#b49a5f` | Fios, agulha, botões principais |
| Creme | `#f5efe6` | Fundo da página e do formulário |
| Tinta | `#14100e` | Texto e fundo do convite final |

O jogo (avisos, placar, moldura dos pop-ups) é o mesmo da casa, trocando ametista por rubi. O tom de cada sala fica em `universe.module.css`, no atributo `data-tone`.

**Letras pequenas (14 px), a pedido da Paloma:** a nota "Não prometo vendas..." e o bloco "Bom saber".

---

## 3. O estúdio em 3D

- **Dica no topo:** "Cada objeto responde a uma dúvida de quem quer contratar."
- **Regra do clique:** o clique mostra o balão; "Saiba mais" abre o pop-up. A lista "O que tem aqui", usada pelo teclado, abre o pop-up direto.
- **Placar:** "Descobertas no estúdio", de 1 a 11, dentro dos pop-ups.
- Uma personagem da equipe anda pela sala. Ela é cenário e não recebe clique.

### Mapa de cliques: os 11 objetos

| Objeto | Balão | "Saiba mais" |
| --- | --- | --- |
| Cesto de posts | Aqui descansam os posts feitos só para não deixar o perfil parado. | Publicar é apenas uma parte do trabalho |
| Bússola | Sem destino, qualquer post parece um bom caminho. | O que precisa mudar no seu negócio? |
| Espelho do perfil | O seu perfil diz o que você faz ou só mostra que você existe? | O que as pessoas entendem quando veem o seu perfil? |
| Calendário | Tem dia de postar, dia de analisar e dia de descansar. | O que postar, e quando? |
| Claquete | Luz, câmera... e um roteiro, por favor. | Como transformar isso em conteúdo? |
| Painel de resultados | Curtida é gostosa. Só não paga boleto. | Está funcionando? |
| Mesa de conversa | Senta aqui. O café já está na mesa. | Os três serviços |
| Ring light | Luz, câmera, estratégia! | Só balão |
| Caixa de som | Três falas, cada uma com a sua música | Só balão |
| Paloma | Boas-vindas; no segundo clique, "Nem todo negócio precisa postar todos os dias." | Só balão |
| Maron, diretor de conteúdo | Prrrr... pauta aprovada. Agora, soneca. | Só balão |

Todo pop-up termina em **"Pedir orçamento"**, que abre as opções de contato da seção 5.

### Efeitos vivos do estúdio

Os mesmos da casa da Paloma, com o assunto do estúdio.

| Efeito | Gatilho | O que acontece |
| --- | --- | --- |
| Entrada | Ao abrir | Os objetos pousam um a um e a câmera desce girando |
| Cantos do estúdio | Botões embaixo | A câmera vai a Objetivo, Planejamento, Resultados, Gravação ou Conversa e mostra uma frase |
| Modo noturno | Interruptor | Escurece, a janela mostra lua e estrelas, surgem pontos de luz e as luminárias acendem |
| Acender as luzes | Interruptor | Diminui tudo que brilha |
| Trilha sonora | Interruptor ou caixa de som | Toca uma faixa original curta, a caixa pulsa, notas sobem e a Paloma balança |
| Convocar o diretor | Botão | A Paloma chama e o Maron corre até ela |
| Bússola | Clique | A agulha dá voltas e para em outra direção |
| Claquete | Clique | A régua sobe e bate |
| Ring light | Clique | A luz fica forte |

**Frase na parede:** "Postar e sair correndo não é estratégia. É cardio."

---

## 4. A página escrita

| Ordem | Seção | O que acontece |
| --- | --- | --- |
| 1 | **Abertura** | Quadro com nove partes do trabalho. "Publicar" é só uma, em dourado, e se levanta ao entrar |
| 2 | **O que precisa mudar no seu negócio?** | A agulha da bússola gira até a frase escolhida e abre a resposta, com o link "Quero resolver isso" |
| 3 | **Primeiro eu entendo. Depois a gente publica.** | Régua de 90 dias que se preenche com a rolagem. No computador, cada etapa ocupa o espaço da sua duração |
| 4 | **Escolha o apoio que faz sentido para a sua equipe.** | Três cartões que abrem: Consultoria (pontual), Assessoria (mensal) e Gestão (mensal). "Bom saber" abaixo |
| 5 | **Tem gente no seu perfil decidindo se te chama.** | Agenda, canais e mini formulário |

### O jogo das conquistas

| Conquista | Como desbloqueia |
| --- | --- |
| Primeira pergunta | Chegar à bússola |
| Bússola na mão | Escolher uma frase |
| 90 dias no mapa | Passar pelas quatro etapas |
| Apoio encontrado | Abrir os três serviços |

Com as quatro, o convite final mostra **"Estratégia completa. Agora só falta o seu negócio."** O placar flutuante some no convite final para não cobrir o formulário. O progresso recomeça ao recarregar a página, porque nada fica gravado.

### Efeitos

- O título da abertura sobe palavra a palavra, e as nove partes do trabalho chegam uma a uma.
- Faixa de palavras em duas linhas, que deslizam em sentidos opostos com a rolagem.
- Quadro, bússola e cartões de serviço inclinam na direção do mouse, com reflexo dourado (só no computador).
- Títulos e cartões surgem uma vez ao entrar na tela. Um traço se desenha sob o título dos serviços.
- Os marcadores dos 90 dias acendem em dourado.
- A agulha gira sempre pelo caminho mais curto.
- Botões dourados têm brilho no hover.
- Com "reduzir movimento" ligado, nada anima e todo o conteúdo aparece.

---

## 5. O contato e o que é automático

| Caminho | Para onde leva |
| --- | --- |
| **Escolher um horário** | Agenda do Google da Paloma |
| **WhatsApp** | Conversa com a mensagem já escrita |
| **E-mail** | Mensagem com assunto e texto prontos |
| **Instagram** | Perfil @paloma.albieri |
| **"Quer que eu te chame?"** | Mini formulário: momento do negócio, nome e canal de resposta |

**Automático**
- A frase escolhida na bússola entra marcada no formulário e na mensagem do WhatsApp e do e-mail.
- O texto do botão acompanha o canal: "Me chama no WhatsApp" ou "Me responde por e-mail".
- Depois do envio, a página oferece a agenda. Se o envio falhar, oferece o WhatsApp com a mensagem pronta.

**Recebimento:** usa o mesmo formulário da triagem oficial (`contact`, na Netlify), identificado por `track = social`. O prazo informado é o do site: até 2 dias úteis. A página de privacidade já descreve este pedido.

O mesmo bloco aparece no pop-up "Pedir orçamento" quando o assunto é Social Media. Os outros assuntos continuam com a mensagem para copiar e enviar no Instagram.

---

## 6. Decisões tomadas

1. **Oferta:** três serviços do catálogo oficial, sem preços no site até serem validados. Substitui a decisão antiga de tratar o prédio só como direção de conteúdo (`DIVERGENCIAS.md`, linha 1).
2. **Texto antes do 3D:** arquivo de textos aprovado antes de mexer no estúdio.
3. **Estudos de caso só com resultado.** Por enquanto, a página mostra como o trabalho é pensado e estruturado.
4. **Seção "Eu sou a minha maior prova viva" retirada** por soar clichê. A quinta conquista saiu junto.
5. **Notas em letras pequenas:** "Não prometo vendas..." e "Bom saber".
6. **Convite refeito:** saiu "me chama no Instagram com a palavra AGENDA"; entraram agenda, WhatsApp, e-mail e mini formulário. O LINE saiu por enquanto, a pedido da Paloma.
7. **O site oficial não é referência para esta página** (Paloma, 24/12/2026). A oferta que vale é a descrita aqui.
8. **Sem promessas:** nada de resultado garantido, vaga limitada ou urgência inventada.

---

## 7. Arquivos

| Arquivo | Papel |
| --- | --- |
| `docs/universo-3d/TEXTOS-SOCIAL-MEDIA.md` | Texto oficial, para a Paloma editar |
| `lib/universe/socialCopy.ts` | Os textos no código |
| `lib/universe/objects.ts` | Os 11 objetos e suas ações |
| `lib/universe/gameScenes.ts` | Salas com linguagem de jogo |
| `components/universe/rooms/SocialRoom.tsx`, `socialModels.ts`, `socialProps.tsx` | O estúdio e os modelos provisórios |
| `components/universe/ui/SocialPage.tsx` | A página |
| `components/universe/ui/SocialPlay.tsx` | Bússola e cartões |
| `components/universe/ui/SocialContact.tsx` | Convite, canais e formulário |
| `components/universe/ui/social.module.css`, `socialContact.module.css` | Estilos |
| `components/universe/rooms/homeLife.tsx`, `ui/HomeControls.tsx` | Efeitos vivos e interruptores, divididos com a casa |
| `components/universe/ui/QuemGame.tsx`, `QuemEffects.tsx`, `Editorial.tsx` | Jogo e efeitos, divididos com "Quem é a Paloma" |

---

## 8. Testes automáticos

- **Estúdio:** entrar pela praça, balão antes do pop-up nos seis temas, mesa com os três serviços, placar e pedido de orçamento.
- **Efeitos:** cantos, noite, música e a corrida do Maron.
- **Recepção:** Social Media aparece entre os endereços.
- **Página:** bússola, serviços, quatro conquistas, sem preços e link da agenda.
- **Contato:** a bússola preenche o pedido; falha no envio leva ao WhatsApp; o envio usa só campos registrados. O teste simula o servidor e não envia nada.
- **Contato sem JavaScript:** os canais funcionam e nenhum dado vai para o endereço da página.
- **Textos:** cada linha do arquivo oficial existe no site.

Última rodada: 52 testes de navegador e lógica, 29 de textos e 5 de medição, todos aprovados.

---

## 9. Auditoria

### Conferido em 24/12/2026

| Item | Resultado |
| --- | --- |
| Acessibilidade automática (axe, WCAG 2.1 AA) | Nenhuma falha na página e no pop-up |
| Contraste | 117 textos medidos; o menor tem 6,96:1 (mínimo exigido: 4,5:1) |
| Larguras de 320 a 1920 px | Sem rolagem lateral e sem texto cortado |
| Teclado | Ordem lógica, foco visível, bússola abre com Enter |
| Reduzir movimento | Nada anima e nada fica escondido |
| Sem JavaScript | Textos, respostas e canais disponíveis; o formulário fica desativado |
| Títulos | Um H1, sem níveis pulados nem ids repetidos |
| Erros na página | Nenhum |
| Peso com o estúdio | Cerca de 625 KB no carregamento |
| Abertura do estúdio | 1 a 2 s no computador de teste, com servidor local. Falta medir em celular real |

### Corrigido durante a auditoria

- **Privacidade do formulário:** um envio antes de a página carregar colocaria nome e contato no endereço. Agora o botão só libera depois do carregamento, e o envio nunca usa o endereço.
- **Placar do jogo:** em rolagem rápida, podia ficar escondido por engano. Valia também para "Quem é a Paloma".
- **Dicas do TikTok e do LinkedIn** no `TEXTOS-CASA.md`, que ainda diziam "Em breve".

### Resolvido depois da auditoria (24/12/2026)

- **Recepção:** Social Media entrou na lista de endereços.
- **Etapas:** a segunda passou a ser "Dias 16 a 30".
- **Parede do estúdio:** frase nova, bem-humorada.
- **LINE:** retirado do convite e do formulário.
- **Site oficial:** a Paloma decidiu não levá-lo em consideração.

### Pendências técnicas

1. **Envio real do formulário:** falta um teste na prévia, confirmando que o pedido chega e que a Paloma recebe o aviso.
2. **Modelos provisórios:** todo o estúdio ainda é blockout (`ASSETS.md`).
3. **Versão em japonês.**
4. **Leitor de tela real** (NVDA ou VoiceOver).
5. **Imagem de compartilhamento:** o link enviado em conversas aparece sem imagem.
6. **Buscadores:** o Universo inteiro segue fora do Google até o lançamento, de propósito.
7. **Estudos de caso:** entram quando houver resultados reais e autorização.

### Pontos de atenção

- O texto antigo do protótipo continua em `content.json` (`pages.social`), sem uso na tela.
- "Eu sou a minha maior prova viva" ainda aparece em Sites e Sistemas e, em outra versão, na INZAGGI.
- O código do jogo mantém o nome "Quem" nos arquivos, embora sirva aos dois endereços.

---

## 10. Alinhamento entre estúdio e página

| Tema | Estúdio | Página | Situação |
| --- | --- | --- | --- |
| Ideia central | Publicar é apenas uma parte do trabalho. | Mesma frase | Igual |
| Primeira pergunta | O que precisa mudar no seu negócio? | Mesma frase | Igual |
| Serviços | Consultoria, Assessoria e Gestão | Os três, com detalhes | Alinhado |
| Produção | "eu também crio, edito e publico o que você aprovar" | Gestão: textos, design, edição e publicação, com aprovação | Alinhado |
| Frequência | Depende da estratégia e da rotina | Quantidade combinada na proposta | Compatível |
| Resultados | Dados definem o que testar | Sem promessa de vendas ou prazo | Compatível |
| Contato | Pop-up com as mesmas opções | Mesmo bloco | Igual |

---

## 11. O que levar para o próximo endereço

1. **Começar pela dor de quem contrata**, não pela lista de serviços.
2. **Uma interação que ajude a vender.** A escolha na bússola segue até o contato, sem a pessoa repetir nada.
3. **Contato sem obstáculo:** agenda, mensagem pronta e formulário curto. O bloco `SocialContact` pode ser adaptado.
4. **Evitar frases de efeito gastas** e provas sem resultado.
5. **Letras pequenas para condições,** grandes para o que decide a compra.
6. **Reaproveitar os efeitos.** Cantos, interruptores e chamado dos gatos agora são configurados por sala, em `gameScenes.ts`.
