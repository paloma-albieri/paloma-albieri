import { receptionCopy } from '@/lib/content/concierge';
import { serviceSummary } from '@/lib/content/services';
import { egg, pages, products } from './content';
import type { InteractiveObjectDef, SceneId } from './types';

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
    position: [-5, 0, -5.2], hitArea: { size: [8.6, 7.4, 7], offset: [0, 3.7, 0] }, markerY: 9.2, animation: 'none',
    action: { enter: 'sites' }
  },
  {
    id: 'predio-inzaggi', name: 'INZAGGI Store', hint: 'Entrar', type: 'building', model: 'building.inzaggi',
    position: [5.2, 0, -9.3], hitArea: { size: [6.8, 5, 5.4], offset: [0, 2.5, 0] }, markerY: 6, animation: 'none',
    action: { enter: 'inzaggi' }
  },
  {
    id: 'recepcao', name: receptionCopy.pt.name, hint: receptionCopy.pt.hint, type: 'building', model: 'building.reception',
    position: [3.2, 0, -2.6], hitArea: { size: [3.9, 3.5, 2.6], offset: [0, 1.75, 0] }, markerY: 4, animation: 'none',
    action: { concierge: true }
  },
  {
    id: 'mapa-diagnostico', name: 'Painel do diagnóstico', hint: serviceSummary('diagnostico', 'pt').title, type: 'furniture', model: 'prop.diagnostic-board',
    position: [0.2, 0, -0.9], hitArea: { size: [1.7, 2, 0.6], offset: [0, 1, 0] }, markerY: 2.35, animation: 'lift',
    action: { service: 'diagnostico' }
  },
  {
    id: 'placa-enderecos', name: 'Placa dos endereços', hint: 'Ver todos os endereços', type: 'furniture', model: 'prop.signpost',
    position: [7.6, 0, -2.6], hitArea: { size: [2, 3.4, 2], offset: [0, 1.7, 0] }, markerY: 3.9, animation: 'lift',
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

export const sceneObjects: Record<SceneId, InteractiveObjectDef[]> = { city: cityObjects, sites: sitesObjects, inzaggi: inzaggiObjects };

export function objectDef(scene: SceneId, id: string): InteractiveObjectDef {
  const found = sceneObjects[scene].find((item) => item.id === id);
  if (!found) throw new Error(`Objeto "${id}" não existe na cena ${scene}`);
  return found;
}
