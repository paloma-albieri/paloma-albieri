import type { ServiceId } from '@/lib/content/services';
import type { PhotoId } from './photos';

export type Vec3 = [number, number, number];

export type EstablishmentKey = 'quem' | 'social' | 'sites' | 'ugc' | 'inzaggi' | 'kukki' | 'pokercat';
export type ContactTopic = 'social' | 'sites' | 'agente' | 'assessoria' | 'ugc' | 'geral';
export type SceneId = 'city' | 'quem' | 'social' | 'sites' | 'inzaggi' | 'pokercat' | 'ugc' | 'kukki';

export interface Establishment {
  key: EstablishmentKey;
  number: string;
  slug: string;
  name: string;
  tag: string;
  description: string;
  /** Status do conteúdo, igual ao protótipo. */
  status: 'open' | 'construction';
  accent: string;
  contact: ContactTopic;
  /** Cena interna 3D. null = o endereço abre apenas em HTML por enquanto. */
  scene: Exclude<SceneId, 'city'> | null;
}

export interface TitledText { title: string; text: string; photo?: PhotoId }

export interface ContentSection {
  kicker: string;
  title: string;
  lead?: string;
  stepsTitle?: string;
  services?: TitledText[];
  principles?: TitledText[];
  steps?: TitledText[];
  frames?: TitledText[];
  chips?: string[];
  products?: boolean;
}

export type EggFx = 'wiggle' | 'hop' | 'wave' | 'glow' | 'spin' | 'flash';

export interface PageContent {
  roomSign: string;
  speech: string;
  hero: { kicker: string; title: string; text: string };
  sections: ContentSection[];
  /** `links`: canais de contato da chamada final, quando a página oferece mais de um. */
  cta: { kicker: string; title: string; text: string; links?: { label: string; href: string }[] };
  eggs: { label: string; text: string; fx: EggFx }[];
}

export interface Product { id: string; name: string; price: string; url: string }

export interface PanelContent {
  kicker: string;
  title: string;
  items: TitledText[];
  contact?: ContactTopic;
  link?: { label: string; href: string };
  /** Mostra `kicker` como linha acima do título (pop-ups da casa da Paloma). */
  eyebrow?: boolean;
  /** Fala do objeto, quando a interação também dispara um easter egg. */
  quote?: string;
}

/** Tudo o que pode acontecer ao clicar. Os campos podem ser combinados. */
export interface InteractionAction {
  /** `more`: outras falas, uma a cada clique, em rodízio. */
  egg?: { text: string; fx: EggFx; more?: string[] };
  panel?: PanelContent;
  /** Liga a vitrola da casa. */
  music?: true;
  directory?: true;
  /** Espelho: escolher a fase do cabelo da Paloma. */
  hair?: true;
  contact?: ContactTopic;
  /** Serviço oficial do catálogo (lib/content/services). */
  service?: ServiceId;
  concierge?: true;
  /** ID de um produto da INZAGGI Store. */
  product?: string;
  enter?: EstablishmentKey;
}

export interface InteractiveObjectDef {
  id: string;
  name: string;
  hint: string;
  type: 'building' | 'furniture' | 'device' | 'character' | 'cat';
  /** ID no manifesto de assets. */
  model: string;
  position: Vec3;
  rotation?: Vec3;
  scale?: number;
  /** Caixa de clique, no espaço local do objeto. */
  hitArea: { size: Vec3; offset: Vec3 };
  /** Altura do marcador flutuante, no espaço local. */
  markerY: number;
  animation?: 'lift' | 'none';
  action: InteractionAction;
}

/** Obstáculo alinhado aos eixos, em planta (x, z). */
export interface Obstacle { id: string; x: number; z: number; w: number; d: number }
export type Point2 = [x: number, z: number];
