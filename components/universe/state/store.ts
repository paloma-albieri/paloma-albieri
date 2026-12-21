import { create } from 'zustand';
import type { ServiceId } from '@/lib/content/services';
import type { ContactTopic, EggFx, EstablishmentKey, InteractiveObjectDef, PanelContent, SceneId } from '@/lib/universe/types';

export type Quality = 'low' | 'medium' | 'high';
type EggEvent = { objectId: string; text: string; fx: EggFx; nonce: number };
type CameraCommand = 'reset' | 'in' | 'out';

export type Panel = PanelContent | { service: ServiceId; quote?: string } | { product: string } | 'directory' | 'concierge';

interface UniverseState {
  /** Cena cujos primeiros quadros já foram desenhados. */
  readyScene: SceneId | null;
  entering: EstablishmentKey | null;
  hovered: string | null;
  panel: Panel | null;
  contact: ContactTopic | null;
  egg: EggEvent | null;
  quality: Quality;
  reducedMotion: boolean;
  failed: boolean;
  cameraCommand: { type: CameraCommand; nonce: number } | null;
  setReady: (scene: SceneId | null) => void;
  setHovered: (id: string | null) => void;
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
  interact: (object: InteractiveObjectDef) => void;
}

let nonce = 0;

export const useUniverse = create<UniverseState>((set, get) => ({
  readyScene: null,
  entering: null,
  hovered: null,
  panel: null,
  contact: null,
  egg: null,
  quality: 'medium',
  reducedMotion: false,
  failed: false,
  cameraCommand: null,
  setReady: (readyScene) => set({ readyScene }),
  setHovered: (hovered) => { if (get().hovered !== hovered) set({ hovered }); },
  setQuality: (quality) => set({ quality }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setFailed: (failed) => set({ failed }),
  openPanel: (panel) => set({ panel, contact: null }),
  closePanel: () => set({ panel: null }),
  openContact: (contact) => set({ contact, panel: null }),
  closeContact: () => set({ contact: null }),
  clearEgg: (id) => { if (get().egg?.nonce === id) set({ egg: null }); },
  cancelEntering: () => set({ entering: null, hovered: null }),
  camera: (type) => set({ cameraCommand: { type, nonce: ++nonce } }),
  interact: ({ id, action }) => {
    if (get().entering) return;
    set({
      ...(action.egg ? { egg: { ...action.egg, objectId: id, nonce: ++nonce } } : {}),
      ...(action.panel ? { panel: { ...action.panel, quote: action.egg?.text } } : {}),
      ...(action.service ? { panel: { service: action.service, quote: action.egg?.text } } : {}),
      ...(action.product ? { panel: { product: action.product } } : {}),
      ...(action.concierge ? { panel: 'concierge' as const } : {}),
      ...(action.directory ? { panel: 'directory' as const } : {}),
      ...(action.contact ? { contact: action.contact } : {}),
      ...(action.enter ? { entering: action.enter, hovered: id, panel: null } : {})
    });
  }
}));
