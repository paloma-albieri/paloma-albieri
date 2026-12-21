import type { Draw2D } from '../assets/CanvasPlane';
import type { PartBuilder } from '../assets/PartBuilder';
import { roomShell } from './shell';
import { plant } from './sitesModels';
import { drawRingLight } from './socialModels';

/** BLOCKOUT do estúdio de UGC. Modelos próprios; embalagens sem marca nenhuma. */
const PLUM = '#4E3262';
const LILAC = '#C7B6E8';
const PINK = '#EE97A8';
const CREAM = '#FAF6EC';
const GOLD = '#D9B468';
const WOOD = '#C08A5C';
const DARK = '#2F2934';
const GLOW = '#FFF1CF';
const MINT = '#A8D8CB';

export function drawUgcShell(b: PartBuilder) {
  roomShell(b, { base: '#3D2850', floor: '#D9AE88', wall: '#EFE4F7', panel: '#8E74B0', slat: '#A088C0', trim: '#FFFDF6' }, [1.5, 0.8]);
}

export function drawUgcDecor(b: PartBuilder) {
  // Tapetes: conversa e mini estúdio
  b.cyl(2, 2, 0.035, { at: [-1.8, 0, 2], color: PLUM, seg: 48 });
  b.cyl(1.84, 1.84, 0.04, { at: [-1.8, 0, 2], color: '#F6DDE4', seg: 48 });
  b.cyl(1.7, 1.7, 0.04, { at: [2.4, 0, 0.6], color: LILAC, seg: 48 });
  b.group([5.6, 0, 4.2], 0, () => plant(b, 1.1, PINK));
  b.group([-5.7, 0, -4.1], 0, () => plant(b, 1.1, CREAM));
  b.group([-1.9, 0, -3.5], 0.2, () => drawRingLight(b));
  for (let i = 0; i < 25; i++) b.ball(0.05, { at: [-6 + i * 0.5, 4.1 - Math.abs(Math.sin((i / 24) * Math.PI * 3)) * 0.24, -4.72], color: '#FFD98A', mat: 'glow', seg: 8 });
}

/** Batom aberto. */
export function drawLipstick(b: PartBuilder, at: [number, number, number], s: number, color: string) {
  b.group(at, 0, () => {
    b.cyl(0.15, 0.15, 0.34, { at: [0, 0, 0], color: DARK, seg: 24, mat: 'satin' });
    b.cyl(0.125, 0.125, 0.2, { at: [0, 0.34, 0], color: GOLD, seg: 24, mat: 'satin' });
    b.cyl(0.1, 0.1, 0.2, { at: [0, 0.54, 0], color, seg: 24, mat: 'satin' });
    b.ball(0.1, { at: [0, 0.64, 0], color, scale: [1, 1.3, 1], seg: 18, mat: 'satin' });
  }, s);
}

/** Penteadeira com espelho iluminado, batons, pincéis e paleta. */
export function drawVanity(b: PartBuilder) {
  b.box([2.3, 0.12, 0.85], { at: [0, 0.82, 0], color: CREAM, r: 0.04 });
  for (const x of [-0.8, 0.8]) {
    b.box([0.6, 0.8, 0.72], { at: [x, 0.04, 0], color: PINK, r: 0.05 });
    for (const y of [0.16, 0.5]) {
      b.box([0.5, 0.28, 0.03], { at: [x, y, 0.36], color: '#F6C3CD', r: 0.01 });
      b.ball(0.035, { at: [x, y + 0.11, 0.39], color: GOLD, mat: 'satin', seg: 10 });
    }
  }
  b.box([1.7, 1.5, 0.1], { at: [0, 1.02, -0.3], color: CREAM, r: 0.05 });
  b.box([1.36, 1.18, 0.03], { at: [0, 1.18, -0.24], color: '#D3EAEE', r: 0.01, mat: 'satin' });
  for (let i = 0; i < 5; i++) {
    for (const x of [-0.77, 0.77]) b.ball(0.055, { at: [x, 1.14 + i * 0.29, -0.24], color: GLOW, mat: 'glow', seg: 10 });
    if (i > 0 && i < 4) b.ball(0.055, { at: [-0.77 + i * 0.385, 2.41, -0.24], color: GLOW, mat: 'glow', seg: 10 });
  }
  drawLipstick(b, [-0.85, 0.94, 0.15], 0.75, '#C9364B');
  drawLipstick(b, [-0.6, 0.94, 0.22], 0.62, '#E2856E');
  // Paleta aberta e pote de pincéis
  b.box([0.6, 0.05, 0.34], { at: [0.05, 0.94, 0.2], color: DARK, r: 0.02 });
  for (let i = 0; i < 6; i++) b.cyl(0.06, 0.06, 0.02, { at: [-0.13 + (i % 3) * 0.18, 0.985, 0.12 + Math.floor(i / 3) * 0.15], color: [PINK, '#C98BA8', GOLD, '#E2856E', '#8A5A36', LILAC][i], seg: 14 });
  b.cyl(0.13, 0.11, 0.24, { at: [0.82, 0.94, 0.05], color: LILAC, mat: 'satin' });
  for (let i = 0; i < 4; i++) {
    const [x, z] = [0.76 + (i % 2) * 0.12, Math.floor(i / 2) * 0.1];
    b.cyl(0.014, 0.014, 0.4, { at: [x, 1, z], color: WOOD, seg: 6 });
    b.ball(0.05, { at: [x, 1.38, z], color: i % 2 ? PINK : '#8A5A36', scale: [1, 1.5, 1], seg: 10 });
  }
  b.cyl(0.36, 0.33, 0.16, { at: [0, 0.42, 0.85], color: PLUM, seg: 28 });
  b.cyl(0.06, 0.24, 0.42, { at: [0, 0, 0.85], color: GOLD, mat: 'satin' });
}

/** Bancada de skincare: frascos grandes, creme e toalhas. */
export function drawSkincare(b: PartBuilder) {
  b.box([2.3, 0.7, 0.85], { at: [0, 0, 0], color: '#EAF4EF', r: 0.06 });
  b.box([2.4, 0.08, 0.95], { at: [0, 0.7, 0], color: WOOD, r: 0.03 });
  for (let i = 0; i < 8; i++) b.box([0.05, 0.54, 0.03], { at: [-0.98 + i * 0.28, 0.08, 0.43], color: MINT });
  // Sérum com conta-gotas
  b.cyl(0.24, 0.24, 0.6, { at: [-0.75, 0.78, 0], color: '#E9A65A', seg: 28, mat: 'satin' });
  b.box([0.3, 0.3, 0.02], { at: [-0.75, 0.9, 0.24], color: CREAM });
  b.cyl(0.11, 0.14, 0.14, { at: [-0.75, 1.38, 0], color: DARK, seg: 20 });
  b.ball(0.12, { at: [-0.75, 1.5, 0], color: DARK, scale: [0.9, 1.4, 0.9], seg: 16 });
  // Hidratante com pump
  b.cyl(0.21, 0.21, 0.85, { at: [-0.18, 0.78, -0.08], color: LILAC, seg: 28, mat: 'satin' });
  b.cyl(0.05, 0.05, 0.2, { at: [-0.18, 1.63, -0.08], color: CREAM });
  b.box([0.14, 0.07, 0.32], { at: [-0.18, 1.8, 0.02], color: CREAM, r: 0.03 });
  // Pote de creme aberto
  b.cyl(0.28, 0.26, 0.26, { at: [0.38, 0.78, 0.1], color: MINT, seg: 30, mat: 'satin' });
  b.cyl(0.24, 0.24, 0.03, { at: [0.38, 1.03, 0.1], color: '#FFFDF6', seg: 28 });
  b.cyl(0, 0.13, 0.13, { at: [0.38, 1.05, 0.1], color: '#FFFDF6', seg: 18 });
  // Toalhas e folhinhas
  for (let i = 0; i < 3; i++) b.cyl(0.11, 0.11, 0.5, { at: [0.86, 0.66 + (i === 2 ? 0.19 : 0), (i === 2 ? -0.05 : i * 0.22 - 0.16)], color: i % 2 ? PINK : CREAM, rot: [0, 0, Math.PI / 2], seg: 18 });
  // Prateleira na parede
  b.box([2.1, 0.07, 0.3], { at: [0, 2.35, -0.32], color: WOOD, r: 0.02 });
  for (const [x, h, color] of [[-0.8, 0.34, PINK], [-0.5, 0.24, MINT], [-0.24, 0.42, CREAM], [0.72, 0.28, LILAC]] as const) b.cyl(0.1, 0.1, h, { at: [x, 2.42, -0.32], color, seg: 18, mat: 'satin' });
  b.cyl(0.13, 0.1, 0.18, { at: [0.28, 2.42, -0.32], color: '#D08A6C' });
  b.foliage(0.22, { at: [0.28, 2.54, -0.32], color: '#6E9A5C', blobs: 5 });
}

/** Arara de roupas com sapatos e bolsa. */
export function drawRack(b: PartBuilder) {
  for (const x of [-1.05, 1.05]) {
    b.cyl(0.035, 0.035, 1.95, { at: [x, 0.08, 0], color: GOLD, mat: 'satin' });
    b.box([0.08, 0.08, 0.7], { at: [x, 0, 0], color: GOLD, r: 0.03, mat: 'satin' });
  }
  b.cyl(0.035, 0.035, 2.2, { at: [0, 0.93, 0], color: GOLD, rot: [0, 0, Math.PI / 2], mat: 'satin' });
  const clothes = [[PINK, 1.05], ['#7A9CC6', 0.75], [CREAM, 0.8], [PLUM, 1.15], ['#E9B65F', 0.7], [MINT, 0.95]] as const;
  clothes.forEach(([color, length], i) => {
    const x = -0.8 + i * 0.32;
    b.torus(0.05, 0.012, { at: [x, 2.0, 0], color: DARK, rot: [0, Math.PI / 2, 0] });
    // Ombros e corpo vistos de lado no cabide
    b.box([0.12, 0.16, 0.56], { at: [x, 1.76, 0], color, r: 0.05 });
    b.box([0.16, length, 0.46], { at: [x, 1.8 - length, 0], color, r: 0.05 });
    if (length > 0.9) b.box([0.2, 0.3, 0.6], { at: [x, 1.8 - length, 0], color, r: 0.05 });
  });
  for (const [x, color] of [[-0.55, '#C9364B'], [-0.32, '#C9364B'], [0.1, CREAM], [0.33, CREAM]] as const) {
    b.box([0.16, 0.1, 0.36], { at: [x, 0, 0.1], color, r: 0.04 });
    b.box([0.15, 0.14, 0.16], { at: [x, 0.06, 0], color, r: 0.04 });
  }
  b.box([0.42, 0.32, 0.2], { at: [0.75, 0, 0.12], color: '#8A5A36', r: 0.05 });
  b.torus(0.14, 0.022, { at: [0.75, 0.32, 0.12], color: '#8A5A36', arc: Math.PI });
}

/** Bancada de tech: fone, relógio, celular no suporte e caixinha de som. */
export function drawTechDesk(b: PartBuilder) {
  b.box([2.3, 0.1, 0.9], { at: [0, 0.76, 0], color: DARK, r: 0.03 });
  for (const x of [-1, 1]) b.box([0.1, 0.76, 0.8], { at: [x, 0, 0], color: PLUM, r: 0.02 });
  b.box([2.2, 0.03, 0.04], { at: [0, 0.74, 0.46], color: LILAC, mat: 'glow' });
  // Fone no suporte
  b.cyl(0.18, 0.2, 0.05, { at: [-0.75, 0.86, 0], color: GOLD, mat: 'satin' });
  b.cyl(0.03, 0.03, 0.6, { at: [-0.75, 0.9, 0], color: GOLD, mat: 'satin' });
  b.torus(0.26, 0.045, { at: [-0.75, 1.3, 0], color: PINK, arc: Math.PI, mat: 'satin' });
  for (const x of [-1.01, -0.49]) b.cyl(0.13, 0.13, 0.11, { at: [x, 1.18, 0], color: PINK, rot: [0, 0, Math.PI / 2], seg: 20, mat: 'satin' });
  // Celular filmando na vertical
  b.box([0.5, 0.95, 0.06], { at: [0.02, 0.96, -0.05], color: '#1F1B24', rot: [-0.1, 0, 0], r: 0.03, mat: 'satin' });
  b.box([0.42, 0.83, 0.02], { at: [0.02, 1.02, -0.015], color: LILAC, rot: [-0.1, 0, 0], mat: 'glow' });
  b.ball(0.045, { at: [0.02, 1.08, 0.03], color: '#C9364B', mat: 'glow', seg: 10 });
  b.box([0.5, 0.08, 0.3], { at: [0.02, 0.86, 0], color: CREAM, r: 0.03 });
  // Relógio e caixinha de som
  b.torus(0.13, 0.04, { at: [0.52, 0.9, 0.12], color: MINT, rot: [0, 0.3, 0] });
  b.box([0.17, 0.19, 0.05], { at: [0.55, 0.94, 0.25], color: '#1F1B24', r: 0.03, rot: [0, 0.3, 0], mat: 'satin' });
  b.cyl(0.19, 0.19, 0.46, { at: [0.88, 0.86, -0.08], color: '#7A9CC6', seg: 24 });
  b.torus(0.19, 0.022, { at: [0.88, 1.3, -0.08], color: GLOW, rot: [Math.PI / 2, 0, 0], mat: 'glow' });
}

/** Três telas verticais: o lugar dos primeiros vídeos. */
export function drawVideoWall(b: PartBuilder) {
  for (const [i, color] of [PINK, LILAC, MINT].entries()) {
    b.box([1, 1.84, 0.06], { at: [-1.1 + i * 1.1, 1.46, -0.02], color, r: 0.03, mat: 'glow' });
    b.box([0.92, 1.76, 0.1], { at: [-1.1 + i * 1.1, 1.5, 0], color: DARK, r: 0.045, mat: 'satin' });
  }
}

/** Caixa de produto aberta sobre um tablado redondo. */
export function drawProductBox(b: PartBuilder) {
  b.cyl(0.95, 1, 0.16, { at: [0, 0, 0], color: CREAM, seg: 40 });
  b.torus(0.96, 0.025, { at: [0, 0.14, 0], color: GOLD, rot: [Math.PI / 2, 0, 0], mat: 'satin' });
  b.box([1, 0.66, 0.8], { at: [0, 0.16, 0], color: '#D9A877', r: 0.03 });
  b.box([0.9, 0.02, 0.7], { at: [0, 0.82, 0], color: '#8A5A36' });
  b.box([0.16, 0.67, 0.82], { at: [0, 0.16, 0], color: PINK });
  for (const side of [-1, 1]) {
    b.box([0.5, 0.03, 0.8], { at: [side * 0.7, 0.92, 0], color: '#E3B78A', rot: [0, 0, side * 0.5] });
    b.box([1, 0.03, 0.34], { at: [0, 0.88, side * 0.53], color: '#E3B78A', rot: [-side * 0.5, 0, 0] });
  }
  for (let i = 0; i < 12; i++) b.box([0.18, 0.03, 0.05], { at: [(b.random() - 0.5) * 0.75, 0.84, (b.random() - 0.5) * 0.55], color: i % 2 ? LILAC : '#F6DDE4', rot: [0, b.random() * 3, 0.3] });
  drawLipstick(b, [-0.25, 0.8, 0.05], 0.85, '#C9364B');
  b.cyl(0.15, 0.15, 0.4, { at: [0.2, 0.8, -0.05], color: MINT, seg: 22, mat: 'satin' });
  b.cyl(0.07, 0.07, 0.12, { at: [0.2, 1.2, -0.05], color: CREAM });
}

/** Cavalete com o passo a passo; o desenho é um CanvasPlane. */
export function drawShotBoard(b: PartBuilder) {
  for (const x of [-0.5, 0.5]) b.box([0.07, 2.2, 0.07], { at: [x, 0, 0], color: WOOD, rot: [-0.06, 0, 0] });
  b.box([0.07, 2, 0.07], { at: [0, 0, -0.42], color: WOOD, rot: [0.18, 0, 0] });
  b.box([1.5, 1.5, 0.07], { at: [0, 0.75, 0.08], color: PLUM, r: 0.03 });
  b.box([1.6, 0.07, 0.18], { at: [0, 0.68, 0.12], color: WOOD, r: 0.02 });
}

/** Câmera de estúdio no tripé, com luz e microfone. */
export function drawStudioCamera(b: PartBuilder) {
  for (let i = 0; i < 3; i++) {
    const angle = (i / 3) * Math.PI * 2;
    b.cyl(0.03, 0.025, 1.15, { at: [Math.sin(angle) * 0.22, 0, Math.cos(angle) * 0.22], color: DARK, rot: [-Math.cos(angle) * 0.34, 0, Math.sin(angle) * 0.34] });
  }
  b.box([0.62, 0.42, 0.34], { at: [0, 1.12, 0], color: PLUM, r: 0.07, mat: 'satin' });
  b.box([0.24, 0.12, 0.24], { at: [0, 1.52, 0], color: DARK, r: 0.03 });
  b.cyl(0.18, 0.18, 0.28, { at: [0, 1.17, 0.28], color: DARK, rot: [Math.PI / 2, 0, 0], seg: 26, mat: 'satin' });
  b.cyl(0.13, 0.13, 0.02, { at: [0, 1.32, 0.43], color: '#7FB4C4', rot: [Math.PI / 2, 0, 0], seg: 22, mat: 'satin' });
  b.box([0.36, 0.24, 0.02], { at: [0, 1.2, -0.18], color: LILAC, mat: 'glow' });
  b.ball(0.035, { at: [0.22, 1.5, 0.1], color: '#FF6B6B', mat: 'glow', seg: 8 });
}

const center = (ctx: CanvasRenderingContext2D) => { ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; };

export const drawRealLife: Draw2D = (ctx, w, h, fonts) => {
  center(ctx); ctx.fillStyle = '#4E3262';
  ctx.font = `700 ${h * 0.4}px ${fonts.display}`; ctx.fillText('Vida real,', w / 2, h * 0.28, w * 0.96);
  ctx.fillStyle = '#B0526E'; ctx.fillText('sem filtro enganoso', w / 2, h * 0.74, w * 0.96);
};

/** Tela à espera de um vídeo. A frase avisa que o lugar está livre. */
export const videoSlots: Draw2D[] = [['1º', 'beleza', '#EE97A8'], ['2º', 'moda', '#C7B6E8'], ['3º', 'sua marca', '#A8D8CB']].map(([order, label, color]) => (ctx, w, h, fonts) => {
  ctx.fillStyle = '#FFF9EC'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = color; ctx.fillRect(0, 0, w, h * 0.62);
  center(ctx); ctx.fillStyle = '#4E3262';
  ctx.font = `700 ${w * 0.4}px ${fonts.display}`; ctx.fillText(order, w / 2, h * 0.27);
  ctx.font = `700 ${w * 0.16}px ${fonts.body}`; ctx.fillText('vídeo', w / 2, h * 0.46);
  ctx.fillText(label, w / 2, h * 0.74, w * 0.9);
  ctx.font = `600 ${w * 0.11}px ${fonts.body}`; ctx.fillText('lugar reservado', w / 2, h * 0.87, w * 0.9);
});

/** Quatro passos, com os títulos que vêm do conteúdo. */
export const drawSteps = (steps: string[]): Draw2D => (ctx, w, h, fonts) => {
  ctx.fillStyle = '#FFF9EC'; ctx.fillRect(0, 0, w, h);
  steps.forEach((step, i) => {
    const y = h * (0.15 + i * 0.235);
    ctx.fillStyle = ['#EE97A8', '#E9B65F', '#A8D8CB', '#C7B6E8'][i % 4]; ctx.beginPath(); ctx.arc(w * 0.16, y, h * 0.085, 0, Math.PI * 2); ctx.fill();
    center(ctx); ctx.fillStyle = '#4E3262'; ctx.font = `700 ${h * 0.1}px ${fonts.body}`; ctx.fillText(String(i + 1), w * 0.16, y + h * 0.005);
    ctx.textAlign = 'left'; ctx.fillText(step, w * 0.32, y + h * 0.005, w * 0.64);
  });
};
