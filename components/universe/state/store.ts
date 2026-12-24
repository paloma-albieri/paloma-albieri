import { create } from 'zustand';
import type { ServiceId } from '@/lib/content/services';
import type { HairId } from '@/lib/universe/hair';
import type { ContactTopic, EggFx, EstablishmentKey, InteractiveObjectDef, PanelContent, SceneId } from '@/lib/universe/types';
import { gameScene } from '@/lib/universe/gameScenes';

export type Quality = 'low' | 'medium' | 'high';
/** `next`: pop-up que o balão oferece em "Saiba mais" (salas com jogo). */
type EggEvent = { objectId: string; text: string; fx: EggFx; nonce: number; next?: PanelContent };
type CameraCommand = 'reset' | 'in' | 'out';
/** Interruptores das salas com jogo (casa da Paloma e estúdio de Social Media). */
export interface Home { night: boolean; lights: boolean; music: boolean }

export type Panel = PanelContent | { service: ServiceId; quote?: string } | { product: string } | 'directory' | 'concierge' | 'hair';

interface UniverseState {
  /** Cena cujos primeiros quadros já foram desenhados. */
  readyScene: SceneId | null;
  entering: EstablishmentKey | null;
  hovered: string | null;
  panel: Panel | null;
  contact: ContactTopic | null;
  egg: EggEvent | null;
  /** Fase do cabelo escolhida no espelho. Vale em todas as salas. */
  hair: HairId;
  quality: Quality;
  reducedMotion: boolean;
  failed: boolean;
  cameraCommand: { type: CameraCommand; nonce: number } | null;
  /** Cantinho da casa em foco; null = a casa toda. */
  zone: string | null;
  home: Home;
  /** Muda a cada chamado: os gatos vêm correndo. */
  catCall: number;
  /** Objetos já usados (para o placar de descobertas de cada sala). */
  found: string[];
  /** Faixa da vitrola: uma por frase. `nonce` recomeça a faixa a cada clique. */
  track: { index: number; nonce: number };
  /** Social Media: a frase escolhida na bússola já chega preenchida no pedido de contato. */
  socialMoment: string | null;
  setSocialMoment: (moment: string) => void;
  setZone: (zone: string | null) => void;
  toggleHome: (key: keyof Home) => void;
  callCats: () => void;
  setReady: (scene: SceneId | null) => void;
  setHovered: (id: string | null) => void;
  setHair: (hair: HairId) => void;
  setQuality: (quality: Quality) => void;
  setReducedMotion: (value: boolean) => void;
  setFailed: (failed: boolean) => void;
  openPanel: (panel: Panel) => void;
  closePanel: () => void;
  openContact: (topic: ContactTopic) => void;
  closeContact: () => void;
  clearEgg: (nonce: number) => void;
  cancelEntering: () => void;
  camera: (type: CameraCommand) => void;
  /** Ponto único por onde passa toda interação, venha do 3D ou da lista HTML. */
  /** `direct`: pela lista acessível, abre o pop-up sem passar pelo balão. */
  interact: (object: InteractiveObjectDef, direct?: boolean) => void;
}

let nonce = 0;
/** Quantas vezes cada objeto já falou: as falas com `more` mudam a cada clique. */
const turns = new Map<string, number>();

export const useUniverse = create<UniverseState>((set, get) => ({
  readyScene: null,
  entering: null,
  hovered: null,
  panel: null,
  contact: null,
  egg: null,
  hair: 'vinho',
  quality: 'medium',
  reducedMotion: false,
  failed: false,
  cameraCommand: null,
  zone: null,
  home: { night: false, lights: true, music: false },
  catCall: 0,
  found: [],
  socialMoment: null,
  setSocialMoment: (socialMoment) => set({ socialMoment }),
  setZone: (zone) => set({ zone }),
  toggleHome: (key) => set({ home: { ...get().home, [key]: !get().home[key] } }),
  track: { index: 0, nonce: 0 },
  callCats: () => {
    const call = gameScene(get().readyScene)?.call;
    if (call) set({ catCall: ++nonce, zone: call.zone, egg: { objectId: call.objectId, text: call.text, fx: 'glow', nonce: ++nonce } });
  },
  setReady: (readyScene) => set({ readyScene }),
  setHovered: (hovered) => { if (get().hovered !== hovered) set({ hovered }); },
  setHair: (hair) => set({ hair }),
  setQuality: (quality) => set({ quality }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setFailed: (failed) => set({ failed }),
  openPanel: (panel) => set({ panel, contact: null, egg: null }),
  closePanel: () => set({ panel: null }),
  openContact: (contact) => set({ contact, panel: null }),
  closeContact: () => set({ contact: null }),
  clearEgg: (id) => { if (get().egg?.nonce === id) set({ egg: null }); },
  cancelEntering: () => set({ entering: null, hovered: null, zone: null, home: { night: false, lights: true, music: false } }),
  camera: (type) => set({ cameraCommand: { type, nonce: ++nonce }, ...(type === 'reset' ? { zone: null } : {}) }),
  interact: ({ id, action }, direct = false) => {
    if (get().entering) return;
    const lines = action.egg ? [action.egg.text, ...(action.egg.more ?? [])] : [];
    const turn = turns.get(id) ?? 0;
    turns.set(id, turn + 1);
    const line = lines[turn % (lines.length || 1)];
    // Nas salas com jogo (gameScenes), clicar na cena primeiro mostra o balão; o pop-up fica no "Saiba mais".
    // A lista "O que tem aqui" (teclado) continua abrindo o pop-up direto.
    if (!direct && action.panel && gameScene(get().readyScene)) {
      set({
        ...(get().found.includes(id) ? {} : { found: [...get().found, id] }),
        egg: { text: line ?? action.panel.title.replaceAll('*', ''), fx: action.egg?.fx ?? 'glow', objectId: id, nonce: ++nonce, next: { ...action.panel, quote: line } }
      });
      return;
    }
    set({
      ...(get().found.includes(id) ? {} : { found: [...get().found, id] }),
      ...(action.egg ? { egg: { text: line, fx: action.egg.fx, objectId: id, nonce: ++nonce } } : {}),
      ...(action.music ? { home: { ...get().home, music: true }, track: { index: turn % (lines.length || 1), nonce: ++nonce } } : {}),
      ...(action.panel ? { panel: { ...action.panel, quote: line } } : {}),
      ...(action.service ? { panel: { service: action.service, quote: line } } : {}),
      ...(action.product ? { panel: { product: action.product } } : {}),
      ...(action.concierge ? { panel: 'concierge' as const } : {}),
      ...(action.hair ? { panel: 'hair' as const } : {}),
      ...(action.directory ? { panel: 'directory' as const } : {}),
      ...(action.contact ? { contact: action.contact } : {}),
      ...(action.enter ? { entering: action.enter, hovered: id, panel: null } : {})
    });
  }
}));
