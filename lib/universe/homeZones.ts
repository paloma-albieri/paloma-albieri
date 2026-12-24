import { socialRoom } from './socialCopy';
import type { Vec3 } from './types';

/** Cantinhos das salas com jogo. A câmera passeia até cada um, como numa maquete. */
export interface HomeZone {
  id: string;
  name: string;
  text: string;
  target: Vec3;
  /** Largura e altura, em metros, que precisam caber na tela. */
  fit: [number, number];
  /** Ângulos da câmera, em graus. */
  azimuth: number;
  polar: number;
}

export const homeZones: HomeZone[] = [
  { id: 'cozinha', name: 'Cozinha', text: 'Onde o café abastece as ideias e a Nutella abastece a alma.', target: [-3.6, 1.2, -4.2], fit: [12.4, 9.6], azimuth: 30, polar: 58 },
  { id: 'escritorio', name: 'Escritório', text: 'Onde a curiosidade vira estratégia e as ideias viram projetos.', target: [2.6, 1.4, -4.2], fit: [12.4, 9.6], azimuth: 52, polar: 56 },
  { id: 'sala', name: 'Sala', text: 'Boa música, boas histórias e espaço para uma boa conversa.', target: [-4.2, 1, 0], fit: [13.3, 10.5], azimuth: 62, polar: 58 },
  { id: 'gatos', name: 'Gatos', text: 'Conheça os verdadeiros proprietários desta residência.', target: [2.4, 0.6, 3.8], fit: [13.0, 8.7], azimuth: 38, polar: 62 },
  { id: 'pole', name: 'Pole', text: 'Onde a força encontra a feminilidade e a mente desacelera.', target: [4.8, 1.6, 0.8], fit: [9.9, 9.9], azimuth: 30, polar: 56 },
  { id: 'quarto', name: 'Quarto', text: 'Meu pequeno refúgio do mundo. O Maron provavelmente chegou primeiro.', target: [-4.9, 3, 3.7], fit: [11.8, 8.7], azimuth: 56, polar: 62 }
];

const { zones } = socialRoom;
export const socialZones: HomeZone[] = [
  { id: 'objetivo', ...zones.objetivo, target: [-4.2, 1, 0.8], fit: [13, 10], azimuth: 60, polar: 58 },
  { id: 'planejamento', ...zones.planejamento, target: [-2.3, 1.9, -4.2], fit: [11.6, 9.4], azimuth: 30, polar: 60 },
  { id: 'resultados', ...zones.resultados, target: [3.5, 1.7, -4], fit: [10.6, 8.8], azimuth: 32, polar: 60 },
  { id: 'gravacao', ...zones.gravacao, target: [4.2, 1.1, -0.2], fit: [10.6, 8.6], azimuth: 36, polar: 60 },
  { id: 'conversa', ...zones.conversa, target: [-0.3, 0.7, 1.9], fit: [10.6, 8.4], azimuth: 45, polar: 58 }
];
