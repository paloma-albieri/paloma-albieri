import type { Draw2D } from '../assets/CanvasPlane';
import type { PartBuilder } from '../assets/PartBuilder';
import { drawHeart } from '../buildings/SocialBuilding';
import { roomShell } from './shell';
import { plant } from './sitesModels';

/** BLOCKOUT da Kukki Paper. Cores do manual da marca; papelaria e mascote são desenhos próprios. */
export const kukki = { sakura: '#EFC5D5', vanilla: '#FFF1DB', lavender: '#D5C8EF', matcha: '#D6E4CE', cocoa: '#614B55', paper: '#FFFDF9' };
const { sakura, vanilla, lavender, matcha, cocoa, paper } = kukki;
const ROSE = '#E59DB8';
const VIOLET = '#B7A3E0';
const LEAF = '#A9C79B';
const HONEY = '#F3CF8E';
const WOOD = '#D9B08C';
const sweets = [ROSE, VIOLET, LEAF, HONEY];

export function drawKukkiShell(b: PartBuilder) {
  roomShell(b, { base: cocoa, floor: '#EBCFAF', wall: '#FFF4E6', panel: '#E8B4C8', slat: '#F0C6D6', trim: paper }, [1.5, 0.8]);
}

export function drawKukkiDecor(b: PartBuilder) {
  // Tapete em forma de flor
  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2;
    b.cyl(1.05, 1.05, 0.03, { at: [0.3 + Math.sin(angle) * 1.1, 0, 1.2 + Math.cos(angle) * 1.1], color: sakura, seg: 40 });
  }
  b.cyl(0.8, 0.8, 0.045, { at: [0.3, 0, 1.2], color: vanilla, seg: 36 });
  b.group([5.7, 0, 4.3], 0, () => plant(b, 1, lavender));
  b.group([-5.7, 0, -4.1], 0, () => plant(b, 1.05, sakura));
  // Varal de bandeirinhas de papel
  for (let i = 0; i < 22; i++) b.box([0.34, 0.3, 0.02], { at: [-5.9 + i * 0.565, 3.8 - Math.abs(Math.sin((i / 21) * Math.PI * 3)) * 0.22, -4.74], color: [sakura, lavender, matcha, HONEY][i % 4], rot: [0, 0, Math.PI / 4], r: 0.008 });
}

/** Mascote do logo oficial: baunilha com manchas rosa, olhos sorrindo e uma folha dobrada nas patas. */
export function drawMascot(b: PartBuilder, at: [number, number, number] = [0, 0, 0], s = 1) {
  const pink = '#EDB9C4';
  b.group(at, 0, () => {
    b.ball(0.44, { at: [0, 0, 0], color: vanilla, scale: [1.02, 1.02, 0.92], seg: 26 });
    b.ball(0.2, { at: [-0.29, 0.22, 0.1], color: pink, scale: [0.85, 1.1, 1], seg: 18 });
    for (const x of [-0.23, 0.23]) {
      b.ball(0.17, { at: [x, 0, 0.32], color: vanilla, scale: [1.05, 0.8, 1.2], seg: 18 });
      for (const toe of [-0.05, 0.05]) b.box([0.018, 0.09, 0.02], { at: [x + toe, 0.09, 0.515], color: cocoa, rot: [-0.35, 0, 0], r: 0.008 });
    }
    // Rabo erguido com a ponta rosa
    for (let i = 0; i < 9; i++) b.ball(0.1, { at: [-0.4 - Math.sin(i * 0.38) * 0.2, 0.06 + i * 0.085, -0.16], color: i > 5 ? pink : vanilla, seg: 14 });
    // Cabeça larga; a mancha rosa cobre a testa e chega à orelha
    b.ball(0.54, { at: [0, 0.72, 0.04], color: vanilla, scale: [1.18, 0.94, 0.95], seg: 32 });
    b.ball(0.3, { at: [0.25, 1.21, 0.14], color: pink, scale: [1.12, 0.78, 1], seg: 24 });
    for (const side of [-1, 1]) {
      b.cyl(0.03, 0.25, 0.4, { at: [side * 0.38, 1.5, 0.02], color: vanilla, seg: 4, rot: [0, 0, -side * 0.26] });
      b.cyl(0.02, 0.15, 0.26, { at: [side * 0.38, 1.53, 0.1], color: pink, seg: 4, rot: [0, 0, -side * 0.26] });
      b.torus(0.075, 0.02, { at: [side * 0.24, 1.2, 0.52], color: cocoa, arc: Math.PI, rot: [0, side * 0.35, 0] });
      b.ball(0.075, { at: [side * 0.4, 1.03, 0.44], color: pink, scale: [1, 0.85, 0.4], seg: 14 });
      b.torus(0.048, 0.016, { at: [side * 0.048, 1.09, 0.555], color: cocoa, arc: Math.PI, rot: [Math.PI, 0, 0] });
      for (const y of [1.06, 1.14]) b.box([0.17, 0.02, 0.02], { at: [side * 0.56, y, 0.36], color: cocoa, rot: [0, side * 0.9, side * (y - 1.1) * 3], r: 0.008 });
    }
    b.ball(0.042, { at: [0, 1.1, 0.545], color: cocoa, scale: [1.2, 0.8, 0.7], seg: 12 });
    // Folha dobrada, segura pelas duas patas
    b.box([0.42, 0.42, 0.05], { at: [0.04, 0.36, 0.47], color: ROSE, rot: [-0.12, 0, 0.14], r: 0.02 });
    b.box([0.36, 0.36, 0.05], { at: [0.04, 0.39, 0.482], color: pink, rot: [-0.12, 0, 0.14], r: 0.015 });
    b.box([0.12, 0.12, 0.03], { at: [0.155, 0.64, 0.5], color: paper, rot: [-0.12, 0, 0.92], r: 0.01 });
    for (const x of [-0.2, 0.28]) b.ball(0.12, { at: [x, 0.44, 0.45], color: vanilla, seg: 16 });
  }, s);
}

/** Flor de sakura em volume, voltada para +z. */
function blossom(b: PartBuilder, at: [number, number, number], s: number, color: string) {
  b.group(at, 0, () => {
    for (let i = 0; i < 5; i++) b.ball(0.15, { at: [Math.sin((i / 5) * Math.PI * 2) * 0.17, Math.cos((i / 5) * Math.PI * 2) * 0.17 - 0.15, 0], color, scale: [1, 1, 0.45], seg: 14, mat: 'satin' });
    b.ball(0.08, { at: [0, -0.08, 0.06], color: HONEY, seg: 12, mat: 'satin' });
  }, s);
}

/** Rostinho de gato em relevo. */
function puffyCat(b: PartBuilder, at: [number, number, number], color: string) {
  b.group(at, 0, () => {
    b.ball(0.24, { at: [0, -0.24, 0], color, scale: [1.12, 0.9, 0.45], seg: 20, mat: 'satin' });
    for (const side of [-1, 1]) {
      b.cyl(0, 0.11, 0.17, { at: [side * 0.16, 0.1, 0], color, seg: 4, rot: [0, 0, -side * 0.25], mat: 'satin' });
      b.ball(0.026, { at: [side * 0.09, -0.04, 0.1], color: cocoa, seg: 8 });
      b.ball(0.036, { at: [side * 0.16, -0.12, 0.08], color: '#D9707A', scale: [1, 0.7, 0.5], seg: 8 });
    }
  });
}

/** Mural de adesivos fofos, com volume. */
export function drawStickerMural(b: PartBuilder) {
  b.box([3.1, 2.1, 0.1], { at: [0, 1.5, 0], color: ROSE, r: 0.05 });
  b.box([2.9, 1.9, 0.04], { at: [0, 1.6, 0.05], color: paper, r: 0.015 });
  puffyCat(b, [-1, 3.05, 0.1], HONEY);
  drawHeart(b, [-0.25, 3.1, 0.12], 0.36, ROSE);
  blossom(b, [0.45, 3.1, 0.1], 1, sakura);
  puffyCat(b, [1.1, 3.02, 0.1], VIOLET);
  blossom(b, [-1.05, 2.4, 0.1], 0.95, VIOLET);
  // Nuvem, potinho e cogumelo
  for (const [x, r] of [[-0.42, 0.14], [-0.22, 0.2], [0, 0.15]] as const) b.ball(r, { at: [x, 2.3, 0.1], color: '#BFDDE6', scale: [1, 0.9, 0.5], seg: 16, mat: 'satin' });
  b.ball(0.22, { at: [0.52, 2.32, 0.1], color: '#E2856E', scale: [1.2, 0.8, 0.5], seg: 18, mat: 'satin' });
  b.box([0.16, 0.2, 0.1], { at: [0.52, 2.15, 0.1], color: vanilla, r: 0.045 });
  drawHeart(b, [1.12, 2.42, 0.12], 0.34, LEAF);
  drawHeart(b, [-1.05, 1.9, 0.12], 0.3, HONEY);
  puffyCat(b, [-0.35, 1.92, 0.1], sakura);
  blossom(b, [0.4, 1.92, 0.1], 0.85, HONEY);
  puffyCat(b, [1.1, 1.92, 0.1], LEAF);
}

/** Álbum gigante aberto num suporte inclinado. */
export function drawAlbum(b: PartBuilder) {
  for (const x of [-0.7, 0.7]) b.box([0.12, 0.6, 0.7], { at: [x, 0, 0], color: WOOD, r: 0.03 });
  b.box([1.8, 0.08, 0.8], { at: [0, 0.56, 0], color: WOOD, r: 0.03 });
  const tilt = 0.55;
  for (const side of [-1, 1]) {
    b.box([0.98, 0.07, 1.24], { at: [side * 0.5, 0.88, 0], color: ROSE, rot: [tilt, 0, 0], r: 0.03 });
    b.box([0.9, 0.06, 1.14], { at: [side * 0.48, 0.95, 0.01], color: paper, rot: [tilt, 0, 0], r: 0.015 });
  }
  for (let i = 0; i < 5; i++) {
    const d = -0.44 + i * 0.22;
    b.torus(0.07, 0.016, { at: [0, 0.98 - d * 0.52, d * 0.85], color: cocoa, mat: 'satin' });
  }
  for (let i = 0; i < 12; i++) {
    const x = (i % 4 < 2 ? -0.7 : 0.26) + (i % 2) * 0.42;
    const d = -0.36 + Math.floor(i / 4) * 0.36;
    b.ball(0.125, { at: [x, 0.95 - d * 0.52, d * 0.85 + 0.03], color: [...sweets, '#BFDDE6'][i % 5], scale: [1, 0.5, 1], seg: 14, mat: 'satin' });
  }
}

/** Mesa de journaling: caderno aberto, planner e bloquinhos. */
export function drawJournalTable(b: PartBuilder) {
  b.box([2, 0.1, 1.1], { at: [0, 0.68, 0], color: paper, r: 0.045 });
  for (const x of [-0.85, 0.85]) for (const z of [-0.42, 0.42]) b.cyl(0.05, 0.035, 0.7, { at: [x, 0, z], color: WOOD, seg: 12 });
  for (const side of [-1, 1]) {
    b.box([0.46, 0.05, 0.62], { at: [-0.4 + side * 0.235, 0.79, 0.08], color: vanilla, r: 0.012 });
    for (let i = 0; i < 4; i++) b.box([0.32, 0.008, 0.018], { at: [-0.4 + side * 0.235, 0.842, -0.1 + i * 0.1], color: lavender });
  }
  b.box([0.14, 0.012, 0.14], { at: [-0.62, 0.842, 0.27], color: ROSE, rot: [0, 0.3, 0] });
  for (const [i, color] of [VIOLET, HONEY, LEAF].entries()) b.box([0.5, 0.08, 0.64], { at: [0.6, 0.78 + i * 0.085, -0.05], color, rot: [0, i * 0.16 - 0.1, 0], r: 0.015 });
  drawHeart(b, [0.6, 1.08, 0], 0.2, ROSE);
  b.cyl(0.028, 0.028, 0.5, { at: [0.06, 0.55, 0.35], color: ROSE, rot: [0, 0.5, Math.PI / 2], seg: 10 });
  b.cyl(0.34, 0.31, 0.38, { at: [-0.3, 0, 1], color: lavender, seg: 28 });
  b.cyl(0.35, 0.35, 0.05, { at: [-0.3, 0.37, 1], color: ROSE, seg: 28 });
}

/** Pote gigante com canetas, lápis e marcadores. */
export function drawPenPot(b: PartBuilder) {
  b.cyl(0.62, 0.52, 0.95, { at: [0, 0, 0], color: lavender, seg: 36, mat: 'satin' });
  b.torus(0.62, 0.045, { at: [0, 0.93, 0], color: paper, rot: [Math.PI / 2, 0, 0] });
  puffyCat(b, [0, 0.62, 0.55], vanilla);
  const pens = [[-0.3, 0.1, ROSE, 0.16], [0.02, -0.26, HONEY, 0], [0.32, 0.08, LEAF, -0.16], [-0.1, 0.24, '#9CC3DE', 0.06], [0.22, -0.16, VIOLET, -0.1]] as const;
  pens.forEach(([x, z, color, lean], i) => b.group([x, 0.5, z], 0, () => {
    const h = 1.2 + (i % 3) * 0.2;
    b.cyl(0.11, 0.11, h, { at: [-lean * 1.6, 0, 0], color, rot: [0, 0, lean], seg: i === 1 ? 6 : 18, mat: i === 1 ? 'matte' : 'satin' });
    if (i === 1) b.cyl(0.015, 0.11, 0.28, { at: [0, h, 0], color: '#EFCFA6', seg: 6 });
    else b.cyl(0.075, 0.115, 0.22, { at: [-lean * 1.6 - Math.sin(lean) * (h / 2 + 0.1), h - 0.02, 0], color: paper, rot: [0, 0, lean], seg: 18 });
  }));
}

/** Papelaria sensorial: montinho de formas macias para apertar. */
export function drawSquishies(b: PartBuilder) {
  b.cyl(1, 1.05, 0.14, { at: [0, 0, 0], color: paper, seg: 40 });
  b.torus(1, 0.04, { at: [0, 0.1, 0], color: LEAF, rot: [Math.PI / 2, 0, 0] });
  const soft = (x: number, y: number, z: number, r: number, color: string) => b.ball(r, { at: [x, y, z], color, scale: [1.12, 0.78, 1.12], seg: 24 });
  soft(-0.42, 0.12, 0.2, 0.42, sakura);
  soft(0.44, 0.12, 0.26, 0.38, matcha);
  soft(0.05, 0.12, -0.44, 0.42, lavender);
  soft(0, 0.62, 0, 0.38, vanilla);
  for (const [x, y, z] of [[-0.42, 0.42, 0.6], [0.44, 0.38, 0.62], [0, 0.88, 0.38]]) for (const side of [-1, 1]) {
    b.ball(0.034, { at: [x + side * 0.12, y, z], color: cocoa, seg: 8 });
    b.ball(0.05, { at: [x + side * 0.22, y - 0.07, z - 0.02], color: ROSE, scale: [1, 0.6, 0.6], seg: 8 });
  }
  for (const side of [-1, 1]) b.ball(0.09, { at: [side * 0.2, 1.12, 0], color: vanilla, scale: [0.8, 1.7, 0.7], seg: 12 });
}

/** Estante de fitas decorativas, papéis e carimbos. */
export function drawWashiShelf(b: PartBuilder) {
  b.box([2.2, 1.9, 0.5], { at: [0, 0, 0], color: paper, r: 0.05 });
  for (let row = 0; row < 3; row++) {
    b.box([2, 0.5, 0.05], { at: [0, 0.12 + row * 0.58, 0.24], color: ['#F6DCE6', '#E8E0F5', '#E6EEE0'][row] });
    if (row === 1) continue;
    for (let i = 0; i < 6; i++) b.torus(0.13, 0.065, { at: [-0.8 + i * 0.32, 0.17 + row * 0.58, 0.34], color: [...sweets, '#9CC3DE', '#E2856E'][(i + row) % 6] });
  }
  for (let i = 0; i < 7; i++) b.cyl(0.07, 0.07, 0.42, { at: [-0.84 + i * 0.2, 0.71, 0.34], color: [ROSE, paper, VIOLET, HONEY, LEAF, sakura, '#9CC3DE'][i], seg: 14 });
  b.box([0.24, 0.16, 0.2], { at: [0.74, 0.71, 0.34], color: WOOD, r: 0.03 });
  b.ball(0.08, { at: [0.74, 0.86, 0.34], color: WOOD, seg: 12 });
  // Topo: rolo grande com a ponta solta
  b.torus(0.3, 0.13, { at: [-0.55, 1.9, 0.05], color: ROSE });
  b.box([0.7, 0.02, 0.24], { at: [0.05, 1.9, 0.05], color: ROSE });
  drawHeart(b, [0.7, 2.25, 0.05], 0.42, VIOLET);
}

/** Cantinho de mesa: gaveteiro, porta-canetas e luminária. */
export function drawDeskSet(b: PartBuilder) {
  b.box([1.7, 0.09, 0.85], { at: [0, 0.72, 0], color: WOOD, r: 0.03 });
  for (const x of [-0.72, 0.72]) b.box([0.1, 0.72, 0.7], { at: [x, 0, 0], color: paper, r: 0.03 });
  for (let i = 0; i < 3; i++) {
    b.box([0.62, 0.2, 0.42], { at: [-0.45, 0.81 + i * 0.21, -0.1], color: [sakura, lavender, matcha][i], r: 0.035 });
    b.ball(0.032, { at: [-0.45, 0.88 + i * 0.21, 0.13], color: cocoa, seg: 10 });
  }
  b.cyl(0.13, 0.12, 0.28, { at: [0.12, 0.81, 0.1], color: HONEY, seg: 22 });
  for (const [x, z, color] of [[0.07, 0.08, ROSE], [0.16, 0.14, VIOLET], [0.13, 0.03, LEAF]] as const) b.cyl(0.022, 0.022, 0.46, { at: [x, 0.86, z], color, seg: 8 });
  b.cyl(0.15, 0.17, 0.05, { at: [0.55, 0.81, -0.08], color: ROSE, seg: 24 });
  b.cyl(0.02, 0.02, 0.55, { at: [0.55, 0.85, -0.08], color: ROSE });
  b.cyl(0.1, 0.24, 0.24, { at: [0.55, 1.35, -0.08], color: ROSE, seg: 26 });
  b.ball(0.1, { at: [0.55, 1.26, -0.08], color: '#FFF1CF', mat: 'glow', seg: 14 });
}

/** Balcão da loja com sacolinha, carta e sino. */
export function drawKukkiCounter(b: PartBuilder) {
  b.box([2.6, 0.95, 0.75], { at: [0, 0, 0], color: sakura, r: 0.07 });
  for (let i = 0; i < 8; i++) b.cyl(0.165, 0.165, 0.04, { at: [-1.155 + i * 0.33, 0.67, 0.38], color: paper, rot: [Math.PI / 2, 0, 0], seg: 20 });
  b.box([2.74, 0.1, 0.92], { at: [0, 0.95, 0], color: paper, r: 0.04 });
  drawHeart(b, [0, 0.42, 0.4], 0.42, '#D9707A');
  b.box([0.42, 0.5, 0.22], { at: [-0.85, 1.05, 0.05], color: lavender, r: 0.025 });
  b.torus(0.1, 0.016, { at: [-0.85, 1.55, 0.05], color: cocoa, arc: Math.PI });
  drawHeart(b, [-0.85, 1.32, 0.18], 0.18, paper);
  b.box([0.46, 0.05, 0.32], { at: [0.05, 1.05, 0.15], color: vanilla, rot: [0, 0.25, 0], r: 0.012 });
  b.ball(0.045, { at: [0.05, 1.08, 0.15], color: '#D9707A', seg: 10 });
  b.ball(0.1, { at: [0.85, 1.05, 0.15], color: HONEY, scale: [1, 0.8, 1], seg: 16, mat: 'satin' });
}

const center = (ctx: CanvasRenderingContext2D) => { ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; };

/** Frase oficial da marca, em japonês, com a tradução embaixo. */
export const drawMotto: Draw2D = (ctx, w, h, fonts) => {
  center(ctx); ctx.fillStyle = cocoa;
  ctx.font = `700 ${h * 0.25}px "Hiragino Maru Gothic ProN", "Yu Gothic", "Noto Sans JP", ${fonts.body}`;
  ctx.fillText('小さなものから、', w / 2, h * 0.18, w * 0.96); ctx.fillText('大きなときめきを。', w / 2, h * 0.48, w * 0.96);
  ctx.fillStyle = '#B0526E'; ctx.font = `600 ${h * 0.16}px ${fonts.body}`; ctx.fillText('Pequenas coisas, grandes encantos', w / 2, h * 0.82, w * 0.96);
};
