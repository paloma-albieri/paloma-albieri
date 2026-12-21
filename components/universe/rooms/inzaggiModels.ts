import { pages } from '@/lib/universe/content';
import type { Draw2D } from '../assets/CanvasPlane';
import type { PartBuilder } from '../assets/PartBuilder';
import { plant } from './sitesModels';
import { roomShell } from './shell';

/** BLOCKOUT da INZAGGI Store. Modelos próprios, inspirados na função de cada produto. */
const GOLD = '#86602B';
const HONEY = '#E9B65F';
const CREAM = '#FAF1DF';
const CORAL = '#E2856E';
const WOOD = '#C08A5A';
const ROPE = '#DDBE8C';
const PLUSH = '#EFE0C6';
const STEEL = '#D5DADC';

export function drawInzaggiShell(b: PartBuilder) {
  roomShell(b, { base: '#6B4A20', floor: '#D9AE7C', wall: '#F8E8C8', panel: '#D99A6C', slat: '#E3AA7F', trim: '#FFF9EC' });

  // Janela diurna com peitoril para os gatos
  b.group([-5.44, 1.5, 1], Math.PI / 2, () => {
    for (const x of [-1.6, 0, 1.6]) b.box([x ? 0.14 : 0.07, 2.05, 0.14], { at: [x, -0.05, 0], color: WOOD, r: 0.03 });
    for (const y of [-0.08, 1.92]) b.box([3.34, 0.14, 0.16], { at: [0, y, 0], color: WOOD, r: 0.03 });
    b.box([3.6, 0.1, 0.62], { at: [0, -0.18, 0.26], color: '#FFF9EC', r: 0.04 });
    for (const side of [-1, 1]) for (let i = 0; i < 4; i++) b.cyl(0.07, 0.09, 2.3, { at: [side * (1.76 + i * 0.1), -0.25, 0.08], color: '#F4C9B4', seg: 8 });
  });
}

export function drawInzaggiDecor(b: PartBuilder) {
  // Tapetes redondos e um em forma de patinha
  b.cyl(1.35, 1.35, 0.035, { at: [-3.9, 0, 1.9], color: '#F3C9B2', seg: 44 });
  b.cyl(1.15, 1.15, 0.04, { at: [-3.9, 0, 1.9], color: '#FBE6D6', seg: 44 });
  b.cyl(1.5, 1.5, 0.035, { at: [2.9, 0, 2.2], color: '#CFE0D2', seg: 44 });
  b.cyl(1.3, 1.3, 0.04, { at: [2.9, 0, 2.2], color: '#EAF3EA', seg: 44 });
  b.cyl(0.95, 0.95, 0.03, { at: [-0.4, 0, 2.5], color: HONEY, seg: 36, scale: [1.05, 1, 0.85] });
  for (const [x, z] of [[-1.25, 1.55], [-0.72, 1.2], [-0.08, 1.2], [0.45, 1.55]]) b.cyl(0.27, 0.27, 0.03, { at: [x, 0, z], color: HONEY, seg: 24 });

  // Trilha de prateleiras para gatos no fundo
  for (const [x, y, w] of [[-2.6, 2.1, 0.9], [-1.5, 2.65, 0.9], [-0.35, 3.15, 1.1], [0.95, 2.7, 0.9]]) {
    b.box([w, 0.1, 0.5], { at: [x, y, -4.22], color: WOOD, r: 0.03 });
    b.box([w - 0.12, 0.04, 0.42], { at: [x, y + 0.1, -4.2], color: PLUSH, r: 0.015 });
    for (const side of [-1, 1]) b.box([0.06, 0.22, 0.3], { at: [x + side * (w / 2 - 0.14), y - 0.22, -4.32], color: GOLD });
  }

  // Bandeirinhas
  const flags = [CORAL, HONEY, '#7FB3A2', '#F0A7B2'];
  for (let i = 0; i < 15; i++) {
    const k = i / 14;
    b.cyl(0.13, 0, 0.26, { at: [-5 + k * 10, 3.75 - Math.sin(k * Math.PI) * 0.22, -4.44], color: flags[i % 4], seg: 3, scale: [1, 1, 0.2] });
  }
  // Estante lateral com latinhas e potes
  b.group([-5.12, 0, 4], Math.PI / 2, () => {
    b.box([1.3, 1.5, 0.5], { at: [0, 0, 0], color: WOOD, r: 0.04 });
    for (const y of [0.12, 0.58, 1.04]) {
      b.box([1.14, 0.38, 0.06], { at: [0, y, 0.24], color: '#8A5F38' });
      for (let i = 0; i < 4; i++) b.cyl(0.1, 0.1, 0.2, { at: [-0.4 + i * 0.27, y, 0.3], color: flags[(i + Math.round(y * 3)) % 4], seg: 14, mat: 'satin' });
    }
  });
  b.group([-4.95, 0, -1.3], 0, () => plant(b, 1.15, CORAL));
  // Letreiro
  b.box([3.5, 0.98, 0.1], { at: [3.5, 2.42, -4.46], color: GOLD, r: 0.04 });
  b.box([3.3, 0.8, 0.04], { at: [3.5, 2.51, -4.4], color: '#FFF9EC', r: 0.02 });
  b.group([5.05, 0, -4], 0, () => plant(b, 1.35, CREAM));
  // Bolinhas de lã
  for (const [x, z, r, color] of [[1.5, 3.9, 0.17, CORAL], [-2.6, 3.9, 0.14, '#7FB3A2'], [4.5, 0.9, 0.13, '#8E6FB0']] as const) {
    b.ball(r, { at: [x, 0, z], color });
    b.torus(r * 0.97, 0.018, { at: [x, r, z], color: CREAM, rot: [0.6, 0.4, 0] });
  }
}

function plinth(b: PartBuilder, w: number, d: number, h: number) {
  b.box([w, h, d], { at: [0, 0, 0], color: CREAM, r: 0.05 });
  b.box([w + 0.12, 0.08, d + 0.12], { at: [0, h, 0], color: WOOD, r: 0.03 });
  b.box([w + 0.06, 0.1, d + 0.06], { at: [0, 0, 0], color: GOLD, r: 0.03 });
}

function post(b: PartBuilder, x: number, z: number, from: number, to: number) {
  b.cyl(0.11, 0.11, to - from, { at: [x, from, z], color: ROPE });
  for (let y = from + 0.08; y < to - 0.04; y += 0.1) b.torus(0.112, 0.022, { at: [x, y, z], color: '#C9A56E', rot: [Math.PI / 2, 0, 0] });
}

/** Torre com arranhador e casinha. */
export function drawTower(b: PartBuilder) {
  b.box([1.7, 0.12, 1.3], { at: [0, 0, 0], color: PLUSH, r: 0.05 });
  post(b, -0.6, -0.35, 0.12, 2.3);
  post(b, 0.6, -0.35, 0.12, 1.5);
  post(b, -0.6, 0.4, 0.12, 0.85);
  // Casinha
  b.box([1, 0.72, 0.8], { at: [0.25, 0.12, 0.15], color: PLUSH, r: 0.1 });
  b.cyl(0.26, 0.26, 0.03, { at: [0.25, 0.46, 0.55], color: '#4A3517', rot: [Math.PI / 2, 0, 0], seg: 28 });
  b.torus(0.27, 0.035, { at: [0.25, 0.475, 0.565], color: CORAL });
  // Plataformas
  b.box([0.95, 0.1, 0.75], { at: [-0.45, 0.85, 0.15], color: CORAL, r: 0.045 });
  b.box([1, 0.1, 0.75], { at: [0.45, 1.5, -0.2], color: PLUSH, r: 0.045 });
  b.cyl(0.52, 0.52, 0.1, { at: [-0.5, 2.3, -0.3], color: CORAL, seg: 32 });
  b.torus(0.5, 0.09, { at: [-0.5, 2.42, -0.3], color: PLUSH, rot: [Math.PI / 2, 0, 0] });
  // Bolinha pendurada
  b.cyl(0.01, 0.01, 0.36, { at: [0.8, 1.14, 0.1], color: GOLD, seg: 6 });
  b.ball(0.08, { at: [0.8, 0.99, 0.1], color: HONEY });
}

/** Mochila transportadora, sobre um expositor. */
export function drawBackpack(b: PartBuilder) {
  plinth(b, 1.2, 0.95, 0.62);
  b.box([0.82, 1.02, 0.52], { at: [0, 0.7, 0], color: '#7FB3A2', r: 0.2 });
  b.box([0.6, 0.3, 0.12], { at: [0, 0.8, 0.26], color: '#5E9684', r: 0.05 });
  b.ball(0.27, { at: [0, 1.14, 0.2], color: '#C9E6EC', scale: [1, 1, 0.55], mat: 'glass', seg: 24 });
  b.torus(0.28, 0.035, { at: [0, 1.41, 0.27], color: CREAM });
  // Bichinho dentro da bolha
  b.ball(0.14, { at: [0, 1.2, 0.16], color: '#E8984C' });
  for (const side of [-1, 1]) {
    b.cyl(0, 0.05, 0.1, { at: [side * 0.08, 1.44, 0.16], color: '#E8984C', seg: 4 });
    b.ball(0.02, { at: [side * 0.05, 1.33, 0.29], color: '#231B18' });
    b.box([0.09, 0.8, 0.07], { at: [side * 0.4, 0.8, -0.24], color: GOLD, r: 0.03 });
    b.box([0.1, 0.36, 0.3], { at: [side * 0.44, 0.78, 0], color: '#5E9684', r: 0.05 });
  }
  b.torus(0.12, 0.03, { at: [0, 1.72, 0], color: GOLD, arc: Math.PI });
}

/** Comedouro inclinado de bambu com tigelas de inox. */
export function drawFeeder(b: PartBuilder) {
  plinth(b, 1.55, 0.95, 0.62);
  for (const x of [-0.6, 0.6]) {
    b.box([0.07, 0.4, 0.6], { at: [x, 0.7, 0], color: '#D8AE6C', r: 0.02 });
    b.cyl(0, 0.13, 0.17, { at: [x, 1.08, -0.18], color: '#D8AE6C', seg: 4 });
  }
  b.box([1.28, 0.06, 0.62], { at: [0, 1, 0], color: '#E6C286', rot: [0.22, 0, 0], r: 0.02 });
  for (const x of [-0.31, 0.31]) {
    b.cyl(0.25, 0.18, 0.13, { at: [x, 1, 0.02], color: STEEL, rot: [0.22, 0, 0], mat: 'satin', seg: 28 });
    b.torus(0.25, 0.025, { at: [x, 1.13, 0.03], color: '#EFF2F3', rot: [Math.PI / 2 + 0.22, 0, 0], mat: 'satin' });
  }
  for (let i = 0; i < 9; i++) b.ball(0.045, { at: [-0.31 + Math.cos(i * 2.4) * 0.1, 1.1, 0.03 + Math.sin(i * 2.4) * 0.09], color: '#A8693A', seg: 6 });
  b.cyl(0.19, 0.19, 0.02, { at: [0.31, 1.1, 0.03], color: '#9ED0DA', rot: [0.22, 0, 0], mat: 'satin' });
}

/** Cama arranhador em formato de patinha. */
export function drawPawBed(b: PartBuilder) {
  b.cyl(0.78, 0.68, 0.24, { at: [0, 0.03, 0.16], color: '#D9A866', seg: 40 });
  for (const r of [0.18, 0.34, 0.5]) b.torus(r, 0.02, { at: [0, 0.275, 0.16], color: '#B98146', rot: [Math.PI / 2, 0, 0] });
  b.torus(0.74, 0.09, { at: [0, 0.27, 0.16], color: '#E8C48C', rot: [Math.PI / 2, 0, 0] });
  for (const [x, z] of [[-0.72, -0.5], [-0.27, -0.8], [0.27, -0.8], [0.72, -0.5]]) {
    b.cyl(0.24, 0.21, 0.24, { at: [x, 0.03, z], color: '#E8C48C', seg: 24 });
    b.cyl(0.15, 0.15, 0.02, { at: [x, 0.265, z], color: CORAL, seg: 20 });
  }
}

/** Brinquedo 5 em 1: varinha com pena, sino, escovinha e ponteira de luz. */
export function drawToy(b: PartBuilder) {
  b.cyl(0.32, 0.38, 0.12, { at: [0, 0.03, 0], color: CREAM, seg: 28 });
  b.cyl(0.07, 0.09, 0.42, { at: [0, 0.13, 0], color: CORAL, mat: 'satin' });
  b.cyl(0.03, 0.04, 0.95, { at: [0.14, 0.5, 0], color: STEEL, rot: [0, 0, -0.3], mat: 'satin' });
  b.cyl(0.008, 0.008, 0.5, { at: [0.3, 0.95, 0], color: GOLD, seg: 6 });
  for (let i = 0; i < 5; i++) {
    b.ball(0.13, { at: [0.3 + (i - 2) * 0.05, 0.72, 0], color: ['#F0A7B2', HONEY, '#7FB3A2', CORAL, '#8E6FB0'][i], scale: [0.35, 1.5, 0.2], rot: [0, 0, (i - 2) * 0.32] });
  }
  b.ball(0.07, { at: [0.3, 0.92, 0], color: '#E8CF9A', mat: 'satin' });
  // Peças trocáveis no chão
  b.box([0.3, 0.06, 0.12], { at: [-0.42, 0.03, 0.28], color: '#7FB3A2', rot: [0, 0.5, 0], r: 0.02 });
  for (let i = 0; i < 5; i++) b.box([0.02, 0.04, 0.1], { at: [-0.52 + i * 0.05, 0.08, 0.33 - i * 0.025], color: CREAM });
  b.ball(0.09, { at: [0.42, 0.03, 0.4], color: HONEY, mat: 'satin' });
  b.ball(0.035, { at: [-0.5, 0.04, -0.3], color: '#FF5A4D', mat: 'glow' });
}

/** Caminha saco de dormir com carinha de gato da sorte. */
export function drawSleepingBag(b: PartBuilder) {
  b.ball(0.72, { at: [0, 0.03, -0.12], color: '#FFF9EC', scale: [1, 0.72, 1.1], seg: 28 });
  b.ball(0.45, { at: [0, 0.06, 0.4], color: '#4A3517', scale: [1, 0.72, 0.6], seg: 24 });
  b.torus(0.46, 0.11, { at: [0, 0.4, 0.58], color: CORAL, scale: [1, 0.76, 1] });
  b.box([1, 0.1, 0.72], { at: [0, 0.03, 0.72], color: CORAL, r: 0.045 });
  for (const side of [-1, 1]) {
    b.cyl(0, 0.2, 0.32, { at: [side * 0.4, 0.92, 0.02], color: '#FFF9EC', seg: 4, rot: [0, 0, -side * 0.25] });
    b.cyl(0, 0.11, 0.2, { at: [side * 0.4, 0.94, 0.1], color: '#F0A7B2', seg: 4, rot: [0, 0, -side * 0.25] });
    b.box([0.17, 0.035, 0.03], { at: [side * 0.24, 0.93, 0.44], color: '#4A3517', rot: [-0.5, 0, side * 0.25], r: 0.012 });
  }
  b.ball(0.045, { at: [0, 0.86, 0.5], color: '#D9707A' });
  b.ball(0.09, { at: [0, 0.72, 0.66], color: HONEY, mat: 'satin' });
  // Patinha levantada
  b.cyl(0.13, 0.15, 0.5, { at: [0.68, 0.62, 0.05], color: '#FFF9EC', rot: [0, 0, -0.15] });
  b.ball(0.17, { at: [0.74, 1.02, 0.05], color: '#FFF9EC' });
}

export function drawCounter(b: PartBuilder) {
  b.box([2.3, 0.98, 0.72], { at: [0, 0, 0], color: '#D99A6C', r: 0.05 });
  for (let i = 0; i < 9; i++) b.box([0.16, 0.8, 0.03], { at: [-0.96 + i * 0.24, 0.1, 0.37], color: '#E8B48D', r: 0.012 });
  b.box([2.46, 0.09, 0.88], { at: [0, 0.98, 0], color: CREAM, r: 0.03 });
  // Caixa registradora, sacolinha e sino
  b.box([0.5, 0.2, 0.42], { at: [-0.68, 1.07, 0], color: CORAL, r: 0.04 });
  b.box([0.44, 0.3, 0.06], { at: [-0.68, 1.26, -0.06], color: '#4A3517', rot: [-0.3, 0, 0], r: 0.02 });
  b.box([0.34, 0.42, 0.2], { at: [0.62, 1.07, 0.05], color: HONEY, r: 0.02 });
  b.torus(0.08, 0.014, { at: [0.62, 1.49, 0.05], color: GOLD, arc: Math.PI });
  b.ball(0.08, { at: [0.12, 1.07, 0.18], color: '#E8CF9A', scale: [1, 0.8, 1], mat: 'satin' });
}

export const drawShopSign: Draw2D = (ctx, w, h, fonts) => {
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 ${h * 0.6}px ${fonts.display}`;
  ctx.fillStyle = '#8A3A1E';
  ctx.fillText(pages.inzaggi.hero.title.replaceAll('*', ''), w / 2, h * 0.5);
};

export const drawDaySky: Draw2D = (ctx, w, h) => {
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#9FD3E6');
  sky.addColorStop(1, '#FCEBCB');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#FFFDF6';
  for (const [x, y, r] of [[0.2, 0.25, 0.07], [0.28, 0.22, 0.09], [0.36, 0.26, 0.06], [0.68, 0.38, 0.06], [0.75, 0.35, 0.08], [0.82, 0.39, 0.05]]) {
    ctx.beginPath(); ctx.arc(w * x, h * y, w * r, 0, Math.PI * 2); ctx.fill();
  }
  for (const [x, r, color] of [[0.1, 0.2, '#8DBB7C'], [0.45, 0.26, '#A5C98D'], [0.85, 0.24, '#8DBB7C'], [0.64, 0.16, '#F2B3BF']] as const) {
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(w * x, h * 1.08, w * r, 0, Math.PI * 2); ctx.fill();
  }
};
