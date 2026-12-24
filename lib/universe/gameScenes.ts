import { homeCopy } from './homeCopy';
import { homeZones, socialZones, type HomeZone } from './homeZones';
import { socialRoom } from './socialCopy';
import type { SceneId } from './types';

/**
 * Salas com linguagem de jogo: balão primeiro, "Saiba mais" para o pop-up, moldura e placar de descobertas.
 * O tom de cada sala fica em universe.module.css ([data-tone]).
 */
interface GameScene {
  found: string;
  /** Cantos que a câmera visita, com o botão que mostra a sala inteira. */
  zones: HomeZone[];
  whole: string;
  zonesLabel: string;
  switchesLabel: string;
  /** Objeto que toca a trilha sonora. */
  music: string;
  /** Chamado dos gatos: botão, quem fala e para onde a câmera vai. */
  call: { label: string; text: string; objectId: string; zone: string | null };
}

const gameScenes: Partial<Record<SceneId, GameScene>> = {
  quem: {
    found: homeCopy.found, zones: homeZones, whole: 'Casa toda', zonesLabel: 'Cômodos da casa', switchesLabel: 'Interruptores da casa', music: 'toca-discos',
    call: { label: homeCopy.callCats, text: homeCopy.catCall, objectId: 'paloma-casa', zone: 'gatos' }
  },
  social: {
    found: socialRoom.found, zones: socialZones, whole: 'Estúdio todo', zonesLabel: 'Cantos do estúdio', switchesLabel: 'Interruptores do estúdio', music: 'caixa-som',
    call: { label: socialRoom.callCat, text: socialRoom.catCall, objectId: 'paloma-social', zone: null }
  }
};

export const gameScene = (scene: SceneId | null) => (scene ? gameScenes[scene] : undefined);

export const findZone = (scene: SceneId, id: string | null) => gameScene(scene)?.zones.find((zone) => zone.id === id) ?? null;
