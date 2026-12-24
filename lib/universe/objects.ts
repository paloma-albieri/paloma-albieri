import { receptionCopy } from '@/lib/content/concierge';
import { serviceSummary } from '@/lib/content/services';
import { egg, pages, POKERCAT_INSTAGRAM, products } from './content';
import { socialRoom } from './socialCopy';
import { homeSocials, type Social } from './socials';
import type { ContentSection, InteractionAction, InteractiveObjectDef, PanelContent, SceneId } from './types';

const proofs = pages.sites.sections.find((section) => section.kicker === 'Trabalhos e provas');

const values = pages.inzaggi.sections.find((section) => section.kicker === 'Como eu penso');

/** Os ids da loja são longos: aqui basta o começo, desde que identifique um só produto. */
function productId(start: string): string {
  const found = products.filter((item) => item.id.startsWith(start));
  if (found.length !== 1) throw new Error(`"${start}" corresponde a ${found.length} produtos`);
  return found[0].id;
}


const cityObjects: InteractiveObjectDef[] = [
  {
    id: 'predio-sites', name: 'Sites e Sistemas', hint: 'Entrar', type: 'building', model: 'building.sites',
    position: [20.5, 0, -9.4], hitArea: { size: [8.6, 7.4, 7], offset: [0, 3.7, 0] }, markerY: 9.2, animation: 'none',
    action: { enter: 'sites' }
  },
  {
    id: 'predio-inzaggi', name: 'INZAGGI Store', hint: 'Entrar', type: 'building', model: 'building.inzaggi',
    position: [-8.4, 0, 20.3], hitArea: { size: [6.8, 5, 5.4], offset: [0, 2.5, 0] }, markerY: 6, animation: 'none',
    action: { enter: 'inzaggi' }
  },
  {
    id: 'predio-quem', name: 'Quem é a Paloma', hint: 'Entrar', type: 'building', model: 'building.quem',
    position: [-6.2, 0, -5.4], scale: 1.35, hitArea: { size: [5.2, 4.8, 4.8], offset: [0, 2.4, 0] }, markerY: 5.9, animation: 'none',
    action: { enter: 'quem' }
  },
  {
    id: 'predio-social', name: 'Social Media', hint: 'Entrar', type: 'building', model: 'building.social',
    position: [19.5, 0, 0], hitArea: { size: [6.3, 5.4, 5], offset: [0, 2.7, 0] }, markerY: 6.5, animation: 'none',
    action: { enter: 'social' }
  },
  {
    id: 'predio-ugc', name: 'UGC Creator', hint: 'Entrar', type: 'building', model: 'building.ugc',
    position: [19.6, 0, 6.4], hitArea: { size: [6.1, 5.2, 4.8], offset: [0, 2.6, 0] }, markerY: 6, animation: 'none',
    action: { enter: 'ugc' }
  },
  {
    id: 'predio-kukki', name: 'Kukki Paper', hint: 'Entrar', type: 'building', model: 'building.kukki',
    position: [4, 0, 20.4], hitArea: { size: [6.1, 6.2, 4.8], offset: [0, 3.1, 0] }, markerY: 7.1, animation: 'none',
    action: { enter: 'kukki' }
  },
  {
    id: 'predio-pokercat', name: 'PokerCat', hint: 'Entrar', type: 'building', model: 'building.pokercat',
    position: [20.2, 0, 19.8], hitArea: { size: [6.4, 5.4, 5], offset: [0, 2.7, 0] }, markerY: 6.2, animation: 'none',
    action: { enter: 'pokercat' }
  },
  {
    id: 'patinhos', name: 'Família de patos', hint: 'Dar oi', type: 'character', model: 'prop.ducks',
    position: [30, 0, 1.6], hitArea: { size: [1.6, 0.9, 2.6], offset: [0, 0.3, 0.7] }, markerY: 1, animation: 'none',
    action: { egg: { text: 'Quá! Quá!', fx: 'hop' } }
  },
  {
    id: 'recepcao', name: receptionCopy.pt.name, hint: receptionCopy.pt.hint, type: 'building', model: 'building.reception',
    position: [4.7, 0, -5.3], hitArea: { size: [3.9, 3.5, 2.6], offset: [0, 1.75, 0] }, markerY: 4, animation: 'none',
    action: { concierge: true }
  },
  {
    id: 'mapa-diagnostico', name: 'Painel do diagnóstico', hint: serviceSummary('diagnostico', 'pt').title, type: 'furniture', model: 'prop.diagnostic-board',
    position: [1.5, 0, -4.2], hitArea: { size: [1.7, 2, 0.6], offset: [0, 1, 0] }, markerY: 2.35, animation: 'lift',
    action: { service: 'diagnostico' }
  },
  {
    id: 'placa-enderecos', name: 'Placa dos endereços', hint: 'Ver todos os endereços', type: 'furniture', model: 'prop.signpost',
    position: [6.9, 0, 8.7], hitArea: { size: [2, 3.4, 2], offset: [0, 1.7, 0] }, markerY: 3.9, animation: 'lift',
    action: { directory: true }
  },
  {
    id: 'gato-praca', name: 'Gatinho da praça', hint: 'Fazer carinho', type: 'cat', model: 'character.cat',
    position: [0.1, 0.55, 6.1], rotation: [0, 0.6, 0], hitArea: { size: [1.3, 1.2, 1.3], offset: [0, 0.4, 0] }, markerY: 1.35, animation: 'none',
    action: { egg: egg('quem', 'Fazer carinho no gato') }
  }
];

const sitesObjects: InteractiveObjectDef[] = [
  {
    id: 'computadores', name: 'Computadores', hint: serviceSummary('web', 'pt').title, type: 'device', model: 'prop.dev-desk',
    position: [-2.9, 0, -3.3], hitArea: { size: [3.6, 2.4, 1.7], offset: [0, 1.2, 0] }, markerY: 2.75, animation: 'none',
    action: { service: 'web' }
  },
  {
    id: 'robo', name: 'Robozinho de IA', hint: serviceSummary('automacao', 'pt').title, type: 'character', model: 'character.robot',
    position: [-2.5, 0, 1.9], rotation: [0, 0.75, 0], hitArea: { size: [1.3, 1.9, 1.3], offset: [0, 0.95, 0] }, markerY: 2.25, animation: 'lift',
    action: { egg: egg('sites', 'Acenar para o robozinho de IA'), service: 'automacao' }
  },
  {
    id: 'servidor', name: 'Servidor', hint: serviceSummary('sistemas', 'pt').title, type: 'device', model: 'prop.server-rack',
    position: [4.65, 0, -3.65], hitArea: { size: [1.5, 3, 1.4], offset: [0, 1.5, 0] }, markerY: 3.35, animation: 'lift',
    action: { egg: egg('sites', 'Ouvir o servidor'), service: 'sistemas' }
  },
  {
    id: 'telao', name: 'Telão', hint: 'Trabalhos e provas', type: 'device', model: 'prop.wall-screen',
    position: [1.75, 0, -4.35], hitArea: { size: [3.7, 2.2, 0.5], offset: [0, 2.55, 0] }, markerY: 4, animation: 'none',
    action: { panel: { kicker: proofs?.kicker ?? '', title: proofs?.title ?? '', items: proofs?.principles ?? [], link: { label: 'Ver portfólio', href: '/pt/portfolio' } } }
  },
  {
    id: 'quadro', name: 'Quadro de planejamento', hint: serviceSummary('direcao', 'pt').title, type: 'furniture', model: 'prop.whiteboard',
    position: [-5.3, 0, 2.2], rotation: [0, Math.PI / 2, 0], hitArea: { size: [3, 2, 0.5], offset: [0, 2.4, 0] }, markerY: 3.75, animation: 'none',
    action: { service: 'direcao' }
  },
  {
    id: 'mesa-reuniao', name: 'Mesa de reuniões', hint: 'Começar pela triagem', type: 'furniture', model: 'prop.meeting-table',
    position: [2.7, 0, 1.7], hitArea: { size: [2.9, 1.3, 2.9], offset: [0, 0.65, 0] }, markerY: 1.95, animation: 'none',
    action: { concierge: true }
  },
  {
    id: 'gato', name: 'Gatinho', hint: 'Fazer carinho', type: 'cat', model: 'character.cat',
    position: [-1.75, 1.06, -2.95], rotation: [0, 0.5, 0], hitArea: { size: [0.95, 0.8, 0.8], offset: [0, 0.35, 0] }, markerY: 1.05, animation: 'none',
    action: { egg: egg('sites', 'Fazer carinho no gato') }
  },
  {
    id: 'paloma', name: 'Paloma', hint: 'Dizer oi', type: 'character', model: 'character.paloma',
    position: [0.1, 0, -1.9], rotation: [0, 0.75, 0], hitArea: { size: [0.95, 1.9, 0.95], offset: [0, 0.95, 0] }, markerY: 2.3, animation: 'none',
    action: { egg: { text: pages.sites.speech, fx: 'wave' } }
  }
];

const inzaggiObjects: InteractiveObjectDef[] = [
  {
    id: 'torre-gatos', name: 'Torre para gatos', hint: 'Ver produto', type: 'furniture', model: 'prop.cat-tower',
    position: [-4.1, 0, -3.2], hitArea: { size: [1.9, 2.8, 1.5], offset: [0, 1.4, 0] }, markerY: 3.05, animation: 'lift',
    action: { product: productId('zeze-cat') }
  },
  {
    id: 'mochila-gatos', name: 'Mochila transportadora', hint: 'Ver produto', type: 'furniture', model: 'prop.cat-backpack',
    position: [-1.5, 0, -3.4], hitArea: { size: [1.35, 1.95, 1.1], offset: [0, 0.98, 0] }, markerY: 2.2, animation: 'lift',
    action: { product: productId('cat-carrier') }
  },
  {
    id: 'comedouro-gatos', name: 'Comedouro de bambu', hint: 'Ver produto', type: 'furniture', model: 'prop.cat-feeder',
    position: [0.95, 0, -3.4], hitArea: { size: [1.7, 1.4, 1.1], offset: [0, 0.7, 0] }, markerY: 1.7, animation: 'lift',
    action: { product: productId('creative-cat') }
  },
  {
    id: 'cama-patinha', name: 'Cama arranhador patinha', hint: 'Ver produto', type: 'furniture', model: 'prop.cat-paw-bed',
    position: [2.9, 0, 2.2], hitArea: { size: [2.1, 0.8, 2.1], offset: [0, 0.4, 0] }, markerY: 1.25, animation: 'lift',
    action: { product: productId('cat-scratching') }
  },
  {
    id: 'brinquedo-gatos', name: 'Brinquedo 5 em 1', hint: 'Ver produto', type: 'furniture', model: 'prop.cat-toy',
    position: [-0.4, 0, 2.3], hitArea: { size: [1.3, 1.6, 1.2], offset: [0, 0.8, 0] }, markerY: 1.8, animation: 'lift',
    action: { product: productId('cat-toys') }
  },
  {
    id: 'saco-dormir', name: 'Caminha saco de dormir', hint: 'Ver produto', type: 'furniture', model: 'prop.cat-sleeping-bag',
    position: [-3.9, 0, 1.9], rotation: [0, 0.75, 0], hitArea: { size: [1.8, 1.4, 2], offset: [0, 0.7, 0] }, markerY: 1.7, animation: 'lift',
    action: { product: productId('new-japanese') }
  },
  {
    id: 'balcao-loja', name: 'Balcão da loja', hint: 'Ver a loja inteira', type: 'furniture', model: 'prop.shop-counter',
    position: [3.7, 0, -2.7], hitArea: { size: [2.5, 1.5, 0.95], offset: [0, 0.75, 0] }, markerY: 1.95, animation: 'none',
    action: { panel: { kicker: pages.inzaggi.cta.kicker, title: pages.inzaggi.cta.title, items: [{ title: pages.inzaggi.cta.title, text: pages.inzaggi.cta.text }] } }
  },
  {
    id: 'paloma-loja', name: 'Paloma', hint: 'Por que a INZAGGI existe', type: 'character', model: 'character.paloma',
    position: [3.4, 0, -3.65], rotation: [0, 0.4, 0], hitArea: { size: [0.95, 0.9, 0.7], offset: [0, 1.45, 0] }, markerY: 2.3, animation: 'none',
    action: { panel: { kicker: values?.kicker ?? '', title: values?.title ?? '', items: [{ title: values?.title ?? '', text: values?.lead ?? '' }] } }
  },
  {
    id: 'gato-loja', name: 'Gatinho da loja', hint: 'Dizer oi', type: 'cat', model: 'character.cat',
    position: [0.9, 0, 1.4], rotation: [0, 0.3, 0], hitArea: { size: [0.9, 1, 1.1], offset: [0, 0.45, 0] }, markerY: 1.15, animation: 'none',
    action: { egg: { text: pages.inzaggi.speech, fx: 'hop' } }
  }
];

function sectionOf(sections: ContentSection[], kicker: string): ContentSection {
  const found = sections.find((section) => section.kicker === kicker);
  if (!found) throw new Error(`Seção "${kicker}" não encontrada`);
  return found;
}
const manner = sectionOf(pages.quem.sections, 'Meu jeito');
const story = sectionOf(pages.quem.sections, 'Minha história');
const myCats = sectionOf(pages.quem.sections, 'Meus gatos');
const sides = sectionOf(pages.quem.sections, 'Os dois lados');
const work = sectionOf(pages.quem.sections, 'O que eu faço');
const essence = sectionOf(pages.quem.sections, 'Como eu penso');
const ugcFormats = sectionOf(pages.ugc.sections, 'Serviços · formatos');
const ugcAreas = sectionOf(pages.ugc.sections, 'Áreas · frases');
const ugcPortfolio = sectionOf(pages.ugc.sections, 'Trabalhos feitos · portfólio inicial');
const ugcSteps = sectionOf(pages.ugc.sections, 'Como eu penso · categorias');
/** Cada canto junta a frase da área com um dos formatos que a marca pode pedir. */
const ugcArea = (area: string, format: string) => ({
  ...textPanel(ugcAreas, area), items: [...textPanel(ugcAreas, area).items, ...textPanel(ugcFormats, format).items], contact: 'ugc' as const
});
const kukkiBrand = sectionOf(pages.kukki.sections, 'A marca');
const kukkiShelves = sectionOf(pages.kukki.sections, 'Categorias em preparação');
const channel = sectionOf(pages.pokercat.sections, 'O canal');
const pokerShop = sectionOf(pages.pokercat.sections, 'Lojinha do gato');
const pokerLink = { label: 'Acompanhar @all_in_pokercat', href: POKERCAT_INSTAGRAM };

function socialPhone({ id, name, href, text }: Social, index: number): InteractiveObjectDef {
  const title = `Me acompanhe no ${name}`;
  return {
    id: `celular-${id}`, name, hint: href ? `Abrir o meu ${name}` : 'Em breve', type: 'device', model: 'prop.social-phone',
    position: [1.45 + index * 0.85, 0.9, -5.62], scale: 0.6,
    hitArea: { size: [1.3, 2.3, 0.4], offset: [0, 2.58, 0] }, markerY: 4, animation: 'none',
    action: { panel: { kicker: name, title, items: [{ title, text }], eyebrow: true, ...(href && { link: { label: `Abrir o meu ${name}`, href } }) } }
  };
}

/** Painel com um item da seção: o mesmo texto que aparece na página em HTML. */
function textPanel(section: ContentSection, title: string) {
  const found = [...(section.principles ?? []), ...(section.services ?? [])].find((item) => item.title === title);
  if (!found) throw new Error(`Texto "${title}" não encontrado`);
  return { kicker: section.kicker, title: found.title, items: [found] };
}

/** Título do pop-up: o mesmo do texto, fechado com ponto como uma frase. */
const sentence = (title: string) => (/[.?!]$/.test(title) ? title : `${title}.`);

/** Pop-up da casa com um texto da página, a sua própria linha acima do título e, se quiser, mais textos. */
function homePanel(section: ContentSection, title: string, kicker: string, ...more: [ContentSection, string][]): PanelContent {
  const items = [textPanel(section, title), ...more.map(([other, name]) => textPanel(other, name))].flatMap((panel) => panel.items);
  return { kicker, title: sentence(title), items, eyebrow: true };
}

/** Gato da casa: o nome vai para a linha de cima e o apelido vira o título. */
function catPanel(name: string): PanelContent {
  const found = myCats.principles?.find((item) => item.title.startsWith(`${name}: `));
  if (!found) throw new Error(`Gato "${name}" não encontrado`);
  const title = found.title.slice(name.length + 2);
  return { kicker: name, title: sentence(title), items: [{ ...found, title }], eyebrow: true };
}

const wallPhotos = [
  ['quadroPrada', 'O Diabo Veste Prada', 'Uma pequena obsessão por moda, estética e mulheres que sabem exatamente o que querem. Sem necessariamente chegar ao nível Miranda Priestly.'],
  ['quadroNaruto', 'Naruto', 'Meu lembrete de que ninguém nasce sabendo tudo. E de que um bom desenvolvimento de personagem leva tempo. Muito tempo.'],
  ['quadroBts', 'BTS', 'Sim, existe uma ARMY nesta casa. Algumas paixões simplesmente não precisam de justificativa.'],
  ['quadroPirata', 'Jack Sparrow', 'O equilíbrio perfeito entre planejamento, improviso e decisões absolutamente questionáveis. Um personagem fascinante.']
] as const;

const quemObjects: InteractiveObjectDef[] = [
  {
    id: 'retrato-sobre-mim', name: 'Retrato', hint: 'Sobre mim', type: 'furniture', model: 'prop.wall-photos',
    position: [-7.12, 0, 4.4], rotation: [0, Math.PI / 2, 0], hitArea: { size: [1.8, 2.3, 0.4], offset: [0, 3.1, 0] }, markerY: 4.55, animation: 'none',
    action: { panel: { kicker: pages.quem.hero.kicker, title: pages.quem.hero.title, items: [{ title: 'Sobre mim', photo: 'sobreMim', text: pages.quem.hero.text }], link: { label: 'Como cheguei até aqui', href: '#minha-historia' }, eyebrow: true } }
  },
  {
    id: 'quadro-gatos', name: 'Quadro dos gatos', hint: 'Os donos da casa', type: 'furniture', model: 'prop.wall-photos',
    position: [-7.12, 0, 2.3], rotation: [0, Math.PI / 2, 0], hitArea: { size: [1.35, 1.15, 0.4], offset: [0, 3.3, 0] }, markerY: 4.1, animation: 'none',
    action: { egg: { text: 'Kukki, Oruin e Maron: os donos da casa 🐾', fx: 'glow' }, panel: { kicker: 'Meus gatos', title: 'Kukki, Oruin e *Maron*', items: [{ title: 'Kukki, Oruin e Maron', photo: 'quadroGatos', text: 'Meus filhos, meus companheiros de trabalho e os principais responsáveis pelas minhas interrupções durante reuniões.' }], eyebrow: true } }
  },
  {
    id: 'mala', name: 'Mala', hint: 'Vamos viajar?', type: 'furniture', model: 'prop.suitcase',
    position: [3.4, 0, -2.1], rotation: [0, 0.4, 0], hitArea: { size: [1.1, 1.35, 0.8], offset: [0, 0.67, 0] }, markerY: 1.7, animation: 'lift',
    action: { panel: homePanel(sides, 'Aventureira, com algumas condições', 'Os meus dois lados') }
  },
  {
    id: 'gato-oruin', name: 'Oruin', hint: 'Dizer oi, de longe', type: 'cat', model: 'character.cat',
    position: [5.5, 0, 5], rotation: [0, 0.6, 0], hitArea: { size: [1.4, 1.2, 1.5], offset: [0, 0.6, 0.2] }, markerY: 1.6, animation: 'none',
    action: { egg: { text: 'Sua solicitação de carinho está em análise.', fx: 'wiggle' }, panel: catPanel('Oruin') }
  },
  {
    id: 'gato-maron', name: 'Maron', hint: 'Oferecer a mão', type: 'cat', model: 'character.cat',
    position: [-5, 0.86, 4.3], rotation: [0, 0.8, 0], hitArea: { size: [1.1, 0.8, 1.2], offset: [0, 0.3, 0.1] }, markerY: 1.15, animation: 'none',
    action: { egg: { text: 'Prrrr... podemos ser amigos.', fx: 'hop' }, panel: catPanel('Maron') }
  },
  {
    id: 'geladeira', name: 'Geladeira', hint: 'Abrir a geladeira', type: 'device', model: 'prop.fridge',
    position: [-6.3, 0, -5], hitArea: { size: [1.25, 2.4, 1.1], offset: [0, 1.2, 0] }, markerY: 2.65, animation: 'none',
    action: { egg: { ...egg('quem', 'Abrir a geladeira'), more: ['Sorvete é item de necessidade básica. Não aceito argumentos contrários.'] } }
  },
  {
    id: 'cafeteira', name: 'Cafeteira', hint: 'Aceita um café?', type: 'device', model: 'prop.coffee-maker',
    position: [-5, 1.01, -5.1], hitArea: { size: [1.2, 1, 0.8], offset: [0.2, 0.45, 0] }, markerY: 1.3, animation: 'none',
    action: { egg: { text: 'Um mocha quentinho com chantilly? É assim que eu prefiro. Café, chocolate e felicidade na mesma xícara.', fx: 'glow' } }
  },
  {
    id: 'doces', name: 'Doces e batatinha', hint: 'Doce ou salgado?', type: 'furniture', model: 'prop.sweets',
    position: [-2.45, 1.01, -5.1], hitArea: { size: [1.1, 0.7, 0.8], offset: [0.2, 0.3, 0] }, markerY: 0.95, animation: 'none',
    action: { egg: { text: 'Pode pegar! Compartilho tudo. Menos a última porção de batatinha.', fx: 'hop' }, panel: homePanel(sides, 'O equilíbrio alimentar segundo Paloma', 'Os meus dois lados') }
  },
  {
    id: 'mural-frentes', name: 'Mural dos endereços', hint: 'Por onde começamos?', type: 'furniture', model: 'prop.address-board',
    position: [-0.55, 0, -5.52], hitArea: { size: [2.7, 2, 0.4], offset: [0, 2.55, 0] }, markerY: 3.85, animation: 'none',
    action: { directory: true }
  },
  {
    id: 'mesa-trabalho', name: 'Mesa de trabalho', hint: 'Onde as ideias saem do papel.', type: 'device', model: 'prop.work-desk',
    position: [2.3, 0, -4.95], hitArea: { size: [2.3, 1.95, 1.5], offset: [0, 0.97, 0.2] }, markerY: 2.1, animation: 'none',
    action: { panel: { kicker: work.kicker, title: work.title, items: [{ title: work.title.replaceAll('*', '').replace(/\.$/, ''), text: work.lead ?? '' }], link: { label: 'Conheça meus projetos digitais', href: '/pt/universo/sites-e-sistemas' }, eyebrow: true } }
  },
  {
    id: 'espelho', name: 'Espelho', hint: 'Escolha uma versão da Paloma.', type: 'furniture', model: 'prop.mirror',
    position: [-3, 0, 4.7], rotation: [0, 0.45, 0], hitArea: { size: [0.95, 2, 0.5], offset: [0, 1, 0] }, markerY: 2.2, animation: 'none',
    action: { hair: true }
  },
  {
    id: 'estante-livros', name: 'Estante', hint: 'As ideias em que acredito.', type: 'furniture', model: 'prop.bookshelf',
    position: [5.85, 0, -5.3], hitArea: { size: [1.9, 2.7, 0.7], offset: [0, 1.35, 0] }, markerY: 2.95, animation: 'none',
    action: { panel: { kicker: essence.kicker, title: essence.title, items: [{ title: essence.title.replaceAll('*', '').replace(/\.$/, ''), text: essence.lead ?? '' }, ...(essence.principles ?? [])], eyebrow: true } }
  },
  {
    id: 'fotos', name: 'Parede de fotos', hint: 'Vida real faz parte', type: 'furniture', model: 'prop.wall-photos',
    position: [-7.12, 0, -2.75], rotation: [0, Math.PI / 2, 0], hitArea: { size: [2.5, 1.1, 0.4], offset: [0, 3.05, 0] }, markerY: 3.85, animation: 'none',
    action: {
      panel: {
        ...homePanel(essence, 'A vida acontece fora das telas também', 'Além dos projetos'),
        items: [...homePanel(essence, 'A vida acontece fora das telas também', 'Além dos projetos').items, ...wallPhotos.map(([photo, title, text]) => ({ title, text, photo }))]
      }
    }
  },
  {
    id: 'toca-discos', name: 'Vitrola', hint: 'Escolher a trilha sonora da casa.', type: 'device', model: 'prop.record-player',
    position: [-6.75, 0, -2.6], rotation: [0, Math.PI / 2, 0], hitArea: { size: [1.5, 1.2, 0.8], offset: [0, 0.6, 0] }, markerY: 1.5, animation: 'none',
    action: { music: true, egg: { text: 'Essa é para as ARMYs. O surto coletivo está autorizado.', fx: 'glow', more: ['Ferrugem? Pronto, agora a sala virou uma roda de pagode.', 'Que pedrada! Aumenta esse volume.', 'A playlist oficialmente entrou no modo sexta-feira.', 'Modo autoestima ativado. Hoje eu sou meu próprio evento.'] } }
  },
  {
    id: 'abajur', name: 'Abajur', hint: 'Iluminar as ideias.', type: 'device', model: 'prop.floor-lamp',
    position: [-6.6, 0, 2.75], hitArea: { size: [0.8, 2.1, 0.8], offset: [0, 1.05, 0] }, markerY: 2.35, animation: 'none',
    action: { egg: { text: 'Pronto. Um pouco mais de clareza nunca fez mal a ninguém.', fx: 'glow' }, panel: homePanel(essence, 'Clareza antes de qualquer coisa', 'Minha filosofia de trabalho') }
  },
  {
    id: 'pole', name: 'Pole', hint: 'Um momento para mim.', type: 'furniture', model: 'prop.pole',
    position: [4.7, 0, 1.6], hitArea: { size: [1.7, 3.7, 1.7], offset: [0, 1.85, 0] }, markerY: 4.05, animation: 'none',
    action: { egg: egg('quem', 'Girar no pole'), panel: homePanel(sides, 'Delicadeza também exige força', 'Força e feminilidade') }
  },
  {
    id: 'mesa-cafe', name: 'Mesinha do café', hint: 'Vamos conversar sobre suas ideias?', type: 'furniture', model: 'prop.coffee-table',
    position: [-2.6, 0, 1], hitArea: { size: [1.7, 0.85, 1.7], offset: [0, 0.42, 0] }, markerY: 1.4, animation: 'lift',
    action: { concierge: true }
  },
  {
    id: 'cama', name: 'Cama', hint: 'Respeite o horário do cochilo.', type: 'furniture', model: 'prop.bed',
    position: [-5.75, 0, 4.4], hitArea: { size: [2.6, 0.7, 2.2], offset: [0, 0.35, 0] }, markerY: 1.75, animation: 'none',
    action: { egg: { text: 'Shhh... o departamento responsável pelos cochilos está em expediente.', fx: 'glow' }, panel: homePanel(sides, 'Minha produtividade também tem modo avião', 'Barulho e silêncio') }
  },
  {
    id: 'torre-casa', name: 'Arranhador dos gatos', hint: 'Conhecer a INZAGGI Store', type: 'furniture', model: 'prop.cat-tower',
    position: [6.3, 0, -2.2], hitArea: { size: [1.9, 2.8, 1.5], offset: [0, 1.4, 0] }, markerY: 3.2, animation: 'none',
    action: { panel: { kicker: 'O mundo dos gatinhos', title: 'Uma loja para quem entende quem realmente manda na casa.', items: [{ title: 'INZAGGI Store', text: 'A INZAGGI Store nasceu da minha paixão por gatos e do desejo de tornar a vida deles, e a nossa, mais confortável, divertida e prática.\n\nÉ um espaço pensado para quem entende que os gatos não são apenas animais de estimação. São parte da família.\n\nOu, no meu caso, proprietários do imóvel. Eu apenas pago as contas.\n\nExplore os produtos espalhados pela salinha e descubra o que temos por lá.' }], link: { label: 'Conheça a INZAGGI Store', href: '/pt/universo/inzaggi-store' }, eyebrow: true } }
  },
  {
    id: 'paloma-casa', name: 'Paloma', hint: 'Dizer oi', type: 'character', model: 'character.paloma',
    position: [0.2, 0, -1.7], rotation: [0, 0.6, 0], hitArea: { size: [0.95, 1.9, 0.95], offset: [0, 0.95, 0] }, markerY: 2.3, animation: 'none',
    action: { egg: { text: pages.quem.speech, fx: 'wave' } }
  },
  {
    id: 'gato-casa', name: 'Kukki', hint: 'Fazer carinho', type: 'cat', model: 'character.cat',
    position: [1.2, 0, 4.6], rotation: [0, 0.4, 0], hitArea: { size: [0.9, 1, 1.1], offset: [0, 0.45, 0] }, markerY: 1.15, animation: 'none',
    action: { egg: egg('quem', 'Fazer carinho no gato'), panel: catPanel('Kukki') }
  },
  {
    id: 'quebra-cabeca', name: 'Quebra-cabeça', hint: 'Vamos conectar as peças?', type: 'furniture', model: 'prop.puzzle',
    position: [0.95, 0, 1.3], hitArea: { size: [1.8, 1, 1.4], offset: [0, 0.5, 0] }, markerY: 1.5, animation: 'lift',
    action: { panel: homePanel(manner, 'Antes de montar, eu observo as peças', 'Estratégica, analítica e observadora') }
  },
  {
    id: 'ferramentas', name: 'Caixa de ferramentas', hint: 'Eu também construo.', type: 'furniture', model: 'prop.toolbox',
    position: [6.6, 0, 3], rotation: [0, 0.3, 0], hitArea: { size: [1.4, 1.2, 1.4], offset: [0, 0.6, 0.2] }, markerY: 1.5, animation: 'lift',
    action: { panel: homePanel(manner, 'Não sou apenas a pessoa das ideias', 'Da estratégia à execução') }
  },
  {
    id: 'telescopio', name: 'Telescópio', hint: 'Olhar além do óbvio.', type: 'furniture', model: 'prop.telescope',
    position: [-2.6, 0, -2.5], rotation: [0, -0.5, 0], hitArea: { size: [1.5, 2, 1], offset: [-0.2, 1, 0] }, markerY: 2.3, animation: 'lift',
    action: { panel: homePanel(manner, 'Minha pergunta favorita é: por quê?', 'Curiosidade') }
  },
  {
    id: 'atelie', name: 'Cavalete', hint: 'Criatividade além das telas.', type: 'furniture', model: 'prop.easel',
    position: [0.1, 0, -4], rotation: [0, 0.3, 0], hitArea: { size: [2, 1.9, 1.1], offset: [0.3, 0.95, 0] }, markerY: 2.1, animation: 'lift',
    action: { panel: homePanel(manner, 'Bonito, sim. Sem propósito, não', 'Criatividade', [sides, 'Quando estou longe do computador...']) }
  },
  {
    id: 'globo', name: 'Globo', hint: 'Sem fronteiras para criar.', type: 'furniture', model: 'prop.globe',
    position: [6.6, 0, -0.2], hitArea: { size: [1.3, 1.9, 1.3], offset: [0, 0.95, 0] }, markerY: 2.1, animation: 'none',
    action: { egg: { text: 'E aí, de onde vem nosso próximo projeto?', fx: 'spin' }, panel: homePanel(manner, 'Estou no Japão. Você não precisa estar', 'Atuação remota') }
  },
  // Parede das redes: um celular gigante para cada perfil.
  ...homeSocials.map(socialPhone)
];

/** Balão com a fala do objeto; o "Saiba mais" abre a resposta. */
function studioAction(id: keyof typeof socialRoom.objects): InteractionAction {
  const { line, kicker, title, text } = socialRoom.objects[id];
  return { egg: { text: line, fx: 'wiggle' }, panel: { kicker, title, eyebrow: true, items: [{ title, text }], contact: 'social' } };
}

const socialObjects: InteractiveObjectDef[] = [
  {
    id: 'cesto-posts', name: 'Cesto de posts', hint: socialRoom.objects['cesto-posts'].hint, type: 'furniture', model: 'prop.post-basket',
    position: [-4.3, 0, 3.2], rotation: [0, 0.5, 0], hitArea: { size: [1.7, 1.6, 1.8], offset: [0, 0.8, 0.2] }, markerY: 1.95, animation: 'lift',
    action: studioAction('cesto-posts')
  },
  {
    id: 'espelho-perfil', name: 'Espelho do perfil', hint: socialRoom.objects['espelho-perfil'].hint, type: 'furniture', model: 'prop.profile-mirror',
    position: [-3.9, 0, -4.1], hitArea: { size: [1.5, 2.7, 0.7], offset: [0, 1.35, 0] }, markerY: 3, animation: 'none',
    action: studioAction('espelho-perfil')
  },
  {
    id: 'bussola', name: 'Bússola', hint: socialRoom.objects['bussola'].hint, type: 'furniture', model: 'prop.compass',
    position: [-3.6, 0, -1.2], hitArea: { size: [1.4, 1.4, 1.4], offset: [0, 0.7, 0] }, markerY: 1.75, animation: 'lift',
    action: studioAction('bussola')
  },
  {
    id: 'calendario', name: 'Calendário', hint: socialRoom.objects['calendario'].hint, type: 'furniture', model: 'prop.content-calendar',
    position: [-0.8, 0, -4.7], hitArea: { size: [2.9, 2.2, 0.4], offset: [0, 2.6, 0] }, markerY: 3.95, animation: 'none',
    action: studioAction('calendario')
  },
  {
    id: 'claquete', name: 'Claquete', hint: socialRoom.objects['claquete'].hint, type: 'device', model: 'prop.clapperboard',
    position: [3.6, 0, 0.4], rotation: [0, 0.35, 0], hitArea: { size: [2.3, 1.8, 1.4], offset: [0, 0.9, 0] }, markerY: 2.1, animation: 'lift',
    action: studioAction('claquete')
  },
  {
    id: 'grafico', name: 'Painel de resultados', hint: socialRoom.objects['grafico'].hint, type: 'device', model: 'prop.results-screen',
    position: [3.4, 0, -4.55], hitArea: { size: [2.7, 3.5, 1], offset: [0, 1.75, 0.2] }, markerY: 3.75, animation: 'none',
    action: studioAction('grafico')
  },
  {
    id: 'ring-light', name: 'Ring light', hint: socialRoom.ringLight.hint, type: 'device', model: 'prop.ring-light',
    position: [5.5, 0, -1.7], rotation: [0, 0.3, 0], hitArea: { size: [1.1, 2.6, 0.8], offset: [0, 1.3, 0] }, markerY: 2.85, animation: 'none',
    action: { egg: { text: socialRoom.ringLight.line, fx: 'glow' } }
  },
  {
    id: 'caixa-som', name: socialRoom.speaker.name, hint: socialRoom.speaker.hint, type: 'device', model: 'prop.speaker',
    position: [-5.7, 0, -2.5], rotation: [0, Math.PI / 2 - 0.35, 0], hitArea: { size: [0.9, 1.5, 0.8], offset: [0, 0.75, 0] }, markerY: 1.75, animation: 'none',
    action: { music: true, egg: { text: socialRoom.speaker.lines[0], fx: 'glow', more: socialRoom.speaker.lines.slice(1) } }
  },
  {
    id: 'mesa-social', name: 'Mesa de conversa', hint: socialRoom.table.hint, type: 'furniture', model: 'prop.talk-table',
    position: [-0.5, 0, 1.5], hitArea: { size: [1.5, 1, 1.5], offset: [0, 0.5, 0] }, markerY: 1.6, animation: 'none',
    action: { egg: { text: socialRoom.table.line, fx: 'glow' }, panel: { kicker: socialRoom.table.kicker, title: socialRoom.table.title, eyebrow: true, items: socialRoom.table.items, contact: 'social' } }
  },
  {
    id: 'paloma-social', name: 'Paloma', hint: 'Dizer oi', type: 'character', model: 'character.paloma',
    position: [0.6, 0, -2.3], rotation: [0, 0.6, 0], hitArea: { size: [0.95, 1.9, 0.95], offset: [0, 0.95, 0] }, markerY: 2.3, animation: 'none',
    action: { egg: { text: socialRoom.welcome, fx: 'wave', more: [socialRoom.opinion] } }
  },
  {
    id: 'gato-social', name: socialRoom.cat.name, hint: socialRoom.cat.hint, type: 'cat', model: 'character.cat',
    position: [1.7, 0, 3.5], rotation: [0, 0.4, 0], hitArea: { size: [0.9, 1, 1.1], offset: [0, 0.45, 0] }, markerY: 1.15, animation: 'none',
    action: { egg: { text: socialRoom.cat.line, fx: 'hop' } }
  }
];

const pokerObjects: InteractiveObjectDef[] = [
  {
    id: 'tela-canal', name: 'Tela do canal', hint: 'O canal no YouTube', type: 'device', model: 'prop.channel-screen',
    position: [-2.7, 0, -4.7], hitArea: { size: [3.5, 3.6, 0.9], offset: [0, 1.85, 0.2] }, markerY: 3.95, animation: 'none',
    action: { panel: { kicker: pages.pokercat.hero.kicker, title: pages.pokercat.hero.title, items: [{ title: pages.pokercat.hero.title, text: pages.pokercat.hero.text }], link: pokerLink } }
  },
  {
    id: 'lousa', name: 'Lousa', hint: 'Aprenda a jogar', type: 'furniture', model: 'prop.lesson-board',
    position: [1.4, 0, -4.72], hitArea: { size: [2.7, 2, 0.4], offset: [0, 2.6, 0] }, markerY: 3.8, animation: 'none',
    action: { panel: { ...textPanel(channel, 'Aprenda a jogar'), link: pokerLink } }
  },
  {
    id: 'stickers', name: 'Mural de stickers', hint: 'Produto digital em preparação', type: 'furniture', model: 'prop.sticker-board',
    position: [4.6, 0, -4.7], hitArea: { size: [2.1, 3.6, 0.9], offset: [0, 1.8, 0.2] }, markerY: 3.85, animation: 'none',
    action: { panel: { ...textPanel(pokerShop, 'Stickers do gato All-in'), link: pokerLink } }
  },
  {
    id: 'guia-basico', name: 'Guia gigante', hint: 'Produto digital em preparação', type: 'furniture', model: 'prop.beginner-guide',
    position: [4.8, 0, -1.7], rotation: [0, 0.45, 0], hitArea: { size: [1.2, 1.85, 1.1], offset: [0, 0.92, 0] }, markerY: 2.15, animation: 'lift',
    action: { panel: { ...textPanel(pokerShop, 'Aprenda a jogar: o básico'), link: pokerLink } }
  },
  {
    id: 'podcast', name: 'Mesa do podcast', hint: 'Quem senta na poltrona?', type: 'furniture', model: 'prop.podcast-desk',
    position: [-2.5, 0, 1.5], hitArea: { size: [2.8, 1.25, 1.8], offset: [0.5, 0.6, 0] }, markerY: 1.65, animation: 'none',
    action: { panel: { ...textPanel(channel, 'Podcast com convidados'), link: pokerLink } }
  },
  {
    id: 'pokercat', name: 'All-in', hint: 'Falar com o apresentador', type: 'cat', model: 'character.pokercat',
    position: [-2.9, 0, -0.6], rotation: [0, 0.5, 0], hitArea: { size: [1.45, 1.9, 1.1], offset: [0, 1.05, 0] }, markerY: 2.35, animation: 'none',
    action: { egg: { text: pages.pokercat.speech, fx: 'hop' } }
  },
  {
    id: 'mesa-poker', name: 'Mesa de poker', hint: 'Comentários da mesa', type: 'furniture', model: 'prop.poker-table',
    position: [3.1, 0, 1.9], hitArea: { size: [2.8, 1.1, 2], offset: [0, 0.55, 0.1] }, markerY: 1.6, animation: 'none',
    action: { panel: { ...textPanel(channel, 'Comentários da mesa'), link: pokerLink } }
  },
  {
    id: 'reviews', name: 'Estante de reviews', hint: 'O que o gato testou?', type: 'furniture', model: 'prop.review-shelf',
    position: [-5.85, 0, -1.8], rotation: [0, Math.PI / 2, 0], hitArea: { size: [2, 2.5, 0.8], offset: [0, 1.25, 0] }, markerY: 2.8, animation: 'none',
    action: { panel: { ...textPanel(channel, 'Reviews'), link: pokerLink } }
  },
  {
    id: 'fichas', name: 'Fichas gigantes', hint: 'Embaralhar', type: 'furniture', model: 'prop.chip-stack',
    position: [-4.9, 0, 3.7], hitArea: { size: [1.7, 0.9, 1.4], offset: [0.2, 0.4, 0.1] }, markerY: 1.1, animation: 'none',
    action: { egg: { text: 'Tudo no centro. Era blefe.', fx: 'wiggle' } }
  }
];

const ugcObjects: InteractiveObjectDef[] = [
  {
    id: 'penteadeira', name: 'Penteadeira', hint: 'Beleza e maquiagem', type: 'furniture', model: 'prop.vanity',
    position: [-3.9, 0, -4.3], hitArea: { size: [2.4, 2.6, 1.5], offset: [0, 1.3, 0.2] }, markerY: 2.85, animation: 'none',
    action: { panel: ugcArea('Beleza e maquiagem', 'Antes e depois') }
  },
  {
    id: 'skincare', name: 'Bancada de skincare', hint: 'Pele de verdade', type: 'furniture', model: 'prop.skincare-counter',
    position: [4, 0, -4.3], hitArea: { size: [2.4, 2.8, 1], offset: [0, 1.4, 0] }, markerY: 3.1, animation: 'none',
    action: { panel: ugcArea('Skincare', 'Tutorial e rotina') }
  },
  {
    id: 'arara', name: 'Arara de roupas', hint: 'Qual look vai pro vídeo?', type: 'furniture', model: 'prop.clothes-rack',
    position: [-5.4, 0, -1.3], rotation: [0, Math.PI / 2, 0], hitArea: { size: [2.3, 2.1, 0.8], offset: [0, 1.05, 0] }, markerY: 2.4, animation: 'none',
    action: { panel: ugcArea('Moda e roupas', 'Try-on e unboxing') }
  },
  {
    id: 'bancada-tech', name: 'Bancada de tech', hint: 'O que isso resolve?', type: 'device', model: 'prop.tech-desk',
    position: [-5.4, 0, 2.1], rotation: [0, Math.PI / 2, 0], hitArea: { size: [2.4, 1.9, 1], offset: [0, 0.95, 0] }, markerY: 2.2, animation: 'none',
    action: { panel: ugcArea('Tech e gadgets', 'Review e primeira impressão') }
  },
  {
    id: 'telas-ugc', name: 'Telas do portfólio', hint: 'Os primeiros vídeos', type: 'device', model: 'prop.video-wall',
    position: [0.6, 0, -4.72], hitArea: { size: [3.3, 1.9, 0.4], offset: [0, 2.38, 0] }, markerY: 3.6, animation: 'none',
    action: { panel: { kicker: ugcPortfolio.kicker, title: ugcPortfolio.title, items: ugcPortfolio.frames ?? [], contact: 'ugc' } }
  },
  {
    id: 'caixa-produto', name: 'Caixa do produto', hint: 'O que a sua marca recebe', type: 'furniture', model: 'prop.product-box',
    position: [2.4, 0, 0.6], rotation: [0, 0.3, 0], hitArea: { size: [1.9, 1.6, 1.9], offset: [0, 0.8, 0] }, markerY: 1.95, animation: 'lift',
    action: { panel: { kicker: ugcFormats.kicker, title: ugcFormats.title, items: ugcFormats.services ?? [], contact: 'ugc' } }
  },
  {
    id: 'passo-a-passo', name: 'Passo a passo', hint: 'Como funciona', type: 'furniture', model: 'prop.shot-board',
    position: [5.4, 0, -1.3], rotation: [0, 0.2, 0], hitArea: { size: [1.6, 2.3, 0.7], offset: [0, 1.15, 0] }, markerY: 2.55, animation: 'none',
    action: { panel: { kicker: ugcSteps.kicker, title: 'Como funciona', items: ugcSteps.steps ?? [], contact: 'ugc' } }
  },
  {
    id: 'camera-ugc', name: 'Câmera', hint: 'Tirar uma foto', type: 'device', model: 'prop.studio-camera',
    position: [3.9, 0, 3.3], rotation: [0, -2.6, 0], hitArea: { size: [0.9, 1.8, 0.9], offset: [0, 0.9, 0] }, markerY: 2, animation: 'none',
    action: { egg: egg('ugc', 'Tirar uma foto') }
  },
  {
    id: 'mesa-ugc', name: 'Mesa de conversa', hint: 'Falar sobre o meu produto', type: 'furniture', model: 'prop.talk-table',
    position: [-1.6, 0, 2.2], hitArea: { size: [1.5, 1, 1.5], offset: [0, 0.5, 0] }, markerY: 1.6, animation: 'none',
    action: { contact: 'ugc' }
  },
  {
    id: 'paloma-ugc', name: 'Paloma', hint: 'Dizer oi', type: 'character', model: 'character.paloma',
    position: [-0.3, 0, -1.6], rotation: [0, 0.6, 0], hitArea: { size: [0.95, 1.9, 0.95], offset: [0, 0.95, 0] }, markerY: 2.3, animation: 'none',
    action: { egg: { text: pages.ugc.speech, fx: 'wave' } }
  },
  {
    id: 'gato-ugc', name: 'Modelo de quatro patas', hint: 'Fazer carinho', type: 'cat', model: 'character.cat',
    position: [1, 0, 4], rotation: [0, 0.4, 0], hitArea: { size: [0.9, 1, 1.1], offset: [0, 0.45, 0] }, markerY: 1.15, animation: 'none',
    action: { egg: egg('ugc', 'Fazer carinho no gato') }
  }
];

const kukkiObjects: InteractiveObjectDef[] = [
  {
    id: 'mural-adesivos', name: 'Mural de adesivos', hint: 'Adesivos', type: 'furniture', model: 'prop.sticker-mural',
    position: [-3.4, 0, -4.72], hitArea: { size: [3.1, 2.1, 0.5], offset: [0, 2.55, 0] }, markerY: 3.85, animation: 'none',
    action: { panel: textPanel(kukkiShelves, 'Adesivos') }
  },
  {
    id: 'album', name: 'Álbum gigante', hint: 'Álbuns de adesivos', type: 'furniture', model: 'prop.sticker-album',
    position: [-1.9, 0, 2], hitArea: { size: [2, 1.4, 1.3], offset: [0, 0.7, 0] }, markerY: 1.75, animation: 'lift',
    action: { panel: textPanel(kukkiShelves, 'Álbuns de adesivos') }
  },
  {
    id: 'journaling', name: 'Mesa de journaling', hint: 'Cadernos e planners', type: 'furniture', model: 'prop.journal-table',
    position: [2.5, 0, 1.6], hitArea: { size: [2, 1.2, 1.6], offset: [0, 0.6, 0.2] }, markerY: 1.6, animation: 'none',
    action: { panel: textPanel(kukkiShelves, 'Cadernos e planners') }
  },
  {
    id: 'pote-canetas', name: 'Pote de canetas', hint: 'Canetas e escrita', type: 'furniture', model: 'prop.pen-pot',
    position: [-5.1, 0, -1.7], rotation: [0, 0.7, 0], hitArea: { size: [1.4, 2.2, 1.4], offset: [0, 1.1, 0] }, markerY: 2.55, animation: 'lift',
    action: { panel: textPanel(kukkiShelves, 'Canetas e escrita') }
  },
  {
    id: 'sensorial', name: 'Montinho macio', hint: 'Papelaria sensorial', type: 'furniture', model: 'prop.squishies',
    position: [-4.7, 0, 2.6], rotation: [0, 0.6, 0], hitArea: { size: [2, 1.4, 2], offset: [0, 0.7, 0] }, markerY: 1.7, animation: 'lift',
    action: { panel: textPanel(kukkiShelves, 'Papelaria sensorial') }
  },
  {
    id: 'fitas', name: 'Estante de fitas', hint: 'Fitas e decoração', type: 'furniture', model: 'prop.washi-shelf',
    position: [0.4, 0, -4.4], hitArea: { size: [2.2, 2.5, 0.8], offset: [0, 1.25, 0] }, markerY: 2.9, animation: 'none',
    action: { panel: textPanel(kukkiShelves, 'Fitas e decoração') }
  },
  {
    id: 'mesa-kawaii', name: 'Cantinho da mesa', hint: 'Mesa e organização', type: 'furniture', model: 'prop.desk-set',
    position: [5.3, 0, 0.3], hitArea: { size: [1.7, 1.6, 0.9], offset: [0, 0.8, 0] }, markerY: 1.95, animation: 'none',
    action: { panel: textPanel(kukkiShelves, 'Mesa e organização') }
  },
  {
    id: 'balcao-kukki', name: 'Balcão', hint: 'O que é a Kukki Paper?', type: 'furniture', model: 'prop.kukki-counter',
    position: [3.9, 0, -2.8], hitArea: { size: [2.7, 1.5, 0.9], offset: [0, 0.75, 0] }, markerY: 1.95, animation: 'none',
    action: { panel: { kicker: pages.kukki.hero.kicker, title: 'Kukki Paper', items: [{ title: 'Kukki Paper', text: pages.kukki.hero.text }, ...(kukkiBrand.principles ?? [])] } }
  },
  {
    id: 'mascote-kukki', name: 'Mascote', hint: 'Fazer carinho', type: 'cat', model: 'character.kukki',
    position: [-1.4, 0, -1.8], rotation: [0, 0.5, 0], hitArea: { size: [1.2, 1.9, 1.1], offset: [0, 0.95, 0] }, markerY: 2.2, animation: 'none',
    action: { egg: { text: 'Miau! Cuidado, eu colo adesivo em tudo.', fx: 'hop' } }
  },
  {
    id: 'paloma-kukki', name: 'Paloma', hint: 'Dizer oi', type: 'character', model: 'character.paloma',
    position: [3.9, 0, -3.75], hitArea: { size: [0.95, 1.9, 0.6], offset: [0, 0.95, 0] }, markerY: 2.3, animation: 'none',
    action: { egg: { text: pages.kukki.speech, fx: 'wave' } }
  }
];

export const sceneObjects: Record<SceneId, InteractiveObjectDef[]> = { city: cityObjects, quem: quemObjects, social: socialObjects, pokercat: pokerObjects, ugc: ugcObjects, kukki: kukkiObjects, sites: sitesObjects, inzaggi: inzaggiObjects };

export function objectDef(scene: SceneId, id: string): InteractiveObjectDef {
  const found = sceneObjects[scene].find((item) => item.id === id);
  if (!found) throw new Error(`Objeto "${id}" não existe na cena ${scene}`);
  return found;
}
