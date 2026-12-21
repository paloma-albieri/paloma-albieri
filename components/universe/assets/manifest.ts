import type { Vec3 } from '@/lib/universe/types';

export type AssetState = 'blockout' | 'in-production' | 'review' | 'final';

export interface AssetEntry {
  id: string;
  label: string;
  state: AssetState;
  /** Caminho do GLB em /public. null = usa o blockout por código. */
  src: string | null;
  version: string;
  origin: string;
  license: string;
  /** Envelope em metros [largura x, altura y, profundidade z]. */
  dimensions: Vec3;
  /** Orçamento de triângulos do GLB final. */
  triangleBudget: number;
  clips?: string[];
  /** Nós obrigatórios no GLB (ver docs/universo-3d/ASSETS.md). */
  nodes?: string[];
}

const own = { version: '0.1.0', origin: 'Código próprio (PartBuilder)', license: 'Propriedade de Paloma Albieri', src: null, state: 'blockout' as const };
const people = ['Idle', 'Walk', 'Run', 'Sit', 'Interact', 'Wave'];

export const assetManifest: readonly AssetEntry[] = [
  { ...own, id: 'building.sites', label: 'Prédio Sites e Sistemas', dimensions: [8.6, 9, 7], triangleBudget: 40000, nodes: ['ENTRY_door', 'COL_main'] },
  { ...own, id: 'building.reception', label: 'Recepção central (pavilhão aberto)', dimensions: [3.9, 3.7, 2.6], triangleBudget: 12000, nodes: ['INTERACT_main', 'COL_main'] },
  { ...own, id: 'prop.diagnostic-board', label: 'Painel do diagnóstico', dimensions: [1.7, 1.9, 0.4], triangleBudget: 1200, nodes: ['INTERACT_main'] },
  { ...own, id: 'room.sites', label: 'Sala do Digital Lab (paredes, piso, janela)', dimensions: [11.5, 4.6, 9.5], triangleBudget: 30000, nodes: ['WALK_floor', 'COL_walls'] },
  { ...own, id: 'building.inzaggi', label: 'Prédio INZAGGI Store', dimensions: [6.8, 5.6, 5.8], triangleBudget: 30000, nodes: ['ENTRY_door', 'COL_main'] },
  { ...own, id: 'room.inzaggi', label: 'Sala da INZAGGI Store (paredes, piso, janela)', dimensions: [11.5, 4.6, 9.5], triangleBudget: 30000, nodes: ['WALK_floor', 'COL_walls'] },
  { ...own, id: 'prop.cat-tower', label: 'Torre para gatos', dimensions: [1.7, 2.6, 1.3], triangleBudget: 6000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.cat-backpack', label: 'Mochila transportadora com expositor', dimensions: [1.35, 1.9, 1.1], triangleBudget: 5000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.cat-feeder', label: 'Comedouro de bambu com expositor', dimensions: [1.7, 1.3, 1.1], triangleBudget: 5000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.cat-paw-bed', label: 'Cama arranhador patinha', dimensions: [2, 0.4, 2], triangleBudget: 4000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.cat-toy', label: 'Brinquedo 5 em 1', dimensions: [1.1, 1.5, 1], triangleBudget: 3000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.cat-sleeping-bag', label: 'Caminha saco de dormir', dimensions: [1.7, 1.3, 1.9], triangleBudget: 5000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.shop-counter', label: 'Balcão da loja', dimensions: [2.5, 1.6, 0.9], triangleBudget: 5000, nodes: ['INTERACT_main'] },
  { ...own, id: 'city.plaza', label: 'Praça, ruas, calçadas e jardins', dimensions: [30, 1, 30], triangleBudget: 40000, nodes: ['WALK_plaza', 'WALK_sidewalk'] },
  { ...own, id: 'prop.fountain', label: 'Fonte central', dimensions: [3.6, 2.2, 3.6], triangleBudget: 6000 },
  { ...own, id: 'prop.tree', label: 'Árvore da praça', dimensions: [2.6, 3.8, 2.6], triangleBudget: 2500 },
  { ...own, id: 'prop.cherry', label: 'Cerejeira', dimensions: [3, 3.8, 3], triangleBudget: 2500 },
  { ...own, id: 'prop.lamp', label: 'Poste de luz', dimensions: [0.6, 3.1, 0.6], triangleBudget: 800 },
  { ...own, id: 'prop.bench', label: 'Banco', dimensions: [1.9, 0.95, 0.7], triangleBudget: 1200 },
  { ...own, id: 'prop.signpost', label: 'Placa dos endereços', dimensions: [1.8, 3.4, 0.5], triangleBudget: 1500, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.coffee-cart', label: 'Carrinho de café', dimensions: [2.5, 2.7, 1.8], triangleBudget: 5000 },
  { ...own, id: 'prop.dev-desk', label: 'Mesa com computadores', dimensions: [3.4, 2.1, 1.3], triangleBudget: 8000, nodes: ['INTERACT_main', 'SCREEN_left', 'SCREEN_right'] },
  { ...own, id: 'prop.server-rack', label: 'Servidor', dimensions: [1.2, 2.8, 1.1], triangleBudget: 4000, nodes: ['INTERACT_main', 'LED_group'] },
  { ...own, id: 'prop.wall-screen', label: 'Telão de projetos', dimensions: [3.5, 2, 0.2], triangleBudget: 800, nodes: ['INTERACT_main', 'SCREEN_main'] },
  { ...own, id: 'prop.whiteboard', label: 'Quadro de planejamento', dimensions: [2.8, 1.8, 0.2], triangleBudget: 1500, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.meeting-table', label: 'Mesa de reuniões com cadeiras', dimensions: [2.9, 1.2, 2.9], triangleBudget: 8000, nodes: ['INTERACT_main'] },
  { ...own, id: 'character.paloma', label: 'Avatar da Paloma', dimensions: [0.9, 1.8, 0.7], triangleBudget: 12000, clips: people },
  { ...own, id: 'character.npc', label: 'NPC base (com variações de cor)', dimensions: [0.9, 1.75, 0.7], triangleBudget: 9000, clips: people },
  { ...own, id: 'character.robot', label: 'Robozinho de IA', dimensions: [1, 1.7, 0.9], triangleBudget: 7000, clips: ['Idle', 'Wave'] },
  { ...own, id: 'character.cat', label: 'Gato (com variações de pelagem)', dimensions: [0.45, 0.7, 0.95], triangleBudget: 5000, clips: ['Idle', 'Walk', 'Sit', 'Sleep'] }
];

export function asset(id: string): AssetEntry {
  const entry = assetManifest.find((item) => item.id === id);
  if (!entry) throw new Error(`Asset "${id}" fora do manifesto`);
  return entry;
}
