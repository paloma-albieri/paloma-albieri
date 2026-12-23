import { homeCopy } from './homeCopy';
import { socialRoom } from './socialCopy';
import type { SceneId } from './types';

/**
 * Salas com linguagem de jogo: balão primeiro, "Saiba mais" para o pop-up, moldura e placar de descobertas.
 * O tom de cada sala fica em universe.module.css ([data-tone]).
 */
const gameScenes: Partial<Record<SceneId, { found: string }>> = {
  quem: { found: homeCopy.found },
  social: { found: socialRoom.found }
};

export const gameScene = (scene: SceneId | null) => (scene ? gameScenes[scene] : undefined);
