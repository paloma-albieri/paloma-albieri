import { establishments } from '@/lib/universe/establishments';
import { photos } from '@/lib/universe/photos';
import type { Draw2D } from '../assets/CanvasPlane';
import type { PartBuilder } from '../assets/PartBuilder';
import { plant } from './sitesModels';
import { roomShell } from './shell';

/** BLOCKOUT da casinha da Paloma. Modelos próprios. */
const GOLD = '#5B0618';
const CREAM = '#F5EFE6';
const CORAL = '#8E1B32';
const ROSE = '#D9C6DE';
const WOOD = '#7B4B4A';
const TEAL = '#3C2446';
const HONEY = '#C75B6E';
const PINK = '#F0DEE2';
const DARK = '#14100E';
const CHROME = '#DDE1E4';

/** Sala maior que as outras: 15 x 11,9 m. Paredes internas em x = -7,2 e z = -5,65. */
export function drawQuemShell(b: PartBuilder) {
  roomShell(b, { base: '#2A1420', floor: '#C29B90', wall: '#F5EFE6', panel: '#3C2446', slat: '#6E3A8E', trim: '#B9A0CF' }, [3.5, 2.4]);

  // Janela redonda acima do sofá
  b.torus(1.2, 0.12, { at: [-7.19, 2.75, -0.1], color: WOOD, rot: [0, Math.PI / 2, 0] });
  b.box([0.08, 2.36, 0.08], { at: [-7.17, 1.57, -0.1], color: WOOD });
  b.box([0.08, 0.08, 2.36], { at: [-7.17, 2.71, -0.1], color: WOOD });
}

export function drawQuemDecor(b: PartBuilder) {
  // Tapetes
  b.cyl(2.35, 2.35, 0.035, { at: [-2.4, 0, 1.2], color: ROSE, seg: 52 });
  b.cyl(2.1, 2.1, 0.04, { at: [-2.4, 0, 1.2], color: '#F5EFE6', seg: 52 });
  b.torus(1.75, 0.03, { at: [-2.4, 0.04, 1.2], color: CORAL, rot: [Math.PI / 2, 0, 0], scale: [1, 1, 0.4] });
  b.box([2.6, 0.03, 1.5], { at: [2.3, 0, -3.9], color: '#D9C6DE', r: 0.01 });
  b.box([2.3, 0.035, 1.2], { at: [2.3, 0, -3.9], color: '#F5EFE6', r: 0.01 });

  // Sofá encostado na parede da janela
  b.group([-6.4, 0, 0.6], Math.PI / 2, () => {
    b.box([3, 0.42, 1.1], { at: [0, 0.12, 0], color: TEAL, r: 0.1 });
    b.box([3, 0.85, 0.32], { at: [0, 0.4, -0.45], color: TEAL, r: 0.13 });
    for (const x of [-1, 1]) {
      b.box([0.34, 0.72, 1.12], { at: [x * 1.42, 0.12, 0], color: '#4A2530', r: 0.13 });
      b.box([1.18, 0.2, 0.84], { at: [x * 0.61, 0.5, 0.08], color: '#6E3A8E', r: 0.08 });
      for (const z of [-0.4, 0.4]) b.cyl(0.05, 0.04, 0.14, { at: [x * 1.3, 0, z], color: DARK });
    }
    b.box([0.5, 0.46, 0.18], { at: [-0.95, 0.68, -0.18], color: HONEY, rot: [-0.25, 0.2, 0], r: 0.08 });
    b.box([0.46, 0.42, 0.18], { at: [-0.5, 0.68, -0.14], color: PINK, rot: [-0.25, -0.1, 0], r: 0.08 });
  });

  // Bancada da cozinha com fogão
  b.group([-3.6, 0, -5.12], 0, () => {
    b.box([3.7, 0.92, 0.9], { at: [0, 0, 0], color: CREAM, r: 0.04 });
    b.box([3.8, 0.09, 1], { at: [0, 0.92, 0], color: WOOD, r: 0.03 });
    for (const x of [-1.38, -0.52, 1.38]) {
      b.box([0.74, 0.66, 0.03], { at: [x, 0.14, 0.45], color: ROSE, r: 0.03 });
      b.ball(0.035, { at: [x + 0.28, 0.62, 0.49], color: GOLD, seg: 8 });
    }
    // Fogão com panelinha
    b.box([0.86, 0.72, 0.05], { at: [0.45, 0.12, 0.45], color: CORAL, r: 0.03, mat: 'satin' });
    b.box([0.6, 0.34, 0.03], { at: [0.45, 0.2, 0.48], color: '#4A2530', r: 0.03, mat: 'satin' });
    b.cyl(0.02, 0.02, 0.6, { at: [0.45, 0.36, 0.53], color: CHROME, rot: [0, 0, Math.PI / 2], mat: 'satin' });
    b.box([0.84, 0.03, 0.74], { at: [0.45, 1.01, 0], color: '#4A4340', r: 0.01 });
    b.cyl(0.2, 0.18, 0.2, { at: [0.62, 1.04, -0.1], color: TEAL, mat: 'satin' });
    b.cyl(0.21, 0.21, 0.03, { at: [0.62, 1.24, -0.1], color: '#4A2530', mat: 'satin' });
    b.ball(0.035, { at: [0.62, 1.27, -0.1], color: GOLD, seg: 8 });
    // Prateleira com potes
    b.box([3.1, 0.08, 0.36], { at: [0, 2.3, -0.32], color: WOOD, r: 0.02 });
    for (let i = 0; i < 8; i++) b.cyl(0.11, 0.11, 0.24, { at: [-1.25 + i * 0.36, 2.38, -0.32], color: [CREAM, TEAL, HONEY, ROSE, CORAL, CREAM, PINK, TEAL][i], mat: 'satin' });
  });

  // Plantas, luzinhas e novelos
  b.group([0.75, 0, -5.15], 0, () => plant(b, 1.2, CORAL));
  for (let i = 0; i < 33; i++) {
    const k = i / 32;
    b.ball(0.05, { at: [-6.9 + k * 13.8, 4 - Math.abs(Math.sin(k * Math.PI * 4)) * 0.3, -5.58], color: '#FFD98A', mat: 'glow', seg: 8 });
  }
  for (const [x, z, color] of [[0.2, 5.3, PINK], [-0.9, 4.9, TEAL]] as const) {
    b.ball(0.16, { at: [x, 0, z], color });
    b.torus(0.155, 0.018, { at: [x, 0.16, z], color: CREAM, rot: [0.6, 0.4, 0] });
  }
}

/** Geladeira retrô: corpo com prateleiras de doces. A porta é outra peça, para abrir. */
export function drawFridge(b: PartBuilder) {
  const shell = '#2A211C';
  b.box([1.15, 2.2, 0.12], { at: [0, 0.08, -0.42], color: shell, r: 0.05, mat: 'satin' });
  for (const x of [-0.53, 0.53]) b.box([0.1, 2.2, 0.92], { at: [x, 0.08, 0], color: shell, r: 0.04, mat: 'satin' });
  for (const y of [0.08, 2.18]) b.box([1.15, 0.1, 0.92], { at: [0, y, 0], color: shell, r: 0.04, mat: 'satin' });
  b.box([0.98, 2, 0.03], { at: [0, 0.18, -0.34], color: '#FFF4D6', mat: 'glow' });
  for (const y of [0.7, 1.22, 1.72]) b.box([0.98, 0.04, 0.72], { at: [0, y, 0.02], color: '#EAF5F1', r: 0.01 });
  for (const x of [-0.42, 0.42]) for (const z of [-0.32, 0.32]) b.cyl(0.06, 0.05, 0.1, { at: [x, 0, z], color: DARK });
  // Bolo, docinhos, leite e petiscos
  b.cyl(0.24, 0.25, 0.2, { at: [-0.18, 1.26, 0.08], color: '#F6C9C9', seg: 24 });
  b.cyl(0.25, 0.25, 0.05, { at: [-0.18, 1.46, 0.08], color: '#FFFDF6', seg: 24 });
  b.ball(0.05, { at: [-0.18, 1.5, 0.08], color: '#C9364B', seg: 8 });
  for (let i = 0; i < 6; i++) b.ball(0.075, { at: [-0.32 + (i % 3) * 0.2, 0.74, i < 3 ? -0.05 : 0.17], color: ['#7A4A32', PINK, HONEY][i % 3], seg: 10 });
  b.box([0.2, 0.36, 0.2], { at: [0.3, 1.26, 0], color: '#FFFDF6', r: 0.03 });
  b.box([0.21, 0.1, 0.21], { at: [0.3, 1.4, 0], color: '#3C2446', r: 0.02 });
  b.cyl(0.13, 0.13, 0.2, { at: [0.28, 0.74, 0.02], color: CORAL, mat: 'satin' });
  // Sorvete não pode faltar: pote aberto com três bolas e duas casquinhas
  b.cyl(0.17, 0.15, 0.2, { at: [-0.22, 1.76, 0.06], color: '#F0DEE2', mat: 'satin', seg: 24 });
  b.torus(0.165, 0.018, { at: [-0.22, 1.96, 0.06], color: '#8E1B32', rot: [Math.PI / 2, 0, 0] });
  for (const [x, z, color] of [[-0.29, 0.02, '#F6C9D6'], [-0.15, 0.03, '#7A4A32'], [-0.22, 0.14, '#FFF3DC']] as const) b.ball(0.08, { at: [x, 1.92, z], color, seg: 12 });
  for (const x of [0.12, 0.32]) {
    b.cyl(0.065, 0.01, 0.2, { at: [x, 1.76, 0.12], color: '#D9A35F', seg: 12, rot: [Math.PI, 0, 0] });
    b.ball(0.07, { at: [x, 1.95, 0.12], color: x < 0.2 ? '#B9A0CF' : '#F6C9D6', seg: 12 });
  }
}

/** Porta com a dobradiça na origem, à esquerda. */
export function drawFridgeDoor(b: PartBuilder) {
  b.box([1.08, 2.1, 0.1], { at: [0.53, 0.13, 0.04], color: '#1C1613', r: 0.05, mat: 'satin' });
  b.box([1.04, 0.03, 0.02], { at: [0.53, 1.44, 0.095], color: '#3C2446' });
  for (const y of [1, 1.6]) b.box([0.06, 0.34, 0.08], { at: [0.93, y, 0.12], color: CHROME, r: 0.025, mat: 'satin' });
  // Ímãs: bilhete, patinha
  b.box([0.3, 0.34, 0.015], { at: [0.34, 1.68, 0.095], color: '#FFF9EC', rot: [0, 0, -0.08] });
  b.ball(0.045, { at: [0.34, 1.94, 0.105], color: CORAL, scale: [1, 1, 0.4] });
  b.ball(0.07, { at: [0.36, 1.02, 0.1], color: PINK, scale: [1.1, 0.9, 0.3] });
  for (const x of [0.28, 0.36, 0.44]) b.ball(0.028, { at: [x, 1.15, 0.1], color: PINK, scale: [1, 1, 0.4], seg: 8 });
}

export function drawCoffeeMaker(b: PartBuilder) {
  b.box([0.56, 0.12, 0.5], { at: [0, 0, 0], color: CORAL, r: 0.03 });
  b.box([0.56, 0.74, 0.18], { at: [0, 0, -0.16], color: CORAL, r: 0.05 });
  b.box([0.56, 0.24, 0.5], { at: [0, 0.6, 0], color: CORAL, r: 0.06 });
  b.cyl(0.16, 0.13, 0.28, { at: [0, 0.13, 0.06], color: '#3B2518', mat: 'satin' });
  b.ball(0.035, { at: [0.18, 0.68, 0.26], color: '#FFE3A8', mat: 'glow', seg: 8 });
  for (const [x, color] of [[0.45, TEAL], [0.68, HONEY]] as const) {
    b.cyl(0.09, 0.075, 0.16, { at: [x, 0, 0.14], color, mat: 'satin' });
    b.cyl(0.075, 0.075, 0.01, { at: [x, 0.155, 0.14], color: '#3B2518' });
    b.torus(0.05, 0.014, { at: [x + 0.1, 0.09, 0.14], color, mat: 'satin' });
    // Chantilly do mocha
    b.ball(0.07, { at: [x, 0.15, 0.14], color: '#FFFDF6', scale: [1, 0.7, 1], seg: 12 });
    b.ball(0.04, { at: [x, 0.23, 0.14], color: '#FFFDF6', seg: 10 });
  }
}

/** Boleira com bolo e pratinho de docinhos. */
export function drawSweets(b: PartBuilder) {
  b.cyl(0.08, 0.16, 0.14, { at: [0, 0, 0], color: '#FFFDF6' });
  b.cyl(0.36, 0.36, 0.03, { at: [0, 0.14, 0], color: '#FFFDF6', seg: 28 });
  b.cyl(0.28, 0.29, 0.22, { at: [0, 0.17, 0], color: '#A5683F', seg: 28 });
  b.cyl(0.29, 0.29, 0.05, { at: [0, 0.39, 0], color: '#FBE3DA', seg: 28 });
  for (let i = 0; i < 6; i++) b.ball(0.04, { at: [Math.cos(i) * 0.19, 0.43, Math.sin(i) * 0.19], color: '#C9364B', seg: 8 });
  b.cyl(0.22, 0.17, 0.04, { at: [0.55, 0, 0.16], color: '#FFFDF6', seg: 24 });
  for (let i = 0; i < 5; i++) b.ball(0.065, { at: [0.55 + Math.cos(i * 1.26) * 0.11, 0.035, 0.16 + Math.sin(i * 1.26) * 0.11], color: i % 2 ? '#4A2530' : PINK, seg: 10 });
  // Sorvete com confeitos e batatinha
  b.cyl(0.14, 0.08, 0.14, { at: [1.02, 0, 0.2], color: '#FFFDF6', mat: 'satin' });
  b.ball(0.12, { at: [0.98, 0.1, 0.2], color: '#4A2530' });
  b.ball(0.1, { at: [1.08, 0.12, 0.22], color: '#F7E9CF' });
  for (const [x, y, z, color] of [[0.94, 0.31, 0.24, '#D9A32F'], [1.02, 0.3, 0.28, '#C9364B'], [1.1, 0.3, 0.27, '#3C2446'], [1, 0.33, 0.17, '#D9A32F']] as const) b.ball(0.022, { at: [x, y, z], color, seg: 8 });
  b.cyl(0.13, 0.08, 0.2, { at: [0.95, 0, -0.16], color: GOLD, seg: 18 });
  for (let i = 0; i < 9; i++) b.box([0.03, 0.2, 0.03], { at: [0.95 + Math.cos(i * 2.1) * 0.07, 0.12 + (i % 3) * 0.025, -0.16 + Math.sin(i * 2.1) * 0.07], color: '#EBC66B', rot: [Math.sin(i) * 0.2, 0, Math.cos(i) * 0.2] });
}

/** Mesa de trabalho com computador, caderno e luminária. */
export function drawWorkDesk(b: PartBuilder) {
  b.box([2.2, 0.09, 0.95], { at: [0, 0.78, 0], color: WOOD, r: 0.03 });
  for (const x of [-0.98, 0.98]) for (const z of [-0.38, 0.38]) b.cyl(0.05, 0.035, 0.78, { at: [x, 0, z], color: GOLD });
  b.box([0.7, 0.2, 0.8], { at: [0.6, 0.58, 0], color: CREAM, r: 0.03 });
  b.box([1.2, 0.76, 0.07], { at: [-0.15, 1.06, -0.24], color: '#FFF9EC', r: 0.03 });
  b.box([0.1, 0.22, 0.06], { at: [-0.15, 0.87, -0.27], color: CHROME });
  b.box([0.42, 0.03, 0.24], { at: [-0.15, 0.87, -0.24], color: CHROME, r: 0.01 });
  b.box([0.72, 0.03, 0.22], { at: [-0.2, 0.87, 0.18], color: ROSE, r: 0.012 });
  for (let i = 0; i < 3; i++) for (let k = 0; k < 8; k++) b.box([0.06, 0.015, 0.045], { at: [-0.49 + k * 0.083, 0.9, 0.12 + i * 0.06], color: CREAM });
  b.cyl(0.08, 0.07, 0.15, { at: [0.6, 0.87, 0.2], color: PINK, mat: 'satin' });
  b.cyl(0.066, 0.066, 0.01, { at: [0.6, 1.012, 0.2], color: '#3B2518' });
  b.box([0.3, 0.03, 0.4], { at: [-0.85, 0.87, 0.12], color: TEAL, rot: [0, 0.25, 0], r: 0.01 });
  for (let i = 0; i < 4; i++) b.box([0.12, 0.12, 0.012], { at: [0.62 + (i % 2) * 0.16, 1.12 + Math.floor(i / 2) * 0.16, -0.42], color: [HONEY, PINK, '#8E1B32', CORAL][i] });
  // Cadeira
  b.group([-0.1, 0, 0.95], 0.35, () => {
    b.cyl(0.33, 0.33, 0.1, { at: [0, 0.46, 0], color: PINK, seg: 28 });
    b.cyl(0.04, 0.04, 0.44, { at: [0, 0.04, 0], color: CHROME, mat: 'satin' });
    b.cyl(0.26, 0.28, 0.05, { at: [0, 0, 0], color: CHROME, mat: 'satin' });
    b.box([0.58, 0.44, 0.09], { at: [0, 0.6, 0.29], color: PINK, r: 0.04 });
  });
}

/** Porta-chaves: uma chave para cada endereço. */
export function drawKeys(b: PartBuilder) {
  b.box([1.7, 0.3, 0.1], { at: [0, 2.72, 0], color: WOOD, r: 0.04 });
  establishments.forEach(({ accent }, i) => {
    const x = -0.69 + i * 0.23;
    b.cyl(0.02, 0.02, 0.09, { at: [x, 2.8, 0.09], color: GOLD, rot: [Math.PI / 2, 0, 0], seg: 8 });
    b.torus(0.06, 0.018, { at: [x, 2.71, 0.11], color: '#E6DCEC', mat: 'satin' });
    b.box([0.028, 0.22, 0.02], { at: [x, 2.42, 0.11], color: '#E6DCEC', mat: 'satin' });
    for (const y of [2.44, 2.5]) b.box([0.05, 0.02, 0.02], { at: [x + 0.035, y, 0.11], color: '#E6DCEC', mat: 'satin' });
    b.box([0.12, 0.15, 0.025], { at: [x, 2.24, 0.1], color: accent, r: 0.01 });
  });
}

/** Espelho de corpo inteiro com moldura arredondada. */
export function drawMirror(b: PartBuilder) {
  b.box([0.86, 1.6, 0.1], { at: [0, 0.12, 0], color: GOLD, r: 0.05 });
  b.cyl(0.43, 0.43, 0.1, { at: [0, 1.29, 0], color: GOLD, rot: [Math.PI / 2, 0, 0], seg: 36 });
  b.box([0.68, 1.5, 0.03], { at: [0, 0.22, 0.05], color: '#D3EAEE', r: 0.01, mat: 'satin' });
  b.cyl(0.34, 0.34, 0.03, { at: [0, 1.55, 0.05], color: '#D3EAEE', rot: [Math.PI / 2, 0, 0], seg: 36, mat: 'satin' });
  for (const [x, y] of [[-0.12, 0.8], [0.02, 0.9]]) b.box([0.05, 0.8, 0.01], { at: [x, y, 0.07], color: '#FFFFFF', rot: [0, 0, -0.5] });
  for (const x of [-0.34, 0.34]) b.box([0.08, 0.14, 0.4], { at: [x, 0, 0], color: GOLD, r: 0.02 });
}

/** Parede de fotos: centro (x, y) e largura de cada quadro. */
export const photoWall = [
  { image: 'quadroPrada', x: -0.96, y: 3.55, w: 0.5 },
  { image: 'quadroNaruto', x: -0.32, y: 3.55, w: 0.5 },
  { image: 'quadroBts', x: 0.32, y: 3.55, w: 0.5 },
  { image: 'quadroPirata', x: 0.96, y: 3.55, w: 0.5 }
] as const;

/** Quadros de galeria: moldura laqueada em vinho, filete dourado, passe-partout creme e cantoneiras. */
export const portraitFrame = { w: 1.3, top: 4, image: 'sobreMim' } as const;
export const catsFrame = { w: 0.95, top: 3.7, image: 'quadroGatos' } as const;

function galleryFrame(b: PartBuilder, w: number, h: number, top: number, extras: boolean) {
  const cy = top - h / 2;
  const mat = 0.13;
  const rail = 0.12;
  const outerW = w + mat * 2 + rail * 2;
  const outerH = h + mat * 2 + rail * 2;
  // Passe-partout e filete dourado colado na foto
  b.box([w + mat * 2, h + mat * 2, 0.05], { at: [0, cy - (h + mat * 2) / 2, 0], color: '#FBF5EC' });
  b.box([w + 0.05, h + 0.05, 0.07], { at: [0, cy - (h + 0.05) / 2, 0], color: '#C9A15B', mat: 'satin' });
  // Moldura: quatro réguas em vinho laqueado com friso dourado por dentro
  for (const side of [-1, 1]) {
    b.box([outerW, rail, 0.13], { at: [0, cy + side * (outerH - rail) / 2 - rail / 2, 0.01], color: '#37060E', r: 0.025, mat: 'satin' });
    b.box([rail, outerH, 0.13], { at: [side * (outerW - rail) / 2, cy - outerH / 2, 0.01], color: '#37060E', r: 0.025, mat: 'satin' });
    b.box([w + mat * 2 + 0.03, 0.025, 0.15], { at: [0, cy + side * (h / 2 + mat) - 0.0125, 0.01], color: '#C9A15B', mat: 'satin' });
    b.box([0.025, h + mat * 2 + 0.03, 0.15], { at: [side * (w / 2 + mat), cy - (h + mat * 2 + 0.03) / 2, 0.01], color: '#C9A15B', mat: 'satin' });
  }
  // Cantoneiras douradas
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) b.ball(0.05, { at: [sx * (outerW / 2 - rail / 2), cy + sy * (outerH / 2 - rail / 2), 0.09], color: '#D9B468', scale: [1, 1, 0.55], seg: 14, mat: 'satin' });
  if (!extras) return;
  // Luminária de galeria em latão e plaquinha com nome
  b.cyl(0.025, 0.025, 0.26, { at: [0, top + mat + rail, 0.05], color: '#C9A15B', mat: 'satin' });
  b.cyl(0.02, 0.02, 0.24, { at: [0, top + mat + rail + 0.24, 0.17], color: '#C9A15B', rot: [Math.PI / 2, 0, 0], mat: 'satin' });
  b.cyl(0.06, 0.06, 0.7, { at: [0, top + mat + rail + 0.24, 0.3], color: '#C9A15B', rot: [0, 0, Math.PI / 2], seg: 18, mat: 'satin' });
  b.box([0.62, 0.02, 0.05], { at: [0, top + mat + rail + 0.17, 0.3], color: '#FFE9C2', mat: 'glow' });
  b.box([0.5, 0.11, 0.03], { at: [0, cy - outerH / 2 - 0.2, 0.02], color: '#C9A15B', r: 0.01, mat: 'satin' });
  b.box([0.36, 0.025, 0.01], { at: [0, cy - outerH / 2 - 0.165, 0.04], color: '#37060E' });
}

/** Retrato da Paloma na parede da cama: abre o "Sobre mim". */
export function drawPortraitFrame(b: PartBuilder) {
  const { w, top, image } = portraitFrame;
  galleryFrame(b, w, w / photos[image].ratio, top, true);
}

/** Os três gatos, ao lado do retrato. */
export function drawCatsFrame(b: PartBuilder) {
  const { w, top, image } = catsFrame;
  galleryFrame(b, w, w / photos[image].ratio, top, false);
}


export function drawPhotos(b: PartBuilder) {
  photoWall.forEach(({ image, x, y, w }, i) => {
    const h = w / photos[image].ratio;
    b.box([w + 0.12, h + 0.12, 0.06], { at: [x, y - h - 0.06, 0], color: i % 2 ? GOLD : TEAL, r: 0.015 });
  });
}

/** Álbum aberto num suporte, com retratos colados e fita marcando a página. */
export function drawStoryAlbum(b: PartBuilder) {
  b.cyl(0.3, 0.38, 0.07, { at: [0, 0, 0], color: DARK, seg: 28 });
  b.cyl(0.06, 0.08, 0.9, { at: [0, 0.05, 0], color: WOOD });
  b.box([1.5, 0.06, 1], { at: [0, 0.98, 0], color: '#5A2B36', rot: [0.42, 0, 0], r: 0.02 });
  b.box([1.5, 0.08, 0.06], { at: [0, 0.82, 0.48], color: GOLD, r: 0.02 });
  for (const side of [-1, 1]) {
    b.box([0.68, 0.07, 0.86], { at: [side * 0.345, 1.04, 0.01], color: '#FFFDF6', rot: [0.42, 0, 0], r: 0.02 });
    for (const [row, color] of [[-0.2, side < 0 ? TEAL : CORAL], [0.2, side < 0 ? ROSE : DARK]] as const) {
      const lift = (z: number) => 1.11 - z * 0.447;
      b.box([0.28, 0.02, 0.28], { at: [side * 0.18, lift(row), row], color, rot: [0.42, 0, 0] });
      for (let i = 0; i < 3; i++) b.box([0.2 - i * 0.03, 0.02, 0.025], { at: [side * 0.48, lift(row - 0.08 + i * 0.075), row - 0.08 + i * 0.075], color: '#8C7F8F', rot: [0.42, 0, 0] });
    }
  }
  b.box([0.06, 0.012, 0.34], { at: [0.03, 0.72, 0.53], color: CORAL, rot: [1.4, 0, 0] });
}

/** Mala de viagem com chapéu de palha e óculos escuros. */
export function drawSuitcase(b: PartBuilder) {
  b.box([0.92, 0.84, 0.4], { at: [0, 0.1, 0], color: CORAL, r: 0.08, mat: 'satin' });
  for (const x of [-0.3, -0.1, 0.1, 0.3]) b.box([0.035, 0.78, 0.42], { at: [x, 0.13, 0], color: GOLD, r: 0.012 });
  for (const x of [-0.45, 0.45]) for (const y of [0.1, 0.86]) b.box([0.1, 0.1, 0.42], { at: [x, y, 0], color: DARK, r: 0.03 });
  for (const x of [-0.34, 0.34]) for (const z of [-0.13, 0.13]) b.ball(0.06, { at: [x, 0, z], color: DARK, seg: 10 });
  for (const x of [-0.17, 0.17]) b.cyl(0.018, 0.018, 0.36, { at: [x, 0.93, -0.16], color: CHROME, mat: 'satin' });
  b.box([0.42, 0.05, 0.07], { at: [0, 1.27, -0.16], color: DARK, r: 0.02 });
  b.cyl(0.36, 0.36, 0.025, { at: [0.06, 0.95, 0.1], color: '#E6DCEC', seg: 32 });
  b.cyl(0.17, 0.2, 0.16, { at: [0.06, 0.97, 0.1], color: '#E6DCEC', seg: 24 });
  b.cyl(0.203, 0.206, 0.045, { at: [0.06, 0.975, 0.1], color: DARK, seg: 24 });
  for (const x of [-0.14, 0.14]) b.box([0.22, 0.12, 0.03], { at: [x, 0.6, 0.23], color: DARK, r: 0.012, mat: 'satin' });
  b.box([0.1, 0.03, 0.03], { at: [0, 0.66, 0.23], color: DARK });
}

/** A caverna do Oruin: toca de tecido com a entrada virada para +z. */
export function drawCatCave(b: PartBuilder) {
  b.cyl(0.62, 0.66, 0.1, { at: [0, 0, 0], color: '#4A2530', seg: 32 });
  b.ball(0.62, { at: [0, 0, -0.05], color: TEAL, scale: [1, 0.86, 1], seg: 28 });
  b.ball(0.43, { at: [0, 0.06, 0.22], color: DARK, scale: [1, 0.92, 0.88], seg: 24 });
  b.torus(0.41, 0.05, { at: [0, 0.46, 0.5], color: CORAL, rot: [-0.24, 0, 0] });
  b.cyl(0.42, 0.42, 0.08, { at: [0, 0.06, 0.46], color: '#F0DEE2', seg: 28 });
}

/** Potinhos do Kukki, já quase vazios, e um petisco ao lado. */
export function drawBowls(b: PartBuilder) {
  b.box([0.86, 0.03, 0.46], { at: [0, 0, 0], color: ROSE, r: 0.012 });
  for (const [x, color] of [[-0.2, '#5A2B36'], [0.2, '#DCEAEC']] as const) {
    b.cyl(0.17, 0.13, 0.11, { at: [x, 0.03, 0], color: DARK, seg: 24, mat: 'satin' });
    b.cyl(0.145, 0.145, 0.01, { at: [x, 0.132, 0], color, seg: 24 });
  }
  b.box([0.09, 0.015, 0.3], { at: [0.62, 0, 0.1], color: CORAL, rot: [0, 0.5, 0], r: 0.006 });
}

/** Móvel da vitrola. O disco é outra peça, para girar. */
export function drawRecordPlayer(b: PartBuilder) {
  b.box([1.4, 0.62, 0.62], { at: [0, 0.16, 0], color: WOOD, r: 0.04 });
  for (const x of [-0.58, 0.58]) for (const z of [-0.2, 0.2]) b.cyl(0.04, 0.03, 0.18, { at: [x, 0, z], color: DARK });
  for (let i = 0; i < 11; i++) b.box([0.045, 0.42, 0.4], { at: [-0.56 + i * 0.06, 0.26, 0.12], color: [CORAL, TEAL, HONEY, PINK, CREAM][i % 5] });
  b.box([0.56, 0.46, 0.02], { at: [0.34, 0.24, 0.31], color: '#5A2B36', r: 0.01 });
  b.box([0.86, 0.14, 0.56], { at: [-0.12, 0.78, 0], color: CORAL, r: 0.04 });
  b.cyl(0.018, 0.018, 0.3, { at: [0.2, 0.86, 0.02], color: CHROME, rot: [Math.PI / 2, 0, 0.35], mat: 'satin' });
  b.cyl(0.05, 0.05, 0.08, { at: [0.22, 0.91, -0.14], color: CHROME, mat: 'satin' });
  b.cyl(0.13, 0.1, 0.24, { at: [0.52, 0.78, 0], color: CREAM });
  b.foliage(0.17, { at: [0.52, 1, 0], color: '#5F9160', blobs: 4 });
}
export function drawRecord(b: PartBuilder) {
  b.cyl(0.24, 0.24, 0.02, { at: [0, 0, 0], color: '#2B2522', seg: 36, mat: 'satin' });
  b.cyl(0.085, 0.085, 0.024, { at: [0, 0, 0], color: PINK, seg: 24 });
  b.box([0.09, 0.026, 0.02], { at: [0.04, 0, 0], color: '#FFF9EC' });
}

export function drawLampStand(b: PartBuilder) {
  b.cyl(0.24, 0.28, 0.06, { at: [0, 0, 0], color: GOLD });
  b.cyl(0.025, 0.025, 1.6, { at: [0, 0.05, 0], color: GOLD, mat: 'satin' });
  b.cyl(0.2, 0.36, 0.42, { at: [0, 1.55, 0], color: '#FFE3A8', mat: 'glow', seg: 28 });
  for (const [y, r] of [[1.55, 0.36], [1.97, 0.2]]) b.torus(r, 0.016, { at: [0, y, 0], color: HONEY, rot: [Math.PI / 2, 0, 0] });
}

/** Cama com manta de patchwork. Cabeceira na parede da esquerda. */
export function drawBed(b: PartBuilder) {
  b.box([2.5, 0.3, 2.1], { at: [0, 0.12, 0], color: WOOD, r: 0.05 });
  b.box([0.14, 1.25, 2.2], { at: [-1.24, 0.05, 0], color: WOOD, r: 0.06 });
  b.box([2.36, 0.3, 1.96], { at: [0.03, 0.4, 0], color: '#FFF9EC', r: 0.1 });
  const patch = [ROSE, '#8E1B32', HONEY, PINK, CREAM];
  for (let i = 0; i < 4; i++) for (let k = 0; k < 5; k++) b.box([0.41, 0.07, 0.41], { at: [-0.18 + i * 0.41, 0.67, -0.82 + k * 0.41], color: patch[(i * 2 + k) % 5], r: 0.03 });
  b.box([1.66, 0.36, 0.06], { at: [0.44, 0.36, 1.02], color: ROSE, r: 0.03 });
  for (const z of [-0.48, 0.48]) b.box([0.5, 0.2, 0.8], { at: [-0.84, 0.68, z], color: '#FFFDF6', r: 0.09 });
  b.box([0.34, 0.3, 0.34], { at: [-0.62, 0.72, 0], color: CORAL, rot: [0, 0.5, 0.5], r: 0.08 });
  for (const x of [-1.1, 1.1]) for (const z of [-0.9, 0.9]) b.cyl(0.06, 0.05, 0.14, { at: [x, 0, z], color: DARK });
}

/** Barra de pole com base, colchonete e fita: a fita mostra o giro. */
export function drawPole(b: PartBuilder) {
  b.cyl(1.2, 1.2, 0.09, { at: [0, 0, 0], color: '#3C2446', seg: 48 });
  b.cyl(1.06, 1.06, 0.02, { at: [0, 0.09, 0], color: '#F0DEE2', seg: 48 });
  b.cyl(0.28, 0.34, 0.06, { at: [0, 0.1, 0], color: CHROME, mat: 'satin', seg: 32 });
  b.cyl(0.045, 0.045, 3.6, { at: [0, 0.12, 0], color: '#EEF1F2', mat: 'satin' });
  b.ball(0.09, { at: [0, 3.66, 0], color: CHROME, mat: 'satin' });
  for (let i = 0; i < 46; i++) {
    const angle = i * 0.36;
    const radius = 0.1 + (i / 46) * 0.46;
    b.box([0.13, 0.1, 0.025], { at: [Math.cos(angle) * radius, 3.4 - i * 0.045, Math.sin(angle) * radius], rot: [0, -angle + Math.PI / 2, 0.12], color: i % 8 < 4 ? PINK : '#8E1B32' });
  }
  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2;
    b.ball(0.06, { at: [Math.cos(angle) * 0.9, 0.11, Math.sin(angle) * 0.9], color: '#FFE3A8', mat: 'glow', seg: 10 });
  }
}

/** Mural com os sete endereços do universo. */
export function drawBoard(b: PartBuilder) {
  b.box([2.7, 1.9, 0.1], { at: [0, 1.6, 0], color: WOOD, r: 0.05 });
  b.box([2.5, 1.7, 0.04], { at: [0, 1.7, 0.05], color: '#E6DCEC', r: 0.01 });
}

export function drawBookshelf(b: PartBuilder) {
  b.box([1.8, 2.6, 0.08], { at: [0, 0, -0.22], color: '#5A2B36' });
  for (const x of [-0.88, 0.88]) b.box([0.09, 2.6, 0.5], { at: [x, 0, 0], color: WOOD, r: 0.02 });
  for (const y of [0, 0.66, 1.32, 1.96, 2.54]) b.box([1.8, 0.08, 0.5], { at: [0, y, 0], color: WOOD, r: 0.02 });
  const colors = [CORAL, TEAL, HONEY, '#3C2446', CREAM, '#14100E', PINK];
  [0.08, 0.74, 1.4].forEach((y, shelf) => {
    let x = -0.8;
    while (x < (shelf === 1 ? 0.1 : 0.66)) {
      const w = 0.07 + b.random() * 0.06;
      b.box([w, 0.34 + b.random() * 0.16, 0.3], { at: [x + w / 2, y, 0.02], color: colors[Math.floor(b.random() * colors.length)], r: 0.012 });
      x += w + 0.008;
    }
  });
  // Porta-retrato, estrelinha e planta
  b.box([0.42, 0.42, 0.05], { at: [0.42, 0.75, 0.06], color: GOLD, rot: [-0.12, 0, 0], r: 0.02 });
  b.box([0.32, 0.32, 0.02], { at: [0.42, 0.8, 0.095], color: '#FBE6D6', rot: [-0.12, 0, 0] });
  b.ball(0.07, { at: [0.42, 0.9, 0.12], color: CORAL, scale: [1, 1, 0.3] });
  for (const [x, color] of [[-0.55, HONEY], [0.05, CREAM], [0.55, CORAL]] as const) b.cyl(0.13, 0.1, 0.22, { at: [x, 2.04, 0], color, mat: 'satin' });
  for (const x of [-0.55, 0.55]) b.foliage(0.17, { at: [x, 2.22, 0], color: '#5F9160', blobs: 3 });
}

/** Mesinha de centro com café para dois e almofadas no chão. */
export function drawCoffeeTable(b: PartBuilder) {
  b.cyl(0.78, 0.78, 0.09, { at: [0, 0.46, 0], color: WOOD, seg: 40 });
  for (let i = 0; i < 3; i++) b.cyl(0.05, 0.035, 0.48, { at: [Math.cos(i * 2.1) * 0.5, 0, Math.sin(i * 2.1) * 0.5], color: GOLD });
  for (const [x, z, color] of [[-0.3, 0.3, CORAL], [0.3, -0.28, TEAL]] as const) {
    b.cyl(0.16, 0.16, 0.02, { at: [x, 0.55, z], color: CREAM, seg: 24 });
    b.cyl(0.1, 0.08, 0.15, { at: [x, 0.57, z], color, mat: 'satin' });
    b.cyl(0.085, 0.085, 0.01, { at: [x, 0.715, z], color: DARK });
  }
  // Caderno aberto
  for (const side of [-1, 1]) b.box([0.26, 0.025, 0.36], { at: [0.22 + side * 0.13, 0.55, 0.26], color: '#FFFDF6', rot: [0, 0, side * 0.06] });
  b.cyl(0.012, 0.012, 0.3, { at: [0.22, 0.44, 0.26], color: CORAL, rot: [Math.PI / 2, 0, 0.6], seg: 6 });
  b.cyl(0.42, 0.45, 0.2, { at: [0, 0, 1.22], color: HONEY, seg: 32 });
  b.cyl(0.42, 0.45, 0.2, { at: [1.2, 0, 0.1], color: PINK, seg: 32 });
}

/** Janela redonda: o canto fora do círculo fica transparente. */
export const drawSunset: Draw2D = (ctx, w, h) => {
  ctx.save();
  ctx.beginPath(); ctx.arc(w / 2, h / 2, w / 2, 0, Math.PI * 2); ctx.clip();
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#F3B9A8');
  sky.addColorStop(0.6, '#FCE0B4');
  sky.addColorStop(1, '#FFF1D2');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#FFF6DC';
  ctx.beginPath(); ctx.arc(w * 0.66, h * 0.5, w * 0.12, 0, Math.PI * 2); ctx.fill();
  for (const [x, r, color] of [[0.15, 0.3, '#A9BC8C'], [0.8, 0.34, '#93AD80'], [0.48, 0.2, '#F0A7B2']] as const) {
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(w * x, h * 0.98, w * r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
};

/** Bilhetes presos no mural, com os nomes vindos do cadastro de endereços. */
export const drawAddresses: Draw2D = (ctx, w, h, fonts) => {
  const cellW = w / 4;
  const cellH = h / 2;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  establishments.forEach(({ number, name, accent }, i) => {
    const row = i < 4 ? 0 : 1;
    const column = row ? i - 4 + 0.5 : i;
    ctx.save();
    ctx.translate((column + 0.5) * cellW, (row + 0.5) * cellH);
    ctx.rotate(((i % 3) - 1) * 0.045);
    const [cw, ch] = [cellW * 0.86, cellH * 0.8];
    ctx.fillStyle = '#FFFDF6';
    ctx.fillRect(-cw / 2, -ch / 2, cw, ch);
    ctx.fillStyle = accent;
    ctx.fillRect(-cw * 0.43, -ch * 0.43, cw * 0.86, ch * 0.5);
    ctx.fillStyle = '#FFF9EC';
    ctx.font = `700 ${ch * 0.34}px ${fonts.display}`;
    ctx.fillText(number, 0, -ch * 0.17);
    ctx.fillStyle = '#4A2530';
    ctx.font = `700 ${ch * 0.19}px ${fonts.body}`;
    ctx.fillText(name, 0, ch * 0.28, cw * 0.9);
    ctx.fillStyle = '#C9364B';
    ctx.beginPath(); ctx.arc(0, -ch * 0.46, ch * 0.05, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  });
};

/** Tela do computador: um site em construção. */
export const drawDeskScreen: Draw2D = (ctx, w, h) => {
  ctx.fillStyle = '#14100E'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#FFF9EC'; ctx.fillRect(w * 0.05, h * 0.08, w * 0.55, h * 0.84);
  ctx.fillStyle = '#8E1B32'; ctx.fillRect(w * 0.09, h * 0.16, w * 0.47, h * 0.3);
  ctx.fillStyle = '#D9C6DE';
  for (const y of [0.54, 0.63, 0.72]) ctx.fillRect(w * 0.09, h * y, w * (0.47 - (y - 0.54) * 0.9), h * 0.045);
  ['#8E1B32', '#F0DEE2', '#F0A7B2', '#8E1B32', '#FFF9EC', '#F0DEE2', '#8E1B32'].forEach((color, i) => {
    ctx.fillStyle = color; ctx.fillRect(w * (0.65 + (i % 3) * 0.03), h * (0.12 + i * 0.115), w * (0.24 - (i % 3) * 0.05), h * 0.05);
  });
};
