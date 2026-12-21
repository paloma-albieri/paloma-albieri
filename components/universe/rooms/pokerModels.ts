import type { Draw2D } from '../assets/CanvasPlane';
import type { PartBuilder } from '../assets/PartBuilder';
import { roomShell } from './shell';
import { plant } from './sitesModels';

/** BLOCKOUT do estúdio do PokerCat. Modelos próprios; baralho com desenho genérico. */
const COAL = '#2F2934';
const RED = '#C9364B';
const GOLD = '#D9A441';
const CREAM = '#FAF1DF';
const FELT = '#1F7A5C';
const WOOD = '#8A5236';
const STEEL = '#9AA3A8';

/** Ficha. standing = de pé, com a face voltada para +z e o centro em `at`. */
export function drawChip(b: PartBuilder, at: [number, number, number], r: number, color: string, standing = false) {
  const h = r * 0.2;
  const turn = standing ? Math.PI / 2 : 0;
  const place = (x: number, y: number, z: number): [number, number, number] => (standing ? [at[0] + x, at[1] - z - h / 2, at[2] + y] : [at[0] + x, at[1] + y, at[2] + z]);
  b.cyl(r, r, h, { at: place(0, 0, 0), color, rot: [turn, 0, 0], seg: 36, mat: 'satin' });
  b.cyl(r * 0.62, r * 0.62, h * 1.12, { at: place(0, standing ? 0 : -h * 0.06, 0), color: CREAM, rot: [turn, 0, 0], seg: 30 });
  b.cyl(r * 0.5, r * 0.5, h * 1.2, { at: place(0, standing ? 0 : -h * 0.1, 0), color, rot: [turn, 0, 0], seg: 30 });
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const [x, z] = [Math.cos(angle) * r * 0.84, Math.sin(angle) * r * 0.84];
    if (standing) b.box([r * 0.34, r * 0.24, h * 1.1], { at: [at[0] + x, at[1] + z - r * 0.12, at[2]], color: CREAM, rot: [0, 0, angle] });
    else b.box([r * 0.34, h * 1.1, r * 0.24], { at: [at[0] + x, at[1] - h * 0.05, at[2] + z], color: CREAM, rot: [0, -angle, 0] });
  }
}

export function drawPokerShell(b: PartBuilder) {
  roomShell(b, { base: '#241F29', floor: '#A9714F', wall: '#5B4A5E', panel: '#1F6B52', slat: '#2A8567', trim: '#E3C07A' }, [1.5, 0.8]);
}

export function drawPokerDecor(b: PartBuilder) {
  b.cyl(2.35, 2.35, 0.035, { at: [-2.3, 0, 0.6], color: RED, seg: 48 });
  b.cyl(2.15, 2.15, 0.04, { at: [-2.3, 0, 0.6], color: '#4A3E50', seg: 48 });
  b.box([4, 0.035, 3], { at: [3.1, 0, 2.1], color: '#E3C07A', r: 0.015 });
  b.box([3.7, 0.04, 2.7], { at: [3.1, 0, 2.1], color: '#7A2436', r: 0.015 });
  b.group([5.6, 0, 4.5], 0, () => plant(b, 0.9, GOLD));
  b.group([-5.6, 0, -4.1], 0, () => plant(b, 1.05, RED));
  // Espuma acústica na parede esquerda
  for (let row = 0; row < 3; row++) for (let col = 0; col < 5; col++) {
    b.box([0.08, 0.5, 0.5], { at: [-6.18, 1.5 + row * 0.56, 1.7 + col * 0.56], color: (row + col) % 2 ? '#3E3444' : '#7A2436', r: 0.035 });
  }
  for (let i = 0; i < 25; i++) b.ball(0.05, { at: [-6 + i * 0.5, 4.05 - Math.abs(Math.sin((i / 24) * Math.PI * 3)) * 0.28, -4.72], color: '#FFD98A', mat: 'glow', seg: 8 });
  // Câmera e refletor de estúdio
  b.group([0.35, 0, 3.6], 2.6, () => {
    for (let i = 0; i < 3; i++) {
      const angle = (i / 3) * Math.PI * 2;
      b.cyl(0.03, 0.025, 1.15, { at: [Math.sin(angle) * 0.22, 0, Math.cos(angle) * 0.22], color: COAL, rot: [-Math.cos(angle) * 0.34, 0, Math.sin(angle) * 0.34] });
    }
    b.box([0.5, 0.34, 0.34], { at: [0, 1.12, 0], color: COAL, r: 0.06, mat: 'satin' });
    b.cyl(0.13, 0.13, 0.24, { at: [0, 1.17, 0.26], color: '#443A4A', rot: [Math.PI / 2, 0, 0], mat: 'satin' });
    b.ball(0.035, { at: [0.2, 1.4, 0.1], color: '#FF6B6B', mat: 'glow', seg: 8 });
  });
}

/** Apresentador: gato sentado numa poltrona, de viseira, fones e gravata-borboleta. */
export function drawHostCat(b: PartBuilder) {
  const fur = '#4A4648';
  b.box([1.25, 0.42, 1.05], { at: [0, 0.14, 0], color: RED, r: 0.12 });
  b.box([1.25, 1.35, 0.28], { at: [0, 0.4, -0.42], color: RED, r: 0.13 });
  for (const x of [-0.6, 0.6]) b.box([0.24, 0.44, 1.05], { at: [x, 0.38, 0], color: '#A82A3E', r: 0.1 });
  // Corpo, patas e rabo
  b.ball(0.38, { at: [0, 0.5, 0], color: fur, scale: [0.95, 1.2, 0.9], seg: 22 });
  b.ball(0.24, { at: [0, 0.58, 0.18], color: '#F3ECDF', scale: [0.9, 1.2, 0.8], seg: 18 });
  for (const x of [-0.18, 0.18]) b.ball(0.13, { at: [x, 0.54, 0.38], color: '#F3ECDF', scale: [1, 0.7, 1.4], seg: 14 });
  for (let i = 0; i < 7; i++) b.ball(0.07, { at: [0.36 + Math.sin(i * 0.4) * 0.14, 0.56 + i * 0.09, -0.12], color: i > 4 ? '#F3ECDF' : fur, seg: 10 });
  // Cabeça
  b.ball(0.4, { at: [0, 1.08, 0.08], color: fur, scale: [1.12, 0.95, 0.95], seg: 26 });
  b.ball(0.17, { at: [0, 1.2, 0.39], color: '#F3ECDF', scale: [1.2, 0.7, 0.7], seg: 16 });
  b.ball(0.04, { at: [0, 1.36, 0.51], color: '#D9707A', seg: 10 });
  for (const side of [-1, 1]) {
    b.cyl(0, 0.17, 0.3, { at: [side * 0.27, 1.74, 0.02], color: fur, seg: 4, rot: [0, 0, -side * 0.22] });
    b.ball(0.08, { at: [side * 0.18, 1.4, 0.42], color: '#F2C230', scale: [1.1, 0.8, 0.5], mat: 'satin', seg: 12 });
    b.ball(0.042, { at: [side * 0.18, 1.44, 0.465], color: '#231B18', scale: [0.7, 1, 0.5], seg: 8 });
    b.cyl(0.13, 0.13, 0.1, { at: [side * 0.47, 1.42, 0.06], color: GOLD, rot: [0, 0, Math.PI / 2], seg: 20, mat: 'satin' });
    b.box([0.17, 0.13, 0.06], { at: [side * 0.1, 0.98, 0.36], color: GOLD, rot: [0, 0, side * 0.3], r: 0.02 });
  }
  b.torus(0.47, 0.035, { at: [0, 1.48, 0.04], color: GOLD, arc: Math.PI, mat: 'satin' });
  // Viseira verde
  b.torus(0.33, 0.045, { at: [0, 1.7, 0.04], color: FELT, rot: [Math.PI / 2 - 0.25, 0, 0], scale: [1.08, 1, 1] });
  b.cyl(0.3, 0.32, 0.03, { at: [0, 1.72, 0.24], color: '#2FA97F', rot: [-0.3, 0, 0], scale: [1, 1, 0.6], seg: 26, mat: 'satin' });
}

/** Mesa de podcast: dois microfones, xícaras e a poltrona do convidado. */
export function drawPodcastDesk(b: PartBuilder) {
  b.cyl(0.85, 0.85, 0.08, { at: [0, 0.62, 0], color: WOOD, seg: 40 });
  b.torus(0.85, 0.045, { at: [0, 0.66, 0], color: GOLD, rot: [Math.PI / 2, 0, 0], mat: 'satin' });
  b.cyl(0.1, 0.34, 0.62, { at: [0, 0, 0], color: COAL });
  for (const [x, z, lean] of [[-0.3, -0.3, -0.3], [0.42, 0.12, 0.3]] as const) {
    b.cyl(0.13, 0.15, 0.04, { at: [x, 0.7, z], color: COAL, seg: 20 });
    b.cyl(0.02, 0.02, 0.36, { at: [x, 0.72, z], color: STEEL, mat: 'satin' });
    b.cyl(0.085, 0.07, 0.17, { at: [x, 1.02, z], color: COAL, rot: [0, 0, lean], mat: 'satin' });
    b.ball(0.095, { at: [x - lean * 0.24, 1.12, z], color: STEEL, seg: 14, mat: 'satin' });
  }
  for (const [x, z] of [[-0.36, 0.3], [0.1, 0.5]]) {
    b.cyl(0.085, 0.07, 0.14, { at: [x, 0.7, z], color: x < 0 ? RED : CREAM, mat: 'satin' });
    b.cyl(0.07, 0.07, 0.01, { at: [x, 0.835, z], color: '#3B2518' });
  }
  // Convidado
  b.group([1.35, 0, 0.1], -Math.PI / 2, () => {
    b.box([0.9, 0.34, 0.8], { at: [0, 0.12, 0], color: FELT, r: 0.1 });
    b.box([0.9, 0.66, 0.24], { at: [0, 0.36, -0.32], color: FELT, r: 0.1 });
    for (const side of [-0.42, 0.42]) b.box([0.18, 0.34, 0.8], { at: [side, 0.32, 0], color: '#19644B', r: 0.07 });
  });
}

/** Mesa oval de feltro com cartas, fichas e banquetas. */
export function drawPokerTable(b: PartBuilder) {
  b.cyl(1.35, 1.35, 0.14, { at: [0, 0.66, 0], color: WOOD, scale: [1, 1, 0.66], seg: 48 });
  b.cyl(1.2, 1.2, 0.03, { at: [0, 0.79, 0], color: FELT, scale: [1, 1, 0.62], seg: 48 });
  for (const x of [-0.6, 0.6]) b.cyl(0.14, 0.26, 0.66, { at: [x, 0, 0], color: COAL });
  for (let i = 0; i < 5; i++) {
    b.box([0.2, 0.012, 0.28], { at: [-0.5 + i * 0.25, 0.82, -0.08], color: '#FFFDF6', r: 0.004 });
    b.box([0.08, 0.008, 0.1], { at: [-0.5 + i * 0.25, 0.832, -0.08], color: i % 2 ? RED : COAL, rot: [0, Math.PI / 4, 0] });
  }
  for (const [x, z, count, color] of [[-0.75, 0.2, 5, RED], [-0.55, 0.32, 3, GOLD], [0.72, 0.24, 6, '#3C6E9E'], [0.5, 0.36, 2, CREAM], [0.05, 0.36, 4, RED]] as const) {
    for (let i = 0; i < count; i++) b.cyl(0.085, 0.085, 0.035, { at: [x, 0.82 + i * 0.038, z], color, vary: 0.05, seg: 18 });
  }
  for (const [x, z] of [[-1, 1.12], [0.05, 1.3], [1.05, 1.1], [-1.72, 0]]) {
    b.cyl(0.26, 0.24, 0.12, { at: [x, 0.42, z], color: RED, seg: 24 });
    b.cyl(0.05, 0.16, 0.42, { at: [x, 0, z], color: GOLD, mat: 'satin' });
  }
}

/** Livro gigante no pedestal: o guia para iniciantes. */
export function drawGuide(b: PartBuilder) {
  b.cyl(0.5, 0.58, 0.5, { at: [0, 0, 0], color: COAL, seg: 32 });
  b.torus(0.5, 0.035, { at: [0, 0.5, 0], color: GOLD, rot: [Math.PI / 2, 0, 0], mat: 'satin' });
  b.group([0, 0.55, 0], 0, () => {
    b.box([0.95, 1.25, 0.26], { at: [0, 0, 0], color: FELT, r: 0.04 });
    b.box([0.9, 1.17, 0.2], { at: [0.05, 0.04, 0], color: '#FFFDF6' });
    b.box([0.14, 1.26, 0.28], { at: [-0.44, 0, 0], color: '#19644B', r: 0.03 });
  });
}

/** Totem de stickers: moldura para as figurinhas desenhadas em CanvasPlane. */
export function drawStickerBoard(b: PartBuilder) {
  b.box([2.1, 2, 0.1], { at: [0, 1.6, 0], color: GOLD, r: 0.05, mat: 'satin' });
  b.box([1.9, 0.5, 0.6], { at: [0, 0, 0.36], color: '#7A2436', r: 0.05 });
  b.box([2, 0.07, 0.7], { at: [0, 0.5, 0.36], color: WOOD, r: 0.02 });
  for (let i = 0; i < 4; i++) b.box([0.34, 0.03 + i * 0.03, 0.4], { at: [-0.66 + i * 0.44, 0.57, 0.36], color: ['#EE97A8', GOLD, '#2FA97F', '#7A9CC6'][i], r: 0.01 });
}

/** Tela grande do canal, com rack de som. A imagem é um CanvasPlane. */
export function drawChannelScreen(b: PartBuilder) {
  b.box([3.5, 2.1, 0.12], { at: [0, 1.6, 0], color: COAL, r: 0.05, mat: 'satin' });
  b.box([3.2, 0.5, 0.6], { at: [0, 0, 0.36], color: '#443A4A', r: 0.04 });
  for (const x of [-1.25, 1.25]) {
    b.cyl(0.18, 0.18, 0.03, { at: [x, 0.25, 0.66], color: COAL, rot: [Math.PI / 2, 0, 0], seg: 22 });
    b.cyl(0.08, 0.08, 0.04, { at: [x, 0.25, 0.67], color: GOLD, rot: [Math.PI / 2, 0, 0], seg: 16 });
  }
  for (let i = 0; i < 8; i++) b.box([0.05, 0.08 + ((i * 5) % 4) * 0.05, 0.02], { at: [-0.42 + i * 0.12, 0.14, 0.67], color: '#2FA97F', mat: 'glow' });
}

/** Moldura da lousa de aula. */
export function drawLessonBoard(b: PartBuilder) {
  b.box([2.7, 1.9, 0.1], { at: [0, 1.65, 0], color: WOOD, r: 0.05 });
  b.box([2.2, 0.06, 0.16], { at: [0, 1.6, 0.1], color: WOOD, r: 0.02 });
  for (const [x, color] of [[-0.6, CREAM], [-0.4, '#EE97A8'], [0.5, GOLD]] as const) b.cyl(0.025, 0.025, 0.14, { at: [x, 1.68, 0.12], color, rot: [0, 0, Math.PI / 2], seg: 8 });
}

/** Estante de reviews: baralho, fichas, fone, livros e lupa. */
export function drawReviewShelf(b: PartBuilder) {
  b.box([2, 2.5, 0.5], { at: [0, 0, 0], color: WOOD, r: 0.04 });
  for (let i = 0; i < 3; i++) b.box([1.8, 0.68, 0.06], { at: [0, 0.12 + i * 0.78, 0.24], color: '#3A2A28' });
  const shelf = (i: number) => 0.13 + i * 0.78;
  for (const [x, color] of [[-0.6, RED], [-0.3, '#3C6E9E']] as const) b.box([0.22, 0.34, 0.12], { at: [x, shelf(2), 0.32], color, r: 0.02 });
  for (let i = 0; i < 5; i++) b.cyl(0.13, 0.13, 0.055, { at: [0.2, shelf(2) + i * 0.058, 0.32], color: i % 2 ? CREAM : GOLD, seg: 20 });
  b.torus(0.17, 0.03, { at: [0.62, shelf(2) + 0.16, 0.32], color: COAL, arc: Math.PI, mat: 'satin' });
  for (const x of [0.45, 0.79]) b.cyl(0.08, 0.08, 0.07, { at: [x, shelf(2) + 0.1, 0.32], color: '#EE97A8', rot: [0, 0, Math.PI / 2], seg: 16 });
  for (let i = 0; i < 7; i++) b.box([0.12, 0.38 + (i % 3) * 0.06, 0.16], { at: [-0.7 + i * 0.14, shelf(1), 0.32], color: [FELT, RED, GOLD, '#7A9CC6', CREAM][i % 5], r: 0.01 });
  b.torus(0.15, 0.03, { at: [0.58, shelf(1) + 0.34, 0.34], color: GOLD, mat: 'satin' });
  b.box([0.05, 0.26, 0.05], { at: [0.7, shelf(1) + 0.04, 0.34], color: COAL, rot: [0, 0, 0.6] });
  for (let i = 0; i < 5; i++) b.cyl(0, 0.075, 0.13, { at: [-0.5 + i * 0.25, shelf(0) + 0.2, 0.34], color: '#F2C230', seg: 5, mat: 'glow' });
}

/** Pilha de fichas gigantes. */
export function drawChipStack(b: PartBuilder) {
  for (let i = 0; i < 5; i++) drawChip(b, [Math.sin(i * 2) * 0.06, i * 0.125, Math.cos(i * 3) * 0.05], 0.58, [RED, FELT, GOLD, '#3C6E9E', RED][i]);
  drawChip(b, [0.75, 0, 0.35], 0.42, GOLD);
}

const center = (ctx: CanvasRenderingContext2D) => { ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; };

/** Rosto do gato em traço chapado, usado nas figurinhas, no livro e na tela. */
function catFace(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, mood: 'smirk' | 'shock' | 'sleep' | 'win' = 'smirk') {
  ctx.fillStyle = '#4A4648';
  for (const side of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + side * r * 0.95, y - r * 1.25); ctx.lineTo(x + side * r * 0.98, y - r * 0.1); ctx.lineTo(x + side * r * 0.2, y - r * 0.8); ctx.fill(); }
  ctx.beginPath(); ctx.ellipse(x, y, r * 1.08, r * 0.92, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#F3ECDF'; ctx.beginPath(); ctx.ellipse(x, y + r * 0.4, r * 0.48, r * 0.32, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#1F7A5C'; ctx.fillRect(x - r * 0.95, y - r * 0.68, r * 1.9, r * 0.26);
  ctx.strokeStyle = '#F2C230'; ctx.fillStyle = '#F2C230'; ctx.lineWidth = r * 0.12; ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    ctx.beginPath();
    if (mood === 'sleep') { ctx.moveTo(x + side * r * 0.25, y - r * 0.05); ctx.lineTo(x + side * r * 0.6, y - r * 0.05); ctx.stroke(); }
    else if (mood === 'win') { ctx.arc(x + side * r * 0.42, y + r * 0.02, r * 0.18, Math.PI, 0); ctx.stroke(); }
    else { ctx.ellipse(x + side * r * 0.42, y - r * 0.05, r * 0.2, r * (mood === 'shock' ? 0.24 : 0.12), 0, 0, Math.PI * 2); ctx.fill(); }
  }
  ctx.fillStyle = '#D9707A'; ctx.beginPath(); ctx.arc(x, y + r * 0.24, r * 0.09, 0, Math.PI * 2); ctx.fill();
}

export const drawChannel: Draw2D = (ctx, w, h, fonts) => {
  ctx.fillStyle = '#7A2436'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#1F7A5C'; ctx.beginPath(); ctx.ellipse(w * 0.5, h * 1.05, w * 0.6, h * 0.35, 0, 0, Math.PI * 2); ctx.fill();
  catFace(ctx, w * 0.26, h * 0.54, h * 0.23);
  center(ctx); ctx.fillStyle = '#FFF9EC';
  ctx.font = `700 ${h * 0.19}px ${fonts.display}`; ctx.fillText('PokerCat', w * 0.68, h * 0.3);
  ctx.font = `600 ${h * 0.085}px ${fonts.body}`; ctx.fillText('o canal', w * 0.68, h * 0.45);
  ctx.beginPath(); ctx.arc(w * 0.68, h * 0.68, h * 0.13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#C9364B'; ctx.beginPath(); ctx.moveTo(w * 0.68 - h * 0.04, h * 0.61); ctx.lineTo(w * 0.68 + h * 0.075, h * 0.68); ctx.lineTo(w * 0.68 - h * 0.04, h * 0.75); ctx.fill();
};

export const drawLesson: Draw2D = (ctx, w, h, fonts) => {
  ctx.fillStyle = '#1D5A46'; ctx.fillRect(0, 0, w, h);
  center(ctx); ctx.fillStyle = '#FFF9EC';
  ctx.font = `700 ${h * 0.15}px ${fonts.display}`; ctx.fillText('Aula 1: o básico', w / 2, h * 0.14);
  // Par, trinca e sequência em cartas simples
  const rows: [string, string[]][] = [['Par', ['A', 'A']], ['Trinca', ['K', 'K', 'K']], ['Sequência', ['5', '6', '7', '8', '9']]];
  rows.forEach(([label, cards], row) => {
    const y = h * (0.38 + row * 0.235);
    ctx.fillStyle = '#FFF9EC'; ctx.textAlign = 'left'; ctx.font = `600 ${h * 0.09}px ${fonts.body}`; ctx.fillText(label, w * 0.07, y);
    ctx.textAlign = 'center';
    cards.forEach((card, i) => {
      const x = w * (0.45 + i * 0.105);
      ctx.fillStyle = '#FFFDF6'; ctx.fillRect(x - w * 0.043, y - h * 0.095, w * 0.086, h * 0.19);
      ctx.fillStyle = i % 2 ? '#C9364B' : '#2F2934'; ctx.font = `700 ${h * 0.12}px ${fonts.body}`; ctx.fillText(card, x, y + h * 0.005);
    });
  });
};

export const drawCover: Draw2D = (ctx, w, h, fonts) => {
  ctx.fillStyle = '#1F7A5C'; ctx.fillRect(0, 0, w, h);
  center(ctx); ctx.fillStyle = '#FFF9EC';
  ctx.font = `700 ${h * 0.12}px ${fonts.display}`; ctx.fillText('Aprenda', w / 2, h * 0.13); ctx.fillText('a jogar', w / 2, h * 0.25);
  catFace(ctx, w / 2, h * 0.58, w * 0.25);
  ctx.fillStyle = '#F2C230'; ctx.font = `700 ${h * 0.085}px ${fonts.body}`; ctx.fillText('O BÁSICO', w / 2, h * 0.89);
};

export const drawStickers: Draw2D = (ctx, w, h, fonts) => {
  ctx.fillStyle = '#FFF4DE'; ctx.fillRect(0, 0, w, h);
  const moods = [['smirk', 'All-in', '#EE97A8'], ['shock', 'Blefe?', '#E3C07A'], ['sleep', 'Fold', '#8FB7A8'], ['win', 'Ganhei', '#7A9CC6']] as const;
  center(ctx);
  moods.forEach(([mood, text, color], i) => {
    const [x, y] = [w * (0.27 + (i % 2) * 0.46), h * (0.26 + Math.floor(i / 2) * 0.48)];
    ctx.save(); ctx.translate(x, y); ctx.rotate(((i % 3) - 1) * 0.08);
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(0, 0, h * 0.225, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(0, 0, h * 0.2, 0, Math.PI * 2); ctx.fill();
    catFace(ctx, 0, -h * 0.005, h * 0.1, mood);
    ctx.fillStyle = '#2F2934'; ctx.font = `700 ${h * 0.065}px ${fonts.body}`; ctx.fillText(text, 0, h * 0.145);
    ctx.restore();
  });
};

export const drawOnAir: Draw2D = (ctx, w, h, fonts) => {
  ctx.fillStyle = '#C9364B'; ctx.fillRect(0, 0, w, h);
  center(ctx); ctx.fillStyle = '#FFF4DE'; ctx.font = `700 ${h * 0.6}px ${fonts.body}`; ctx.fillText('NO AR', w / 2, h * 0.53);
};
