import { hrefFor, UNIVERSE_PATH } from './establishments';

/**
 * Página escrita "Quem é a Paloma?", abaixo da casa.
 * Fonte oficial: docs/universo-3d/GUIA-QUEM-E-A-PALOMA.md.
 * A casa 3D usa outra copy (pages.quem em content.json, conferida pelo TEXTOS-CASA.md): não misturar.
 * Parágrafos separados por linha em branco.
 */

export type AchievementId = 'cafe' | 'historia' | 'joias' | 'habilidades' | 'lados' | 'gatos';
export interface EditorialLink { label: string; href: string }
export interface EditorialItem { title: string; text: string }
export type SideIcon = 'dumbbell' | 'feather' | 'compass' | 'house' | 'tent' | 'armchair' | 'book' | 'brush' | 'icecream' | 'utensils' | 'megaphone' | 'moon';
export interface SideCard { title: string; text: string; icon: SideIcon }
export interface SidePair { left: SideCard; right: SideCard }

export const quemEditorial = {
  /**
   * Jogo da página: cada seção tem uma missão; cada missão cumprida desbloqueia uma conquista.
   * Ordem = ordem na página. Tudo opcional: o texto continua acessível sem jogar.
   */
  game: {
    label: 'Conquistas',
    open: 'Ver conquistas',
    close: 'Fechar conquistas',
    unlocked: 'Conquista desbloqueada',
    locked: 'Bloqueada',
    achievements: [
      { id: 'cafe', title: 'Cafeína em dia', clue: 'Encha a energia com o café do inventário.' },
      { id: 'historia', title: 'Fora do roteiro', clue: 'Leia a minha trajetória até o fim.' },
      { id: 'joias', title: 'Três joias', clue: 'Colete as joias das três frentes em O que eu faço.' },
      { id: 'habilidades', title: 'Habilidades reveladas', clue: 'Abra as seis formas como eu trabalho.' },
      { id: 'lados', title: 'Por inteiro', clue: 'Vire todas as cartas de contrastes.' },
      { id: 'gatos', title: 'Aprovação felina', clue: 'Faça carinho nos três gatos.' }
    ] as { id: AchievementId; title: string; clue: string }[],
    final: { title: 'Página zerada', text: 'Agora a próxima fase começa com você. Me conta a sua história.' },
    gem: (name: string) => `Coletar a joia ${name}`,
    gemNames: { ruby: 'rubi', emerald: 'esmeralda', amethyst: 'ametista' },
    skillHint: 'Toque em cada habilidade para revelar.',
    pet: (name: string) => `Fazer carinho no ${name}`,
    /** Reação de cada gato a cada carinho. O Oruin precisa de três: carinho é privilégio. */
    reactions: {
      Kukki: ['Kukki ronronou alto.'],
      Oruin: ['Oruin te observou de longe.', 'Oruin está pensando no assunto.', 'Oruin aceitou o carinho. Você subiu algumas posições na lista de espera.'],
      Maron: ['Maron ronronou baixinho e voltou a cochilar.']
    } as Record<string, string[]>
  },

  seo: {
    title: 'Quem é Paloma Albieri | Estratégia, criatividade e tecnologia',
    description: 'Brasileira no Japão, estrategista digital, desenvolvedora e empreendedora. Conheça a história, os valores e a visão por trás do Universo Paloma.'
  },

  /** Faixa entre a abertura e a trajetória: os pares da abertura, só para o olhar. */
  band: ['Criativa e analítica', 'Estratégia e tecnologia', 'Gente e silêncio'],

  hero: {
    kicker: 'Prazer, eu sou a Paloma.',
    title: 'Eu nunca coube em uma única definição.',
    text: 'Brasileira, vivendo no Japão, com a cabeça sempre em algum projeto.\n\nSou formada em Marketing, desenvolvedora web e empreendedora. Gosto de compreender pessoas, conectar ideias e construir aquilo que antes só existia na minha imaginação.\n\nNunca acreditei que precisasse escolher entre ser criativa e analítica, entre estratégia e tecnologia, entre gostar de gente e amar o silêncio.\n\nSou todas essas coisas. E é justamente dessa mistura que nasce o meu trabalho.',
    /** Ficha de jogadora ao lado do retrato: conversa com o Universo 3D. Só detalhes já contados na página. */
    hud: {
      label: 'Ficha da jogadora',
      name: 'Paloma',
      life: { label: 'Vida', full: 'Vida cheia' },
      energy: { label: 'Energia', note: 'Recarrega com mocha com chantilly.', start: 7, max: 10, full: 'Energia cheia' },
      mode: { label: 'Modo', value: 'Criativa e analítica' },
      inventory: {
        label: 'Inventário',
        coffee: { label: 'Café', action: 'Tomar um café e recarregar a energia' },
        items: [
          { icon: 'cat', label: 'Três gatos' },
          { icon: 'laptop', label: 'Notebook' },
          { icon: 'palette', label: 'Papelaria e tintas' },
          { icon: 'glasses', label: 'Óculos escuros' }
        ] as { icon: 'cat' | 'laptop' | 'palette' | 'glasses'; label: string }[]
      }
    },
    links: [
      { label: 'Conheça minha história', href: '#minha-historia' },
      { label: 'Conheça o que eu faço', href: '#o-que-eu-faco' }
    ] as EditorialLink[]
  },

  story: {
    id: 'minha-historia',
    kicker: 'Minha trajetória',
    title: 'Nem sempre segui o roteiro. Ainda bem.',
    items: [
      { title: 'Minhas raízes têm vários endereços.', text: 'Morei em diferentes cidades do Brasil, conheci pessoas, lugares e formas distintas de viver. Mas, entre tantos endereços, Piracicaba continua sendo o lugar que carrego no coração.' },
      { title: 'Antes de escrever códigos, eu sonhava com os palcos.', text: 'Desde pequena, me apaixonei por fotografia, maquiagem e produção. Fiz teatro e, na adolescência, queria ser atriz. Ao mesmo tempo, criava grupos, organizava encontros e planejava cada detalhe.\n\nHoje percebo que já existiam ali duas versões de mim: aquela que criava e aquela que queria entender como organizar a criação. Aparentemente, eu gostava dos bastidores tanto quanto do palco.' },
      { title: 'Aprendi a entender pessoas. Depois, me aproximei das máquinas.', text: 'Me formei em Marketing e comecei Engenharia da Computação, curso que tranquei quando vim para o Japão. A formação em Marketing me ensinou a compreender pessoas, e o estudo da tecnologia abriu outras possibilidades para colocar minhas ideias em prática.\n\nNunca achei que precisaria abandonar uma área para trabalhar com a outra.' },
      { title: 'O Japão mudou o roteiro.', text: 'Vim em busca de uma vida melhor. Comecei na linha de produção e, com o tempo, passei para a área de tecnologia e me tornei desenvolvedora de sistemas.\n\nRecomeçar em outro país me ensinou a observar, adaptar e aprender. Nem tudo seguiu o plano, mas muita coisa que aprendi no caminho faz parte da profissional que sou hoje.' },
      { title: 'No fim, tudo fez sentido.', text: 'Social media, edição de vídeo, identidade visual, desenvolvimento web, empreendedorismo e inteligência artificial foram encontrando espaço na minha vida.\n\nO que antes parecia uma coleção de interesses se tornou meu maior diferencial: conseguir conectar áreas que muitas vezes são tratadas de forma isolada.\n\nE pensar que eu poderia ter escolhido só uma.' }
    ] as EditorialItem[],
    /** Citação em destaque (repete uma frase do texto acima, só para o olhar). */
    quote: 'Nunca achei que precisaria abandonar uma área para trabalhar com a outra.'
  },

  work: {
    id: 'o-que-eu-faco',
    kicker: 'O que eu faço',
    title: 'Estratégia na cabeça, mão na execução.',
    text: 'Gosto de pensar no digital como parte de um negócio, e não como um conjunto de tarefas soltas. Comunicação, identidade, experiência do cliente e tecnologia precisam conversar entre si.\n\nÉ nesse encontro que eu trabalho. Minha formação me ajuda a enxergar a estratégia; meu lado criativo dá forma às ideias; e a tecnologia me permite construir soluções de verdade.\n\nTambém desenvolvo meus próprios empreendimentos. É uma maneira de continuar criando, aprendendo e colocando minhas convicções em prática.',
    directions: [
      { title: 'Estratégia e comunicação', text: 'Ajudo a organizar o posicionamento e a presença digital de marcas, para que as pessoas entendam melhor o que elas fazem, por que isso importa e como se relacionar com elas.', link: { label: 'Conheça Social Media', href: hrefFor('social') }, tone: 'ruby' },
      { title: 'Desenvolvimento e tecnologia', text: 'Construo sites, sistemas, automações e soluções com inteligência artificial, sempre a partir do problema que precisa ser resolvido.', link: { label: 'Conheça Sites e Sistemas', href: hrefFor('sites') }, tone: 'emerald' },
      { title: 'Criação de conteúdo para marcas', text: 'Combino olhar criativo, produção e sensibilidade para desenvolver conteúdos que comuniquem com autenticidade e proximidade.', link: { label: 'Conheça UGC Creator', href: hrefFor('ugc') }, tone: 'amethyst' }
    ] as { title: string; text: string; link: EditorialLink; tone: 'ruby' | 'emerald' | 'amethyst' }[]
  },

  values: {
    id: 'como-trabalho',
    kicker: 'Como penso e trabalho',
    title: 'Eu não quero apenas entregar um projeto. Quero que ele faça sentido para você.',
    text: 'Cada negócio tem uma realidade diferente. Antes de escolher ferramentas, definir um serviço ou propor qualquer coisa, gosto de entender quem está do outro lado, quais são os seus objetivos e o que realmente precisa melhorar.\n\nVocê não precisa dominar tecnologia ou chegar sabendo exatamente o que contratar. Essa parte nós descobrimos juntos.',
    items: [
      { title: 'Clareza antes de qualquer decisão.', text: 'Entender o cenário ajuda a evitar investir tempo e dinheiro no lugar errado. Quero que você compreenda por que estamos construindo algo, e não apenas o que vamos construir.' },
      { title: 'Identidade que não se perde no processo.', text: 'Seu negócio não precisa parecer com todos os outros para parecer profissional. Quero preservar aquilo que torna sua marca reconhecível e comunicar isso de forma clara.' },
      { title: 'Uma experiência mais simples para seus clientes.', text: 'Trabalho para que as pessoas encontrem as informações de que precisam, entendam sua proposta e saibam qual é o próximo passo, seja entrar em contato, marcar um horário ou navegar pelo seu site.' },
      { title: 'Tecnologia a favor da sua rotina.', text: 'Quando o cenário pede, podemos organizar processos, reduzir tarefas repetitivas e pensar em maneiras mais eficientes de trabalhar. A tecnologia deve facilitar a vida, não criar uma lista nova de problemas.' },
      { title: 'Estratégia e execução no mesmo caminho.', text: 'Gosto de conectar planejamento, criação e desenvolvimento. Assim, as decisões de comunicação e as decisões técnicas podem trabalhar juntas, em vez de disputar espaço.' },
      { title: 'Uma conversa de verdade.', text: 'Faço perguntas, escuto opiniões e prefiro explicar o porquê das decisões. Trabalho remotamente, conectando pessoas e negócios de lugares diferentes. O fuso horário a gente combina. As ideias não precisam de passaporte.' }
    ] as EditorialItem[]
  },

  sides: {
    id: 'alem-das-telas',
    kicker: 'A mulher por trás dos projetos',
    title: 'Sou feita de contrastes, não de contradições.',
    text: 'Algumas das coisas que mais gosto de fazer nem envolvem uma tela. Vire as cartas e conheça os dois lados.',
    hint: 'Toque em uma carta para ver o outro lado.',
    flip: (a: string, b: string) => `Virar a carta ${a} e ${b}`,
    progress: 'Lados descobertos',
    reward: { title: 'Conquista desbloqueada', text: 'Agora você me conhece por inteiro.' },
    pairs: [
      { left: { title: 'Força.', text: 'O pole dance me ensinou a confiar mais em mim.', icon: 'dumbbell' },
        right: { title: 'Delicadeza.', text: 'Também é onde desacelero e vivo o momento.', icon: 'feather' } },
      { left: { title: 'Rua.', text: 'Restaurantes novos e lugares para descobrir.', icon: 'compass' },
        right: { title: 'Casa.', text: 'Eu e meus gatos. Sair é bom. Voltar também.', icon: 'house' } },
      { left: { title: 'Estrada.', text: 'Viagens, natureza e dormir ao ar livre.', icon: 'tent' },
        right: { title: 'Descanso.', text: 'Espírito aventureiro. Pernas, nem tanto.', icon: 'armchair' } },
      { left: { title: 'Papel.', text: 'Livros, papelaria e minha fase de desenho.', icon: 'book' },
        right: { title: 'Tinta.', text: 'Hobbies que mudam com o humor e a estação.', icon: 'brush' } },
      { left: { title: 'Doce.', text: "Mocha com chantilly e sorvete com M&M's.", icon: 'icecream' },
        right: { title: 'Salgado.', text: 'Batatas, em qualquer formato. Não me peça para escolher.', icon: 'utensils' } },
      { left: { title: 'Barulho.', text: 'Conversa, criação e muitas ideias ao mesmo tempo.', icon: 'megaphone' },
        right: { title: 'Silêncio.', text: 'Modo avião ativado. O Maron aprova.', icon: 'moon' } }
    ] as SidePair[]
  },

  cats: {
    id: 'meus-gatos',
    kicker: 'Meus gatos',
    title: 'Três gatos, três personalidades. Um orçamento comprometido.',
    text: 'Eles são parte da minha família, da minha rotina e, frequentemente, das minhas reuniões. Cada um tem um pouco da minha personalidade, embora nenhum deles pareça muito interessado nas despesas da casa.',
    items: [
      { title: 'Kukki, o departamento de relações públicas.', text: 'Laranja, carinhoso e amigo de praticamente todo mundo. Recebe visitas, distribui carinho e considera qualquer horário um excelente horário para comer. Um sachê na presença dele tem uma expectativa de vida preocupantemente curta.' },
      { title: 'Oruin, o departamento de segurança.', text: 'Seu nome vem de All-in, do poker. A pronúncia japonesa deu origem a Oruin. Reservado, seletivo e muito consciente dos seus limites. Carinho é um privilégio, não um direito. Eu tenho acesso VIP. Você ainda está na lista de espera.' },
      { title: 'Maron, o diplomata da família.', text: 'Calmo, delicado, come devagar e adora dormir grudadinho em mim. É o equilíbrio da casa, pelo menos até o Kukki convencê-lo a participar de alguma bagunça.' }
    ] as EditorialItem[],
    closing: 'Eu, aparentemente, sou responsável pelo financeiro.'
  },

  universe: {
    id: 'meu-universo',
    kicker: 'Meu Universo',
    title: 'Por que criar um site, quando eu poderia criar um mundo?',
    text: 'Durante muito tempo, tentei encontrar uma forma de apresentar tudo que gosto de fazer sem precisar escolher uma única versão de mim.\n\nUm portfólio convencional mostraria meus projetos. Uma página profissional explicaria meus serviços. Uma rede social revelaria fragmentos da minha rotina. Mas nenhuma dessas coisas, sozinha, parecia contar a história inteira.\n\nEntão decidi reuni-las em um lugar que tivesse a minha cara.\n\nCada estabelecimento deste Universo representa uma parte do que faço, do que acredito ou do que estou construindo. Eles possuem identidades e propósitos diferentes, mas compartilham a mesma origem: a minha curiosidade e a vontade de dar vida às ideias.\n\nAcredito que autenticidade não é enfeite. É estratégia. E não quero que você confie apenas no que digo. Quero que conheça o meu trabalho, no seu próprio ritmo.',
    link: { label: 'Voltar à praça e explorar o Universo', href: UNIVERSE_PATH } as EditorialLink
  },

  contact: {
    id: 'contato',
    kicker: 'Agora quero conhecer você',
    title: 'Você já conhece um pouco da minha história. Quero conhecer a sua.',
    text: 'Talvez você tenha um negócio, uma ideia que ainda não saiu do papel ou um problema que não sabe exatamente como resolver.\n\nNão precisa ter todas as respostas, nem escolher um serviço antes de falar comigo. Pode me contar o que está acontecendo e o que deseja construir.\n\nPodemos começar com uma boa conversa. Escolha o canal em que se sentir mais à vontade.',
    links: [
      { channel: 'whatsapp', label: 'Conversar pelo WhatsApp', href: 'https://wa.me/817020122563' },
      { channel: 'instagram', label: 'Conversar pelo Instagram', href: 'https://www.instagram.com/paloma.albieri/' },
      { channel: 'email', label: 'Enviar um e-mail', href: 'mailto:contato@palomaalbieri.com' }
    ] as (EditorialLink & { channel: 'whatsapp' | 'instagram' | 'email' })[]
  }
};
