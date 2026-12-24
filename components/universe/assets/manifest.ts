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
  { ...own, id: 'building.quem', label: 'Casinha da Paloma', dimensions: [5.4, 5.4, 5.6], triangleBudget: 28000, nodes: ['ENTRY_door', 'COL_main'] },
  { ...own, id: 'room.quem', label: 'Sala da casinha (paredes, piso, janela redonda)', dimensions: [15, 4.6, 11.9], triangleBudget: 30000, nodes: ['WALK_floor', 'COL_walls'] },
  { ...own, id: 'prop.fridge', label: 'Geladeira retrô', dimensions: [1.2, 2.3, 1], triangleBudget: 4000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.pole', label: 'Barra de pole com base e fita', dimensions: [2.4, 3.8, 2.4], triangleBudget: 3000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.address-board', label: 'Mural dos endereços', dimensions: [2.7, 1.9, 0.15], triangleBudget: 1200, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.bookshelf', label: 'Estante de livros', dimensions: [1.9, 2.7, 0.5], triangleBudget: 6000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.coffee-table', label: 'Mesinha do café com almofadas', dimensions: [2.4, 0.8, 2.4], triangleBudget: 5000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.coffee-maker', label: 'Cafeteira com xícaras', dimensions: [1.2, 0.9, 0.5], triangleBudget: 3000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.sweets', label: 'Bolo e docinhos', dimensions: [1.1, 0.5, 0.7], triangleBudget: 3000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.work-desk', label: 'Mesa de trabalho com cadeira', dimensions: [2.2, 1.9, 1.7], triangleBudget: 6000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.key-rack', label: 'Porta-chaves', dimensions: [1.7, 0.8, 0.15], triangleBudget: 2000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.mirror', label: 'Espelho de corpo inteiro', dimensions: [0.9, 1.75, 0.4], triangleBudget: 1500, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.wall-photos', label: 'Quadrinhos da parede', dimensions: [2.4, 1.8, 0.1], triangleBudget: 2500, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.record-player', label: 'Vitrola com móvel', dimensions: [1.4, 1.2, 0.6], triangleBudget: 4000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.floor-lamp', label: 'Abajur', dimensions: [0.7, 2, 0.7], triangleBudget: 1200, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.bed', label: 'Cama com manta', dimensions: [2.6, 1.3, 2.2], triangleBudget: 5000, nodes: ['INTERACT_main'] },
  { ...own, id: 'building.social', label: 'Estúdio de Social Media', dimensions: [6.3, 5.9, 5.8], triangleBudget: 12000, nodes: ['INTERACT_main'] },
  { ...own, id: 'room.social', label: 'Sala do Social Media', dimensions: [13, 4.6, 10.3], triangleBudget: 12000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.puzzle', label: 'Mesa com quebra-cabeça', dimensions: [1.8, 0.9, 1.4], triangleBudget: 3000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.toolbox', label: 'Caixa de ferramentas', dimensions: [1.2, 1.1, 1.3], triangleBudget: 3000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.telescope', label: 'Telescópio', dimensions: [1.5, 1.9, 0.8], triangleBudget: 2500, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.easel', label: 'Cavalete com tintas', dimensions: [1.9, 1.8, 1], triangleBudget: 3000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.globe', label: 'Globo de chão', dimensions: [1.3, 1.85, 1.3], triangleBudget: 4000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.social-phone', label: 'Celular de parede', dimensions: [1.4, 2.3, 0.15], triangleBudget: 1500, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.post-basket', label: 'Cesto furado com posts e moedas', dimensions: [1.7, 1.5, 1.9], triangleBudget: 3500, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.profile-mirror', label: 'Espelho em forma de celular', dimensions: [1.4, 2.65, 0.6], triangleBudget: 2000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.compass', label: 'Bússola em pedestal', dimensions: [1.35, 1.2, 1.35], triangleBudget: 3000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.content-calendar', label: 'Calendário de conteúdo', dimensions: [2.9, 2.1, 0.15], triangleBudget: 2500, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.clapperboard', label: 'Claquete e câmera', dimensions: [2.3, 1.75, 1.4], triangleBudget: 4000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.results-screen', label: 'Painel de resultados', dimensions: [2.7, 3.45, 0.8], triangleBudget: 2500, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.speaker', label: 'Caixa de som', dimensions: [0.8, 1.4, 0.6], triangleBudget: 2000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.ring-light', label: 'Ring light', dimensions: [1.1, 2.6, 0.6], triangleBudget: 2000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.talk-table', label: 'Mesa de conversa com poltronas', dimensions: [2.3, 1, 2.3], triangleBudget: 5000, nodes: ['INTERACT_main'] },
  { ...own, id: 'building.pokercat', label: 'Estúdio do PokerCat', dimensions: [6.4, 5.7, 5.8], triangleBudget: 12000, nodes: ['INTERACT_main'] },
  { ...own, id: 'room.pokercat', label: 'Sala do PokerCat', dimensions: [13, 4.6, 10.3], triangleBudget: 12000, nodes: ['INTERACT_main'] },
  { ...own, id: 'character.pokercat', label: 'PokerCat sentado', dimensions: [1.45, 2, 1.1], triangleBudget: 9000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.channel-screen', label: 'Tela do canal', dimensions: [3.5, 3.7, 0.7], triangleBudget: 2500, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.lesson-board', label: 'Lousa de aula', dimensions: [2.7, 1.9, 0.2], triangleBudget: 1500, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.sticker-board', label: 'Mural de stickers', dimensions: [2.1, 3.6, 0.7], triangleBudget: 2000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.beginner-guide', label: 'Livro no pedestal', dimensions: [1.15, 1.8, 1.15], triangleBudget: 2500, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.podcast-desk', label: 'Mesa de podcast', dimensions: [2.7, 1.3, 1.7], triangleBudget: 5000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.poker-table', label: 'Mesa de feltro com banquetas', dimensions: [3.2, 1.05, 2.4], triangleBudget: 7000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.review-shelf', label: 'Estante de reviews', dimensions: [2, 2.5, 0.6], triangleBudget: 4000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.chip-stack', label: 'Fichas gigantes', dimensions: [1.8, 0.65, 1.4], triangleBudget: 3000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.ducks', label: 'Família de patos', dimensions: [1.2, 0.6, 2.2], triangleBudget: 3000, nodes: ['INTERACT_main'] },
  { ...own, id: 'building.ugc', label: 'Estúdio de UGC', dimensions: [6.1, 5.3, 5.4], triangleBudget: 12000, nodes: ['INTERACT_main'] },
  { ...own, id: 'room.ugc', label: 'Sala de UGC', dimensions: [13, 4.6, 10.3], triangleBudget: 12000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.vanity', label: 'Penteadeira iluminada', dimensions: [2.3, 2.5, 1.6], triangleBudget: 6000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.skincare-counter', label: 'Bancada de skincare', dimensions: [2.4, 2.9, 0.95], triangleBudget: 6000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.clothes-rack', label: 'Arara de roupas', dimensions: [2.2, 2.1, 0.7], triangleBudget: 4000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.tech-desk', label: 'Bancada de tech', dimensions: [2.3, 1.9, 0.95], triangleBudget: 5000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.video-wall', label: 'Três telas verticais', dimensions: [3.2, 1.9, 0.15], triangleBudget: 2000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.product-box', label: 'Caixa de produto aberta', dimensions: [2, 1.5, 2], triangleBudget: 4000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.shot-board', label: 'Cavalete do passo a passo', dimensions: [1.6, 2.2, 0.7], triangleBudget: 1500, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.studio-camera', label: 'Câmera no tripé', dimensions: [0.8, 1.7, 0.8], triangleBudget: 2500, nodes: ['INTERACT_main'] },
  { ...own, id: 'building.kukki', label: 'Kukki Paper', dimensions: [6.1, 6.8, 5.6], triangleBudget: 15000, nodes: ['INTERACT_main'] },
  { ...own, id: 'room.kukki', label: 'Sala da Kukki Paper', dimensions: [13, 4.6, 10.3], triangleBudget: 12000, nodes: ['INTERACT_main'] },
  { ...own, id: 'character.kukki', label: 'Mascote da Kukki Paper', dimensions: [1.3, 1.9, 1], triangleBudget: 9000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.sticker-mural', label: 'Mural de adesivos em relevo', dimensions: [3.1, 2.1, 0.25], triangleBudget: 9000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.sticker-album', label: 'Álbum gigante aberto', dimensions: [2, 1.35, 1.2], triangleBudget: 5000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.journal-table', label: 'Mesa de journaling', dimensions: [2, 1.2, 1.9], triangleBudget: 4000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.pen-pot', label: 'Pote gigante de canetas', dimensions: [1.4, 2.4, 1.3], triangleBudget: 5000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.squishies', label: 'Formas macias', dimensions: [2.1, 1.4, 2.1], triangleBudget: 7000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.washi-shelf', label: 'Estante de fitas', dimensions: [2.2, 2.5, 0.65], triangleBudget: 9000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.desk-set', label: 'Cantinho de mesa', dimensions: [1.7, 1.6, 0.85], triangleBudget: 5000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.kukki-counter', label: 'Balcão da Kukki Paper', dimensions: [2.75, 1.7, 0.95], triangleBudget: 6000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.story-album', label: 'Álbum de fotos no suporte', dimensions: [1.5, 1.4, 1], triangleBudget: 3000, nodes: ['INTERACT_main'] },
  { ...own, id: 'prop.suitcase', label: 'Mala com chapéu e óculos', dimensions: [1, 1.3, 0.7], triangleBudget: 3000, nodes: ['INTERACT_main'] },
  { ...own, id: 'city.plaza', label: 'Praça, ruas, calçadas e jardins', dimensions: [48, 1, 48], triangleBudget: 40000, nodes: ['WALK_plaza', 'WALK_sidewalk'] },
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
