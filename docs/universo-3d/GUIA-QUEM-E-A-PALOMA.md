# Quem é a Paloma? — Guia oficial de copy, layout e implementação

**Projeto:** Universo Paloma Albieri  
**Rota:** `/pt/universo/quem-e-a-paloma`  
**Referência atual:** `https://deploy-preview-4--paloma-albieri.netlify.app/pt/universo/quem-e-a-paloma`  
**Idioma:** português do Brasil  
**Versão:** 1.0 — 22/12/2026

Este documento orienta a evolução da página editorial “Quem é a Paloma?”. É a referência para as decisões de texto, hierarquia, direção visual, imagens, interações e implementação. Seu conceito é conhecer a pessoa por trás do Universo: sua trajetória, seus interesses, seus valores, sua maneira de pensar e os benefícios de trabalhar com ela.

## 1. Decisões de escopo — ler antes de implementar

- **Esta página é uma apresentação pessoal, não um portfólio de cases nem uma landing page de todos os serviços.** A finalidade é construir identificação, confiança e interesse em conhecer o trabalho da Paloma.
- Cada estabelecimento tem autonomia para apresentar seus serviços, produtos, cases, evidências, funcionalidades e demonstrações. **Não duplicar esses conteúdos aqui.** A página sobre a Paloma oferece apenas uma visão geral das suas áreas de atuação e caminhos para explorá-las.
- O próprio Universo pode aparecer como expressão da sua identidade e do seu modo de pensar. Não transformar essa seção em ficha técnica ou case de desenvolvimento.
- **Confidencialidade:** não divulgar o projeto interno realizado para um antigo empregador, quantidade de setores, métricas, nome da empresa, screenshots, código, dados, documentos ou outros detalhes sem autorização formal. A trajetória profissional pode dizer apenas que Paloma passou da linha de produção para a área de tecnologia e se tornou desenvolvedora de sistemas. Não criar um case desse trabalho em nenhum estabelecimento público.
- Antes de publicar, auditar as referências preexistentes em `lib/i18n/dictionaries/pt.json`, `lib/i18n/dictionaries/jp.json`, `lib/site/tracks.ts` e demais fontes públicas. Remover as menções não autorizadas de todos os idiomas, metadados, cards, versões convencionais e interativas. Se houver uma fonte compartilhada, corrigir nela em vez de apenas ocultar visualmente a informação. Não apagar nem expor o código privado de outros projetos.
- Os sistemas de cardápio e de nails, os projetos de desenvolvimento próprios e outros cases devem ser detalhados em Sites e Sistemas ou no estabelecimento correspondente, depois de validar status, direitos de divulgação e links. Não entram na copy desta página como cases.
- Preservar o conteúdo já aprovado para os objetos e a casa em `TEXTOS-CASA.md`. A versão editorial abaixo da casa tem uma narrativa própria: não sobrescrever a copy usada nos pop-ups ao implementar este guia.
- Não alterar o escopo, as funcionalidades, a navegação, os modelos, as interações da cidade 3D ou a identidade de outros estabelecimentos durante esta implementação. As regras de paleta deste guia servem para o projeto inteiro, mas a alteração visual desta tarefa está delimitada à rota atual e aos componentes que a sustentam.

### A função de cada ambiente

| Ambiente | Papel |
|---|---|
| Praça central | Orientar o visitante entre os estabelecimentos. |
| Quem é a Paloma? | Conhecer a pessoa, suas motivações e sua visão profissional. |
| Sites e Sistemas | Explicar desenvolvimento, sistemas, automação e apresentar cases autorizados. |
| Social Media | Comunicação, posicionamento, conteúdo e provas autorizadas dessa frente. |
| UGC Creator | Identidade criativa, formatos, portfólio de conteúdo e colaboração com marcas. |
| Empreendimentos próprios | Identidade, propósito, produtos ou conteúdo no estabelecimento correspondente. |
| Recepção | Escutar a necessidade, orientar e facilitar o contato. |

## 2. Identidade verbal

**Personalidade:** editorial fashion, confiante, calorosa, curiosa, inteligente, analítica, criativa e naturalmente bem-humorada.

### Regras de escrita

- Falar em primeira pessoa. Vocabulário direto, acessível e brasileiro; usar “você” e “me conta”.
- Demonstrar competência por meio da maneira de pensar, das escolhas profissionais, da clareza e dos benefícios concretos que o cliente poderá encontrar. Não depender de números, superlativos, cases ou credenciais para gerar confiança nesta página.
- Utilizar uma frase bem-humorada ou irônica quando ela surgir naturalmente. Não transformar todos os parágrafos em piadas.
- Falar de tecnologia como instrumento a favor das pessoas. Traduzir conceitos em experiências, decisões e processos compreensíveis.
- Evitar frases genéricas de agência, promessas de resultado garantido, exageros, discursos motivacionais e jargão técnico desnecessário.
- Evitar travessão como pontuação estilística na copy. Usar ponto, vírgula ou quebra de linha.
- Não inventar experiências, formações, certificações, clientes, métricas, depoimentos, disponibilidade, prazos, imagens de trabalho ou resultados.
- O visitante não precisa saber qual serviço contratar antes de iniciar uma conversa. Preservar essa filosofia de atendimento.

### Objetivo emocional e conversão

O visitante termina a leitura entendendo que Paloma é uma profissional multidisciplinar, que combina estratégia e execução sem perder sensibilidade humana. Ele encontra uma porta para investigar o que ela faz ou escolher um canal de contato, sem se sentir pressionado.

## 3. Sistema visual oficial

**Fonte de verdade das cores:** a paleta “Paleta Paloma Albieri” enviada pela Paloma em 22/12/2026, salva no kit de marca do Canva. Esta definição prevalece sobre as cores antigas em documentos de design ou protótipos que ainda utilizem magenta, rosa de choque ou neutros frios.

### Paleta principal — joias

| Família | Principal | Escuro | Claro | Aplicação |
|---|---|---|---|---|
| Esmeralda | `#083B32` | `#172E25` | `#DCE8E2` | Sites e Sistemas |
| Rubi | `#5B0618` | `#37060E` | `#F0DEE2` | Social Media |
| Dourado | `#B49A5F` | `#86602B` | `#EFE3CC` | Quem é a Paloma? e INZAGGI Store |
| Ametista | `#3C2446` | `#260A30` | `#E6DCEC` | UGC Creator |

### Neutros de apoio

| Cor | Hex | Aplicação na página |
|---|---|---|
| Creme editorial | `#F5EFE6` | Fundo principal, texto em superfície escura |
| Areia | `#D8C7B2` | Separadores, superfícies secundárias e molduras discretas |
| Marrom café | `#4A3428` | Texto secundário, fundos escuros quentes |
| Preto editorial | `#14100E` | Títulos, contraste, seção final e texto de CTA dourado |
| Cinza quente | `#8A7F76` | Detalhes visuais, nunca corpo de texto pequeno em fundo creme |

**Regra inegociável: um acento de joia por peça.** Nesta rota, usar o dourado e seus tons oficialmente definidos, com os neutros de apoio. Não colorir uma grade de navegação com todas as joias ao mesmo tempo. Cada destino pode assumir sua própria cor quando for aberto. Não atribuir uma nova cor a um empreendimento sem aprovação.

### Tokens da página

Reaproveitar as variáveis existentes em `components/universe/ui/quem.module.css` e unificar o nome dos tokens com o sistema vigente, se já houver uma fonte compartilhada.

```css
--quem-gold: #B49A5F;
--quem-gold-deep: #86602B;
--quem-gold-light: #EFE3CC;
--quem-cream: #F5EFE6;
--quem-sand: #D8C7B2;
--quem-coffee: #4A3428;
--quem-ink: #14100E;
--quem-muted: #8A7F76;
```

Uso: títulos e corpo em preto sobre creme; marrom sobre creme para texto secundário; dourado escuro em links sobre creme; botões principais com fundo dourado e texto preto; fundo escuro com texto creme. Dourado principal em linhas, detalhes, superfícies e botões, não como texto pequeno sobre creme. O dourado escuro sobre dourado claro fica próximo do limite de contraste para texto normal; nesses casos, preferir preto ou marrom. Manter contraste mínimo de 4,5:1 para texto normal e 3:1 para texto grande e elementos de interface relevantes. Indicadores de foco devem ser contrastantes.

### Tipografia e composição

- **Cormorant Garamond** para títulos/editorial, pesos 600–700. **Inter** para texto, navegação e controles. **JetBrains Mono** apenas para metadados indispensáveis, se fizer sentido. As três fontes estão em `public/fonts/` e já fazem parte do projeto; usar as variáveis de fonte existentes e não baixar novas fontes externas.
- Visual de revista de moda: tipografia expressiva, fotografia pessoal autêntica, espaço negativo, assimetria controlada, fundos creme e café, detalhes dourados. Sofisticação, não excesso de ornamentação.
- Manter a moeda como motivo visual da abertura e como metáfora dos vários lados da mesma pessoa. Não usar moedas aleatórias, contagens, badges decorativos ou efeitos que desviem da história.
- Título principal desktop: `clamp(40px, 5.2vw, 80px)`; mobile: `40–52px` quando houver largura, com redução controlada para telas de 320px. H2: `clamp(34px, 4.2vw, 62px)`. H3: `24–32px`. Corpo: 17–19px desktop, 16–17px mobile, entrelinha 1,5–1,7. Usar caixa natural, não textos longos em letras maiúsculas.
- Container máximo: 1200px; margens laterais mínimas de 24px desktop, 20px tablet e 16px mobile. Em desktop, grid de 12 colunas, gap padrão 24–32px; em tablet, 8 colunas; em mobile, 4. Espaço vertical entre seções: 96–128px desktop e 56–72px mobile. Parágrafos: largura confortável de 55–70 caracteres quando possível.
- Evitar cartões para cada frase. Agrupar assuntos, usar divisores finos, hierarquia tipográfica e painéis apenas onde facilitam a leitura. Não adicionar estética de dashboard, gradientes vibrantes, sombras pesadas, fundos de neon ou enfeites sem significado.

## 4. Layout e copy — sequência definitiva

As instruções de layout são para quem implementa e não devem ser exibidas ao visitante. Os títulos, textos, rótulos e CTAs indicados como **Copy pública** são os textos a implementar. O site deve manter um único H1 e os subtítulos sem numeração decorativa.

### A. Entrada da experiência e hero editorial

**Layout:** preservar a casa interativa, a navegação existente e o controle “Ler em texto”. Na abertura textual, usar uma composição editorial em duas áreas: conteúdo em creme à esquerda (5/12 a 6/12), retrato em fundo marrom café à direita (6/12 a 7/12). O encontro dos dois fundos deve evocar os lados da moeda, sem atravessar ou cortar letras. O título precisa ficar íntegro e legível; não forçar a divisão do H1 em dois spans separados quando a frase não couber. A fotografia é central para a composição, sem sobreposição do texto ao rosto ou à moeda. Na versão mobile, título, retrato e texto fluem em uma coluna, sem altura fixa.

**Imagem existente:** manter `MotionPhoto` com `id="retrato"`, `start="retratoSemMoeda"`, `startOnTop`, `clip="/assets/universo/paloma/moeda-caindo.webp"`, `duration={3160}` e `priority`. A moeda surge atrás da Paloma e a imagem final permanece nítida.

**Copy pública**

Linha acima do título: Prazer, eu sou a Paloma.

**H1: Eu nunca coube em uma única definição.**

Brasileira, vivendo no Japão, com a cabeça sempre em algum projeto.

Sou formada em Marketing, desenvolvedora web e empreendedora. Gosto de compreender pessoas, conectar ideias e construir aquilo que antes só existia na minha imaginação.

Nunca acreditei que precisasse escolher entre ser criativa e analítica, entre estratégia e tecnologia, entre gostar de gente e amar o silêncio.

Sou todas essas coisas. E é justamente dessa mistura que nasce o meu trabalho.

- CTA principal: **Conheça minha história** → `#minha-historia`
- CTA secundário: **Conheça o que eu faço** → `#o-que-eu-faco`
- Manter “Voltar ao mapa” como ação de navegação, não competir com os dois convites.

### B. Minha trajetória — como as versões se encontraram

**ID:** `minha-historia` (já utilizado pelo retrato clicável da casa; não alterar).

**Layout:** fundo creme; título e imagem de apoio numa coluna editorial, linha do tempo na outra. Usar uma linha dourada fina e marcadores discretos, sem numerar acontecimentos nem inventar datas. Usar `Photo id="sobreMim"` como retrato secundário, necessário para identificar quem está contando a história. No mobile, imagem e título antes da lista cronológica. Não fazer de cada episódio um card pesado.

**Copy pública**

Linha acima do título: Minha trajetória

**H2: Nem sempre segui o roteiro. Ainda bem.**

**Minhas raízes têm vários endereços.**  
Morei em diferentes cidades do Brasil, conheci pessoas, lugares e formas distintas de viver. Mas, entre tantos endereços, Piracicaba continua sendo o lugar que carrego no coração.

**Antes de escrever códigos, eu sonhava com os palcos.**  
Desde pequena, me apaixonei por fotografia, maquiagem e produção. Fiz teatro e, na adolescência, queria ser atriz. Ao mesmo tempo, criava grupos, organizava encontros e planejava cada detalhe.

Hoje percebo que já existiam ali duas versões de mim: aquela que criava e aquela que queria entender como organizar a criação. Aparentemente, eu gostava dos bastidores tanto quanto do palco.

**Aprendi a entender pessoas. Depois, me aproximei das máquinas.**  
Me formei em Marketing e comecei Engenharia da Computação, curso que tranquei quando vim para o Japão. A formação em Marketing me ensinou a compreender pessoas, e o estudo da tecnologia abriu outras possibilidades para colocar minhas ideias em prática.

Nunca achei que precisaria abandonar uma área para trabalhar com a outra.

**O Japão mudou o roteiro.**  
Vim em busca de uma vida melhor. Comecei na linha de produção e, com o tempo, passei para a área de tecnologia e me tornei desenvolvedora de sistemas.

Recomeçar em outro país me ensinou a observar, adaptar e aprender. Nem tudo seguiu o plano, mas muita coisa que aprendi no caminho faz parte da profissional que sou hoje.

**No fim, tudo fez sentido.**  
Social media, edição de vídeo, identidade visual, desenvolvimento web, empreendedorismo e inteligência artificial foram encontrando espaço na minha vida.

O que antes parecia uma coleção de interesses se tornou meu maior diferencial: conseguir conectar áreas que muitas vezes são tratadas de forma isolada.

E pensar que eu poderia ter escolhido só uma.

### C. Minha visão profissional — o que eu faço

**ID:** `o-que-eu-faco`.

**Layout:** uma seção clara com três direções profissionais, não um catálogo de serviços. Usar foto `Photo id="codigo"` ao lado da introdução, caso seja confirmado que a imagem não expõe informações confidenciais. Se não for possível verificar, utilizar o retrato `sobreMim` ou omitir a foto nesta seção. As três direções podem ser uma lista editorial com divisores ou três colunas no desktop, duas no tablet e uma no mobile. Todos os links usam a identidade dourada da página, não três cores concorrentes.

**Copy pública**

Linha acima do título: O que eu faço

**H2: Estratégia na cabeça, mão na execução.**

Gosto de pensar no digital como parte de um negócio, e não como um conjunto de tarefas soltas. Comunicação, identidade, experiência do cliente e tecnologia precisam conversar entre si.

É nesse encontro que eu trabalho. Minha formação me ajuda a enxergar a estratégia; meu lado criativo dá forma às ideias; e a tecnologia me permite construir soluções de verdade.

Também desenvolvo meus próprios empreendimentos. É uma maneira de continuar criando, aprendendo e colocando minhas convicções em prática.

**Estratégia e comunicação**  
Ajudo a organizar o posicionamento e a presença digital de marcas, para que as pessoas entendam melhor o que elas fazem, por que isso importa e como se relacionar com elas.  
Link: **Conheça Social Media** → `/pt/universo/social-media`

**Desenvolvimento e tecnologia**  
Construo sites, sistemas, automações e soluções com inteligência artificial, sempre a partir do problema que precisa ser resolvido.  
Link: **Conheça Sites e Sistemas** → `/pt/universo/sites-e-sistemas`

**Criação de conteúdo para marcas**  
Combino olhar criativo, produção e sensibilidade para desenvolver conteúdos que comuniquem com autenticidade e proximidade.  
Link: **Conheça UGC Creator** → `/pt/universo/ugc-creator`

Não repetir os serviços, produtos ou cases de cada página. Não listar individualmente todos os empreendimentos como se fossem categorias de serviço. Eles já serão apresentados em seus estabelecimentos, acessíveis pelo mapa.

### D. Valores e benefícios — por que trabalhar comigo?

**ID:** `como-trabalho`.

**Layout:** fundo dourado claro, texto preto/marrom e divisores areia. Composição de introdução com 4–5 colunas à esquerda e lista de benefícios com 7–8 à direita. Uma pequena frase nem sempre precisa de ícone. Não criar uma seção de resultados numéricos; apresentar benefícios por meio de títulos claros e textos curtos. Em mobile, uma coluna seguindo a ordem do conteúdo.

**Copy pública**

Linha acima do título: Como penso e trabalho

**H2: Eu não quero apenas entregar um projeto. Quero que ele faça sentido para você.**

Cada negócio tem uma realidade diferente. Antes de escolher ferramentas, definir um serviço ou propor qualquer coisa, gosto de entender quem está do outro lado, quais são os seus objetivos e o que realmente precisa melhorar.

Você não precisa dominar tecnologia ou chegar sabendo exatamente o que contratar. Essa parte nós descobrimos juntos.

**Clareza antes de qualquer decisão.**  
Entender o cenário ajuda a evitar investir tempo e dinheiro no lugar errado. Quero que você compreenda por que estamos construindo algo, e não apenas o que vamos construir.

**Identidade que não se perde no processo.**  
Seu negócio não precisa parecer com todos os outros para parecer profissional. Quero preservar aquilo que torna sua marca reconhecível e comunicar isso de forma clara.

**Uma experiência mais simples para seus clientes.**  
Trabalho para que as pessoas encontrem as informações de que precisam, entendam sua proposta e saibam qual é o próximo passo, seja entrar em contato, marcar um horário ou navegar pelo seu site.

**Tecnologia a favor da sua rotina.**  
Quando o cenário pede, podemos organizar processos, reduzir tarefas repetitivas e pensar em maneiras mais eficientes de trabalhar. A tecnologia deve facilitar a vida, não criar uma lista nova de problemas.

**Estratégia e execução no mesmo caminho.**  
Gosto de conectar planejamento, criação e desenvolvimento. Assim, as decisões de comunicação e as decisões técnicas podem trabalhar juntas, em vez de disputar espaço.

**Uma conversa de verdade.**  
Faço perguntas, escuto opiniões e prefiro explicar o porquê das decisões. Trabalho remotamente, conectando pessoas e negócios de lugares diferentes. O fuso horário a gente combina. As ideias não precisam de passaporte.

Esses são benefícios de uma abordagem de trabalho, não promessas garantidas. Não acrescentar percentuais, prazos fixos, redução de custos ou resultados sem evidência e autorização.

### E. Além da profissional — hobbies, contrastes e vida real

**ID:** `alem-das-telas`.

**Layout:** seção de revista com o conceito dos dois lados da mesma moeda. Usar pares explícitos de temas, não dividir títulos automaticamente por número de palavras nem separar parágrafos no meio. Em desktop, pares em duas colunas, fundo dourado claro/creme à esquerda e café à direita, mantendo contraste; alternar um detalhe fotográfico com o texto onde houver uma imagem autêntica adequada. Em mobile, empilhar cada par, com o segundo lado imediatamente depois do primeiro. O visitante não deve ler duas colunas estreitas em um celular. Usar `Photo id="cafe"` na parte de pequenos prazeres e `Photo id="oculos"` como elemento editorial de transição se fizer sentido. Não inventar fotos de Paloma fazendo pole dance ou viajando; se não houver foto real para um hobby, apresentar somente texto e tipografia.

**Copy pública**

Linha acima do título: A mulher por trás dos projetos

**H2: Sou feita de contrastes, não de contradições.**

Não sou feita apenas de estratégias, códigos, reuniões e projetos. Algumas das coisas que mais gosto de fazer nem sequer envolvem uma tela. E, sinceramente, acho muito mais interessante conhecer pessoas por inteiro.

| Lado A | Lado B |
|---|---|
| **Força.** O pole dance me desafiou a confiar mais em mim mesma, a explorar o movimento e a desenvolver a minha força. | **Delicadeza.** Também é onde minha mente desacelera, encontro a minha feminilidade e vivo o momento. Pelo menos ali, o que gira é meu corpo, não os meus projetos. |
| **Rua.** Adoro sair para comer, conhecer restaurantes e descobrir lugares novos. | **Casa.** Estar em casa com os meus gatos é uma das minhas maneiras favoritas de aproveitar a vida. Sair é bom. Voltar também. |
| **Estrada.** Amo viajar, natureza, paisagens bonitas e dormir ao ar livre. | **Descanso.** Tenho espírito aventureiro, só não tenho necessariamente as pernas de uma aventureira. Se houver uma vista bonita e um lugar confortável, pode contar comigo. |
| **Papel.** Gosto de ler, amo papelaria e atualmente estou na minha fase de desenhos e pinturas. | **Tinta.** Meus hobbies mudam com o humor, com a estação do ano e, aparentemente, com a quantidade de materiais novos que encontro na papelaria. |
| **Doce.** Chocolate, mocha com chantilly, sorvete com M&M's e Nutella estão na minha lista de pequenas felicidades. | **Salgado.** Batatas, em praticamente qualquer formato. Não me peça para escolher. A vida já exige decisões difíceis demais. |
| **Barulho.** Sou de conversa, de criação e de muitas ideias ao mesmo tempo. | **Silêncio.** Também amo dormir, descansar e simplesmente existir. Minha produtividade tem modo avião, e o Maron concorda plenamente. |

### F. Minha pequena diretoria — Kukki, Oruin e Maron

**ID:** `meus-gatos`.

**Layout:** momento afetivo e visualmente marcante, em fundo marrom café com texto creme. Desktop 6/12 fotografia e 6/12 texto. Mobile: fotografia primeiro, lado a lado de forma natural com a seção anterior; depois títulos e textos. Preservar `MotionPhoto` com `id="gatos"`, `start="gatosInicio"`, `clip="/assets/universo/paloma/gatos-entrada.webp"` e `duration={2880}`. A fotografia deve manter todos os gatos visíveis, sem recortar corpos ou rostos. Usar as fotos individuais do acervo apenas como complemento, caso não fique redundante e não prejudique a performance.

**Copy pública**

Linha acima do título: Meus gatos

**H2: Três gatos, três personalidades. Um orçamento comprometido.**

Eles são parte da minha família, da minha rotina e, frequentemente, das minhas reuniões. Cada um tem um pouco da minha personalidade, embora nenhum deles pareça muito interessado nas despesas da casa.

**Kukki, o departamento de relações públicas.**  
Laranja, carinhoso e amigo de praticamente todo mundo. Recebe visitas, distribui carinho e considera qualquer horário um excelente horário para comer. Um sachê na presença dele tem uma expectativa de vida preocupantemente curta.

**Oruin, o departamento de segurança.**  
Seu nome vem de All-in, do poker. A pronúncia japonesa deu origem a Oruin. Reservado, seletivo e muito consciente dos seus limites. Carinho é um privilégio, não um direito. Eu tenho acesso VIP. Você ainda está na lista de espera.

**Maron, o diplomata da família.**  
Calmo, delicado, come devagar e adora dormir grudadinho em mim. É o equilíbrio da casa, pelo menos até o Kukki convencê-lo a participar de alguma bagunça.

Eu, aparentemente, sou responsável pelo financeiro.

### G. Por que construí este Universo?

**ID:** `meu-universo`.

**Layout:** fundo creme, composição autoral de título grande e texto em coluna de leitura. A página já é parte do Universo, portanto evite duplicar o próprio canvas ou carregar uma segunda cena 3D apenas como decoração. Se um print real da praça já existir no projeto e estiver autorizado, ele pode acompanhar a seção; caso contrário, não gerar mockups de uma experiência diferente. A própria fotografia com a moeda, o ambiente existente e a navegação sustentam o conceito. Um CTA permite voltar diretamente à praça central.

**Copy pública**

Linha acima do título: Meu Universo

**H2: Por que criar um site, quando eu poderia criar um mundo?**

Durante muito tempo, tentei encontrar uma forma de apresentar tudo que gosto de fazer sem precisar escolher uma única versão de mim.

Um portfólio convencional mostraria meus projetos. Uma página profissional explicaria meus serviços. Uma rede social revelaria fragmentos da minha rotina. Mas nenhuma dessas coisas, sozinha, parecia contar a história inteira.

Então decidi reuni-las em um lugar que tivesse a minha cara.

Cada estabelecimento deste Universo representa uma parte do que faço, do que acredito ou do que estou construindo. Eles possuem identidades e propósitos diferentes, mas compartilham a mesma origem: a minha curiosidade e a vontade de dar vida às ideias.

Acredito que autenticidade não é enfeite. É estratégia. E não quero que você confie apenas no que digo. Quero que conheça o meu trabalho, no seu próprio ritmo.

CTA: **Voltar à praça e explorar o Universo** → `/pt/universo`

### H. Encerramento e contato

**ID:** `contato`.

**Layout:** fundo preto editorial, título e texto creme; uma introdução curta, sem formulário extra obrigatório. Botão WhatsApp preenchido em dourado com texto preto, Instagram e e-mail em outline contrastante. Em desktop, os três canais podem ficar na mesma linha quando houver largura; em mobile, botões empilhados com área clicável de pelo menos 48px. Ícones discretos da biblioteca que o projeto já utiliza; cada link tem texto explícito, nunca só ícone.

**Copy pública**

Linha acima do título: Agora quero conhecer você

**H2: Você já conhece um pouco da minha história. Quero conhecer a sua.**

Talvez você tenha um negócio, uma ideia que ainda não saiu do papel ou um problema que não sabe exatamente como resolver.

Não precisa ter todas as respostas, nem escolher um serviço antes de falar comigo. Pode me contar o que está acontecendo e o que deseja construir.

Podemos começar com uma boa conversa. Escolha o canal em que se sentir mais à vontade.

| Prioridade | Texto do botão | Destino |
|---|---|---|
| Principal | Conversar pelo WhatsApp | `https://wa.me/817020122563` |
| Secundário | Conversar pelo Instagram | `https://www.instagram.com/paloma.albieri/` |
| Secundário | Enviar um e-mail | `mailto:contato@palomaalbieri.com` |

O Instagram abre o perfil, de onde o visitante pode enviar uma mensagem direta. Não exigir palavra-chave, não simular um envio de mensagem e não acrescentar captura de dados sem necessidade. Manter como alternativa o caminho da Recepção já existente no header e na navegação do Universo.

## 5. Inventário de imagens existentes e uso no layout

Todas as imagens abaixo foram localizadas no projeto `D:\paloma-albieri`, em `public/assets/universo/paloma/`, ou declaradas no registro de fotos `lib/universe/photos.ts`. Os caminhos relativos da tabela consideram a raiz do repositório. Utilizar o componente `Photo` ou `MotionPhoto` existente, com seus IDs e dimensões, ao invés de recriar imagens ou buscar fotografias genéricas. Não substituir a identidade, os traços físicos da Paloma ou a aparência dos seus gatos.

| Uso | ID | Arquivo existente | Direção |
|---|---|---|---|
| Hero | `retrato` | `public/assets/universo/paloma/retrato.webp` | Foto final, Paloma de blazer preto com moeda dourada; preservar enquadramento. |
| Hero, quadro inicial | `retratoSemMoeda` | `public/assets/universo/paloma/retrato-sem-moeda.webp` | Sem moeda, camada inicial. |
| Hero, motion | — | `public/assets/universo/paloma/moeda-caindo.webp` | Animação existente: moeda cai atrás da Paloma; não alterar a composição. |
| Trajetória | `sobreMim` | `public/assets/universo/paloma/sobre-mim.webp` | Retrato alternativo, olhar por cima do ombro, cabelo comprido e argolas. |
| Visão profissional | `codigo` | `public/assets/universo/paloma/codigo.webp` | Paloma com caneca e notebook; somente se a imagem estiver livre de informações privadas. |
| Hobbies | `cafe` | `public/assets/universo/paloma/cafe.webp` | Fotografia do café como detalhe editorial; não representar especificamente um mocha quando a foto mostra outro método. |
| Hobbies | `oculos` | `public/assets/universo/paloma/oculos.webp` | Imagem editorial em preto e branco, como apoio de composição, se ajudar na transição. |
| Gatos | `gatos` | `public/assets/universo/paloma/gatos.webp` | Retrato final dos três gatos; proporção 1:1; preserve a imagem inteira. |
| Gatos, quadro inicial | `gatosInicio` | `public/assets/universo/paloma/gatos-inicio.webp` | Oruin sozinho, quadro inicial. |
| Gatos, motion | — | `public/assets/universo/paloma/gatos-entrada.webp` | Animação de entrada de Kukki e Maron; preservar a sequência já implementada. |
| Gatos, fotos opcionais | `kukkiMaron`, `oruin`, `maron` | `kukki-maron.webp`, `oruin.webp`, `natal.webp` | Usar apenas se houver espaço e necessidade de reforçar a personalidade de cada um. Não duplicar as fotos sem propósito. |
| Quadro familiar opcional | `quadroGatos` | `quadro-gatos.webp` | Acervo existente da casa; utilizar apenas se não repetir a imagem principal. |

Os demais quadros (`quadro-prada.webp`, `quadro-naruto.webp`, `quadro-bts.webp`, `quadro-pirata.webp`) permanecem no acervo da casa e não precisam ser replicados na página editorial. Não utilizar imagens pesquisadas na internet, capturas de sistemas privados ou fotografias geradas como se fossem registros reais da trajetória.

### Esboço de página (desktop, ordem de leitura)

```text
┌─────────────────────────────────────────────────────────────┐
│ Header e navegação do Universo existentes                  │
│ CASA 3D + controles, preservados • Ler em texto              │
├─────────────────────────────────┬───────────────────────────┤
│ HERO / creme                    │ RETRATO + moeda (café)   │
│ H1, apresentação e 2 CTAs       │ MotionPhoto existente    │
├───────────────────────┬─────────┴───────────────────────────┤
│ MINHA TRAJETÓRIA H2   │ Linha do tempo, 5 momentos         │
│ retrato alternativo   │ história pessoal em texto          │
├───────────────────────┴─────────────────────────────────────┤
│ O QUE EU FAÇO • introdução + 3 direções com links            │
├───────────────────────┬─────────────────────────────────────┤
│ POR QUE TRABALHAR     │ 6 benefícios claros                 │
│ COMIGO?                │ layout editorial de lista          │
├───────────────────────┼─────────────────────────────────────┤
│ CONTRASTES: lado A     │ lado B • hobbies e vida real        │
│ texto / detalhe foto  │ texto / detalhe foto                │
├───────────────────────┼─────────────────────────────────────┤
│ FOTO DOS TRÊS GATOS    │ PERSONALIDADES / A DIRETORIA        │
│ motion existente      │ fundo café                         │
├───────────────────────┴─────────────────────────────────────┤
│ MEU UNIVERSO • motivo da criação + CTA voltar à praça        │
├─────────────────────────────────────────────────────────────┤
│ AGORA QUERO CONHECER VOCÊ • WhatsApp / Instagram / E-mail    │
│ Footer existente                                            │
└─────────────────────────────────────────────────────────────┘
```

Mobile: todos os blocos seguem a mesma ordem sem colunas excessivamente estreitas; não ocultar informação para “caber”. A foto principal mantém proporção e o H1 permanece visível antes da imagem. A narrativa é compreensível sem 3D, sem animação, sem JavaScript de interação e sem imagens carregadas.

## 6. Handoff técnico para o Claude

### Arquivos identificados no repositório

| Arquivo | Responsabilidade / orientação |
|---|---|
| `app/[lang]/universo/[slug]/page.tsx` | Rota dinâmica existente. Preservar o slug e o encaminhamento para `EstablishmentContent`. |
| `components/universe/ui/EstablishmentContent.tsx` | Seleciona `QuemPage` para `key === 'quem'`. Manter essa arquitetura. |
| `components/universe/ui/QuemPage.tsx` | Implementação da página editorial. Adaptar os blocos de acordo com a sequência e as copies deste guia. |
| `components/universe/ui/quem.module.css` | CSS específico da página. Reaproveitar tokens dourados e neutros e aplicar a hierarquia descrita. |
| `lib/universe/content.json` e `lib/universe/content.ts` | Armazenam, entre outros conteúdos, as copies da casa já aprovadas. **Não substituir indiscriminadamente `pages.quem`.** |
| `lib/universe/objects.ts` | Os objetos da casa consomem `pages.quem.hero` e seções localizadas por kicker, como “Minha história”, “Meus gatos”, “Os dois lados”, “Meu jeito” e “Como eu penso”. Alterar esses textos ou kickers diretamente afetaria pop-ups e poderia quebrar o 3D. |
| `lib/universe/homeCopy.ts` | Dicas, interruptores e placa de endereços já aprovados; preservar. |
| `lib/universe/photos.ts`, `Photo.tsx`, `MotionPhoto.tsx` | Registro de assets, fotos com proporção e animações com fallback estático; reutilizar. |
| `lib/universe/establishments.ts` | Fonte de slugs e acentos dos estabelecimentos; utilizar rotas existentes e funções `hrefFor`/`UNIVERSE_PATH` quando apropriado. |
| `lib/universe/seo.ts` | Metadados e flag `UNIVERSE_LAUNCHED`. Atualizar a descrição exclusiva de Quem é a Paloma se necessário, sem ativar indexação de preview ou alterar as regras de lançamento. |

**Decisão de arquitetura:** criar uma fonte de conteúdo separada para esta página, por exemplo `lib/universe/quemEditorial.ts` (ou `quemEditorial.json` tipado). Usar IDs semânticos estáveis para seções. Modelar os contrastes como pares explícitos `{ left, right }` e os links como `{ label, href }`; evitar dividir títulos e parágrafos automaticamente por palavras, pontuação ou posição. `QuemPage` deve consumir essa fonte. Manter intacto o conteúdo da casa utilizado em `objects.ts`; a copy editorial deste guia não deve aparecer inesperadamente nos objetos.

Não usar `innerHTML` para conteúdo textual. Renderizar `<p>`, `<h1>`, `<h2>`, `<h3>`, `<ul>` e `<a>` semânticos, utilizando `Paragraphs`/`RichText` quando compatível. `#minha-historia` deve continuar funcional desde o pop-up do retrato. Implementar `#o-que-eu-faco`, `#como-trabalho`, `#alem-das-telas`, `#meus-gatos`, `#meu-universo` e `#contato` com `scroll-margin-top` para compensar o header.

### Navegação, estados e acessibilidade

- Links internos usam a navegação existente do Next.js; links externos abrem em nova aba com `rel="noopener noreferrer"` quando apropriado; `mailto:` abre o aplicativo de e-mail sem forçar uma nova aba. Botões que aparentam link devem realmente navegar ao destino declarado.
- CTAs: altura mínima 48px; foco por teclado evidente; estado padrão, hover, focus-visible e active utilizando a paleta. O botão dourado pode inverter para preto/creme no hover. Estados não devem depender só da cor. Não inserir um CTA desabilitado sem motivo ou criar links vazios.
- Preservar a ordem do DOM coerente com a ordem visual. Um único H1, headings hierárquicos, listas semânticas onde fizer sentido; `aria-hidden="true"` para ícones decorativos; fotos com alt descritivo a partir do registro de imagens. Links com nomes claros.
- Reutilizar o comportamento existente do `MotionPhoto`: toca uma vez quando a pessoa chega à imagem, tem dimensões reservadas e fallback estático em falha de carregamento, JS desativado, economia de dados e `prefers-reduced-motion`. Não adicionar animações contínuas, som automático ou efeitos de scroll que impeçam ler.
- Manter o retrato prioritário; carregar as imagens abaixo da dobra de forma preguiçosa como já é feito pelo Next.js. Não aumentar artificialmente a resolução das fotos. Use crop apenas quando não esconder elementos importantes; priorizar `object-fit: contain` para o retrato com moeda e para a composição dos gatos.
- Breakpoints: mobile até 599px; tablet 600–999px; desktop a partir de 1000px, compatíveis com o CSS existente. As áreas de texto podem ganhar largura conforme necessário. Evitar textos cortados, sobreposições, títulos órfãos, scroll horizontal e alturas rígidas em seções com conteúdo. Testar a frase mais longa e o zoom de 200%.
- Manter a experiência em português e os controles de idioma existentes. Não traduzir automaticamente nem publicar uma rota japonesa incompleta; respeitar o roteamento atual até ser aprovada uma versão em japonês.

### SEO proposto para a página

- Título: `Quem é Paloma Albieri | Estratégia, criatividade e tecnologia`
- Descrição: `Brasileira no Japão, estrategista digital, desenvolvedora e empreendedora. Conheça a história, os valores e a visão por trás do Universo Paloma.`
- Canonical: utilizar `SITE_URL` e `/pt/universo/quem-e-a-paloma`, sem domínio fixo de deploy preview.
- Não incluir case, nome de ex-empregador ou informação confidencial em description, OG, structured data, sitemaps ou conteúdo para buscadores. Preservar noindex de preview enquanto `UNIVERSE_LAUNCHED` estiver desativado.

## 7. Critérios de aceite e validação

Antes de encerrar a tarefa, verificar:

- [ ] Hero, trajetória, visão profissional, benefícios, hobbies, gatos, conceito do Universo e contato foram implementados conforme a copy pública.
- [ ] A página não apresenta cases, métricas de clientes, detalhes de projetos privados ou um catálogo duplicado de empreendimentos.
- [ ] Todas as menções públicas não autorizadas ao projeto de antigo empregador foram removidas ou bloqueadas na fonte correta, inclusive outras páginas e idiomas. Se algum conteúdo não puder ser auditado, relatar a pendência antes da publicação.
- [ ] O usuário navega a partir dos três links profissionais e volta à praça; links de WhatsApp, Instagram e e-mail estão corretos.
- [ ] Dourado é o único acento de joia desta página; as cores correspondem aos hex oficiais, inclusive hovers e focus.
- [ ] As fotos e os motions reais foram preservados. Não foram inventadas fotos, demonstrações nem resultados.
- [ ] A casa interativa continua funcional com seus pop-ups, mural, switches, cats, espelho, easter eggs, recepção e âncoras aprovadas.
- [ ] Testar a página e o modo textual em larguras 320px, 375px, 768px, 1024px e 1440px, com zoom de 200% e movimento reduzido; nenhum conteúdo cortado, nenhum overflow horizontal, contraste adequado e ordem de foco correta.
- [ ] Executar os scripts já definidos em `package.json`: `npm run typecheck`, `npm run lint`, `npm run test:copy`, `npm run test:universe` e `npm run build`. Se algum teste instalado exigir configuração externa, informar a limitação; não enfraquecer testes para passar. Ajustar testes de copy apenas quando o texto editorial foi intencionalmente alterado, mantendo a cobertura da casa intacta.
- [ ] Gerar screenshots desktop/mobile da rota implementada para revisão da Paloma. Não publicar automaticamente antes da validação.

## 8. Prompt de execução para o Claude Code

> Leia este documento integralmente antes de alterar o código. Implemente sua proposta exclusivamente na página `/pt/universo/quem-e-a-paloma`, utilizando a identidade visual oficial, as copies públicas, os assets reais e as diretrizes de layout. Mantenha a versão editorial separada da copy da casa 3D e preserve as funcionalidades existentes. A página deve priorizar quem é a Paloma, sua trajetória, valores, visão geral do trabalho, benefícios de contratar seus serviços, hobbies e personalidade. Não transforme esta rota em um portfólio. Cases e produtos pertencem aos respectivos estabelecimentos. Audite e remova qualquer divulgação não autorizada do trabalho interno de um antigo empregador nas superfícies públicas antes da publicação. Após implementar, execute as validações, produza capturas desktop/mobile e reporte mudanças, testes e pendências, sem publicar automaticamente.

**Direção final:** uma apresentação editorial, humana e sofisticada. O visitante deve sair daqui sabendo quem é Paloma, o que ela valoriza, como pensa e por que vale a pena conversar com ela — não tendo lido cinco portfólios no mesmo lugar.
