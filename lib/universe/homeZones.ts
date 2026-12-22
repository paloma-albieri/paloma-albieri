import type { Vec3 } from './types';

/** Cantinhos da casa da Paloma. A câmera passeia até cada um, como numa maquete. */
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
  { id: 'cozinha', name: 'Cozinha', text: 'Café, doces e uma geladeira que abre.', target: [-3.6, 1.2, -4.2], fit: [12.4, 9.6], azimuth: 30, polar: 58 },
  { id: 'escritorio', name: 'Escritório', text: 'Mural, computador e as ideias virando projeto.', target: [2.6, 1.4, -4.2], fit: [12.4, 9.6], azimuth: 52, polar: 56 },
  { id: 'sala', name: 'Sala', text: 'Vitrola, fotos e a mesa do café.', target: [-4.2, 1, 0], fit: [13.3, 10.5], azimuth: 62, polar: 58 },
  { id: 'gatos', name: 'Gatos', text: 'Kukki, Oruin e Maron moram aqui.', target: [2.4, 0.6, 3.8], fit: [13.0, 8.7], azimuth: 38, polar: 62 },
  { id: 'pole', name: 'Pole', text: 'O canto de treinar força e calma.', target: [4.8, 1.6, 0.8], fit: [9.9, 9.9], azimuth: 30, polar: 56 },
  { id: 'quarto', name: 'Quarto', text: 'Cama, espelho, retrato e um Maron dormindo.', target: [-4.9, 3, 3.7], fit: [11.8, 8.7], azimuth: 56, polar: 62 }
];

export const homeZone = (id: string | null) => homeZones.find((zone) => zone.id === id) ?? null;
