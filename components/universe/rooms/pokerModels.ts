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

/** Pelagem do All-in: tigrado marrom, focinho claro e olhos verde-amarelados. */
const TABBY = '#A98455';
const STRIPE = '#3B2C22';
const MUZZLE = '#F4EBDD';
const EYE = '#CBD65A';
const BLACK = '#26242A';

/** All-in, o apresentador: gato tigrado de fones pretos, na poltrona, falando ao microfone. */
export function drawHostCat(b: PartBuilder) {
  b.box([1.25, 0.42, 1.05], { at: [0, 0.14, 0], color: RED, r: 0.12 });
  b.box([1.25, 1.35, 0.28], { at: [0, 0.4, -0.42], color: RED, r: 0.13 });
  for (const x of [-0.6, 0.6]) b.box([0.24, 0.44, 1.05], { at: [x, 0.38, 0], color: '#A82A3E', r: 0.1 });
  // Corpo listrado, patas e rabo em anéis
  b.ball(0.38, { at: [0, 0.5, 0], color: TABBY, scale: [0.95, 1.2, 0.9], seg: 24 });
  b.ball(0.24, { at: [0, 0.56, 0.16], color: '#D3B384', scale: [0.8, 1.15, 0.8], seg: 18 });
  for (const h of [-0.16, 0, 0.15]) b.torus(0.352 * Math.sqrt(1 - (h / 0.456) ** 2), 0.024, { at: [0, 0.956 + h, 0], color: STRIPE, rot: [Math.PI / 2 + 0.12, 0, 0] });
  for (const x of [-0.18, 0.18]) {
    b.ball(0.13, { at: [x, 0.54, 0.38], color: TABBY, scale: [1, 0.7, 1.4], seg: 16 });
    for (const z of [0.36, 0.46]) b.torus(0.098, 0.018, { at: [x, 0.63, z], color: STRIPE, scale: [1.2, 0.85, 1] });
  }
  for (let i = 0; i < 8; i++) b.ball(0.07, { at: [0.36 + Math.sin(i * 0.4) * 0.14, 0.56 + i * 0.085, -0.12], color: i % 2 ? STRIPE : TABBY, seg: 12 });
  // Cabeça, com as listras acompanhando a curva da testa e das bochechas
  b.ball(0.4, { at: [0, 1.08, 0.08], color: TABBY, scale: [1.12, 0.95, 0.95], seg: 28 });
  const mark = (yaw: number, pitch: number, r = 0.034) => b.ball(r, {
    at: [Math.sin(yaw) * Math.cos(pitch) * 0.45, 1.46 + Math.sin(pitch) * 0.382 - r, 0.08 + Math.cos(yaw) * Math.cos(pitch) * 0.382], color: STRIPE, seg: 10
  });
  for (const yaw of [-0.34, 0, 0.34]) for (let i = 0; i < 14; i++) mark(yaw * (1 + i * 0.05), 0.56 + i * 0.052);
  for (const side of [-1, 1]) for (const pitch of [-0.32, -0.08]) for (let i = 0; i < 6; i++) mark(side * (0.86 + i * 0.055), pitch + i * 0.02, 0.026);
  // Boca aberta, focinho e nariz
  b.ball(0.12, { at: [0, 1.1, 0.33], color: MUZZLE, scale: [1.1, 0.7, 0.8], seg: 16 });
  b.ball(0.085, { at: [0, 1.17, 0.4], color: '#5A2630', scale: [1, 1, 0.7], seg: 16 });
  b.ball(0.05, { at: [0, 1.18, 0.445], color: '#E58D95', scale: [1, 0.7, 0.6], seg: 12 });
  for (const side of [-1, 1]) b.ball(0.095, { at: [side * 0.075, 1.27, 0.38], color: MUZZLE, scale: [1.1, 0.75, 0.85], seg: 16 });
  b.ball(0.042, { at: [0, 1.38, 0.445], color: '#B0603F', scale: [1.2, 0.85, 0.8], seg: 12 });
  for (const side of [-1, 1]) {
    b.cyl(0, 0.17, 0.32, { at: [side * 0.25, 1.74, 0.02], color: TABBY, seg: 4, rot: [0, 0, -side * 0.22] });
    b.cyl(0, 0.1, 0.21, { at: [side * 0.25, 1.76, 0.07], color: '#E3B69C', seg: 4, rot: [0, 0, -side * 0.22] });
    b.ball(0.088, { at: [side * 0.18, 1.41, 0.4], color: STRIPE, scale: [1.1, 1, 0.5], seg: 16 });
    b.ball(0.074, { at: [side * 0.18, 1.424, 0.425], color: EYE, scale: [1.05, 1, 0.5], mat: 'satin', seg: 16 });
    b.ball(0.042, { at: [side * 0.18, 1.455, 0.455], color: '#17130F', scale: [0.6, 1.1, 0.4], seg: 10 });
    // Fones pretos com uma espada branca
    b.cyl(0.17, 0.17, 0.13, { at: [side * 0.49, 1.38, 0.06], color: BLACK, rot: [0, 0, Math.PI / 2], seg: 24, mat: 'satin' });
    b.box([0.015, 0.08, 0.08], { at: [side * 0.562, 1.4, 0.06], color: '#FFFDF6', rot: [Math.PI / 4, 0, 0] });
    b.box([0.015, 0.06, 0.025], { at: [side * 0.562, 1.36, 0.06], color: '#FFFDF6' });
  }
  b.torus(0.49, 0.045, { at: [0, 1.46, 0.04], color: BLACK, arc: Math.PI, mat: 'satin' });
  // Microfone de estúdio no braço articulado
  b.cyl(0.03, 0.03, 0.62, { at: [-0.72, 0.62, 0.42], color: BLACK, mat: 'satin' });
  b.cyl(0.025, 0.025, 0.52, { at: [-0.53, 0.9, 0.57], color: BLACK, rot: [-1.086, 0, 0.84], mat: 'satin' });
  b.cyl(0.085, 0.085, 0.2, { at: [-0.34, 0.98, 0.72], color: BLACK, rot: [-0.5, 0, -0.9], seg: 20, mat: 'satin' });
  b.ball(0.095, { at: [-0.25, 1.03, 0.68], color: '#3A3840', seg: 16 });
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

/** Rosto do All-in em traço chapado, usado nas figurinhas e no livro. */
function catFace(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, mood: 'smirk' | 'shock' | 'sleep' | 'win' = 'smirk') {
  ctx.fillStyle = TABBY;
  for (const side of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + side * r * 0.95, y - r * 1.25); ctx.lineTo(x + side * r * 0.98, y - r * 0.1); ctx.lineTo(x + side * r * 0.2, y - r * 0.8); ctx.fill(); }
  ctx.beginPath(); ctx.ellipse(x, y, r * 1.08, r * 0.92, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = STRIPE; ctx.lineWidth = r * 0.1; ctx.lineCap = 'round';
  for (const [x1, y1, x2, y2] of [[0, -0.82, 0, -0.45], [-0.26, -0.78, -0.2, -0.45], [0.26, -0.78, 0.2, -0.45], [-0.95, 0.22, -0.68, 0.26], [0.95, 0.22, 0.68, 0.26], [-0.85, 0.48, -0.62, 0.46], [0.85, 0.48, 0.62, 0.46]]) {
    ctx.beginPath(); ctx.moveTo(x + r * x1, y + r * y1); ctx.lineTo(x + r * x2, y + r * y2); ctx.stroke();
  }
  ctx.fillStyle = MUZZLE; ctx.beginPath(); ctx.ellipse(x, y + r * 0.42, r * 0.46, r * 0.32, 0, 0, Math.PI * 2); ctx.fill();
  // Fones
  ctx.strokeStyle = BLACK; ctx.lineWidth = r * 0.16; ctx.beginPath(); ctx.arc(x, y, r * 1.1, Math.PI * 1.04, Math.PI * 1.96); ctx.stroke();
  ctx.fillStyle = BLACK; for (const side of [-1, 1]) { ctx.beginPath(); ctx.ellipse(x + side * r * 1.1, y + r * 0.05, r * 0.2, r * 0.36, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.lineWidth = r * 0.12;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    if (mood === 'sleep' || mood === 'win') {
      ctx.strokeStyle = STRIPE;
      if (mood === 'sleep') { ctx.moveTo(x + side * r * 0.25, y - r * 0.05); ctx.lineTo(x + side * r * 0.6, y - r * 0.05); } else ctx.arc(x + side * r * 0.42, y + r * 0.02, r * 0.18, Math.PI, 0);
      ctx.stroke();
    } else {
      const tall = r * (mood === 'shock' ? 0.26 : 0.17);
      ctx.fillStyle = EYE; ctx.ellipse(x + side * r * 0.42, y - r * 0.05, r * 0.22, tall, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#17130F'; ctx.beginPath(); ctx.ellipse(x + side * r * 0.42, y - r * 0.05, r * 0.07, tall * 0.85, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.fillStyle = '#B0603F'; ctx.beginPath(); ctx.arc(x, y + r * 0.24, r * 0.09, 0, Math.PI * 2); ctx.fill();
}

/** Letreiro da marca: espada e nome brancos, moldura neon vermelha sobre preto. */
export const drawNeon: Draw2D = (ctx, w, h) => {
  ctx.fillStyle = '#15131A'; ctx.fillRect(0, 0, w, h);
  const m = h * 0.12;
  ctx.strokeStyle = '#FF4B2B'; ctx.shadowColor = '#FF4B2B'; ctx.shadowBlur = h * 0.12; ctx.lineWidth = h * 0.055;
  ctx.beginPath(); ctx.roundRect(m, m, w - m * 2, h - m * 2, h * 0.1); ctx.stroke();
  ctx.shadowBlur = 0; ctx.fillStyle = '#FFFFFF';
  // Espada
  const [x, y, s] = [h * 0.62, h * 0.5, h * 0.27];
  ctx.beginPath(); ctx.moveTo(x, y - s);
  ctx.bezierCurveTo(x + s * 0.25, y - s * 0.45, x + s, y - s * 0.2, x + s * 0.85, y + s * 0.4);
  ctx.bezierCurveTo(x + s * 0.7, y + s * 0.8, x + s * 0.2, y + s * 0.65, x, y + s * 0.4);
  ctx.bezierCurveTo(x - s * 0.2, y + s * 0.65, x - s * 0.7, y + s * 0.8, x - s * 0.85, y + s * 0.4);
  ctx.bezierCurveTo(x - s, y - s * 0.2, x - s * 0.25, y - s * 0.45, x, y - s); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x, y + s * 0.3); ctx.lineTo(x + s * 0.4, y + s); ctx.lineTo(x - s * 0.4, y + s); ctx.fill();
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.font = `700 ${h * 0.5}px "Montserrat", "Century Gothic", "Avenir Next", Arial, sans-serif`;
  ctx.fillText('PokerCat', h * 1.02, h * 0.52, w - h * 1.3);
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
