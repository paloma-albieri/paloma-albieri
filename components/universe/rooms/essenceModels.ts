import type { Draw2D } from '../assets/CanvasPlane';
import type { PartBuilder } from '../assets/PartBuilder';

/** BLOCKOUT dos objetos que representam o jeito de trabalhar da Paloma, e do celular do Instagram. */
const GOLD = '#86602B';
const BRASS = '#D9B468';
const CREAM = '#FAF1DF';
const CORAL = '#E2856E';
const WOOD = '#B98253';
const TEAL = '#3F7F6C';
const PINK = '#EE97A8';
const HONEY = '#E9B65F';

/** Peça de quebra-cabeça deitada: um encaixe para +x e outro para +z. */
function puzzlePiece(b: PartBuilder, x: number, y: number, z: number, color: string, tabs: [boolean, boolean]) {
  b.box([0.35, 0.06, 0.35], { at: [x, y, z], color, r: 0.015 });
  if (tabs[0]) b.cyl(0.07, 0.07, 0.062, { at: [x + 0.19, y, z], color, seg: 16 });
  if (tabs[1]) b.cyl(0.07, 0.07, 0.062, { at: [x, y, z + 0.19], color, seg: 16 });
}

/** Mesa baixa com um quebra-cabeça quase pronto e a última peça ao lado. */
export function drawPuzzle(b: PartBuilder) {
  b.box([1.8, 0.09, 1.4], { at: [0, 0.46, 0], color: WOOD, r: 0.04 });
  for (const x of [-0.76, 0.76]) for (const z of [-0.56, 0.56]) b.cyl(0.055, 0.04, 0.46, { at: [x, 0, z], color: GOLD });
  const colors = [CORAL, TEAL, HONEY, PINK, '#8FB7A8', '#7A9CC6'];
  for (let row = 0; row < 3; row++) for (let col = 0; col < 4; col++) {
    if (row === 1 && col === 2) continue;
    puzzlePiece(b, -0.62 + col * 0.36, 0.55, -0.36 + row * 0.36, colors[(row * 2 + col * 3 + row * col) % 6], [col < 3, row < 2]);
  }
  // A peça que faltava, levantada para o encaixe
  b.group([0.12, 0.82, 0.02], 0.5, () => puzzlePiece(b, 0, 0, 0, '#C9364B', [true, true]));
  puzzlePiece(b, 0.76, 0.55, 0.44, HONEY, [false, false]);
}

/** Caixa de ferramentas aberta, com um site em miniatura sendo montado. */
export function drawToolbox(b: PartBuilder) {
  b.box([1.2, 0.46, 0.62], { at: [0, 0, 0], color: '#C9364B', r: 0.05, mat: 'satin' });
  b.box([1.08, 0.05, 0.5], { at: [0, 0.43, 0], color: '#5A2A2A' });
  for (const x of [-0.56, 0.56]) b.box([0.06, 0.5, 0.1], { at: [x, 0.42, 0], color: BRASS, r: 0.02 });
  b.cyl(0.035, 0.035, 1.14, { at: [0, 0.34, 0], color: WOOD, rot: [0, 0, Math.PI / 2] });
  // Martelo, chave de fenda, régua e lápis
  b.cyl(0.03, 0.03, 0.62, { at: [-0.34, 0.42, 0.1], color: WOOD, rot: [0, 0, 0.18] });
  b.box([0.3, 0.12, 0.12], { at: [-0.44, 0.98, 0.1], color: '#9AA3A8', rot: [0, 0, 0.18], r: 0.03, mat: 'satin' });
  b.cyl(0.06, 0.05, 0.26, { at: [0.02, 0.62, -0.1], color: HONEY });
  b.cyl(0.016, 0.016, 0.3, { at: [0.02, 0.42, -0.1], color: '#9AA3A8', mat: 'satin' });
  b.box([0.1, 0.66, 0.03], { at: [0.26, 0.4, 0.08], color: CREAM, rot: [0, 0, -0.12] });
  b.cyl(0.03, 0.03, 0.5, { at: [0.42, 0.42, -0.08], color: TEAL, rot: [0, 0, -0.2], seg: 6 });
  // Janelinha de site encostada na caixa
  b.group([-0.05, 0, 0.62], 0.12, () => {
    b.box([0.78, 0.54, 0.06], { at: [0, 0.02, 0], color: '#FFFDF6', r: 0.03 });
    b.box([0.78, 0.1, 0.07], { at: [0, 0.46, 0], color: TEAL, r: 0.02 });
    b.box([0.3, 0.26, 0.03], { at: [-0.17, 0.12, 0.03], color: CORAL, r: 0.01 });
    for (let i = 0; i < 3; i++) b.box([0.26 - i * 0.04, 0.04, 0.03], { at: [0.18, 0.32 - i * 0.09, 0.03], color: '#CDBFA8' });
  });
}

/** Globo de chão com pontinhos ligados por toda parte. */
export function drawGlobe(b: PartBuilder) {
  b.cyl(0.34, 0.4, 0.08, { at: [0, 0, 0], color: WOOD, seg: 28 });
  b.cyl(0.05, 0.07, 0.52, { at: [0, 0.07, 0], color: GOLD });
  b.torus(0.62, 0.035, { at: [0, 1.2, 0], color: BRASS, rot: [0, 0, 0.4], mat: 'satin' });
  b.ball(0.55, { at: [0, 0.65, 0], color: '#7FB4C4', seg: 30, mat: 'satin' });
  // Terras em formas livres, sem destacar nenhum país
  for (const [lon, lat, size] of [[0.2, 0.3, 0.26], [0.75, -0.2, 0.22], [1.5, 0.45, 0.28], [2.2, -0.35, 0.2], [-0.5, -0.4, 0.2], [-0.9, 0.35, 0.24], [3, 0.2, 0.26], [-1.9, 0, 0.26]]) {
    const flat = Math.cos(lat) * 0.44;
    b.ball(size * 0.8, { at: [Math.sin(lon) * flat, 1.2 + Math.sin(lat) * 0.44 - size * 0.8, Math.cos(lon) * flat], color: '#7DAE72', vary: 0.08, seg: 14 });
  }
  for (const [lon, lat] of [[0.35, 0.25], [1.1, 0.1], [1.55, 0.6], [0.7, -0.45], [-0.4, 0.05], [0, 0.75]]) {
    const flat = Math.cos(lat) * 0.6;
    b.ball(0.045, { at: [Math.sin(lon) * flat, 1.155 + Math.sin(lat) * 0.6, Math.cos(lon) * flat], color: '#FFD98A', mat: 'glow', seg: 8 });
  }
  b.torus(0.61, 0.012, { at: [0, 1.2, 0], color: '#FFE9B8', rot: [1.2, 0.5, 0], mat: 'glow' });
}

/** Telescópio de latão em tripé. */
export function drawTelescope(b: PartBuilder) {
  for (let i = 0; i < 3; i++) {
    const angle = (i / 3) * Math.PI * 2;
    b.cyl(0.035, 0.03, 1.2, { at: [Math.sin(angle) * 0.24, 0, Math.cos(angle) * 0.24], color: WOOD, rot: [-Math.cos(angle) * 0.36, 0, Math.sin(angle) * 0.36] });
  }
  b.ball(0.1, { at: [0, 1.1, 0], color: BRASS, mat: 'satin' });
  b.cyl(0.14, 0.12, 0.8, { at: [-0.22, 1.05, 0], color: TEAL, rot: [0, 0, 1.05], mat: 'satin' });
  b.cyl(0.17, 0.17, 0.12, { at: [-0.62, 1.62, 0], color: BRASS, rot: [0, 0, 1.05], mat: 'satin' });
  b.cyl(0.09, 0.09, 0.34, { at: [0.22, 1.04, 0], color: BRASS, rot: [0, 0, 1.05], mat: 'satin' });
  b.cyl(0.11, 0.08, 0.08, { at: [0.38, 1.06, 0], color: GOLD, rot: [0, 0, 1.05] });
  for (const [x, y, z] of [[-1, 2.1, 0.2], [-0.75, 2.4, -0.2], [-1.25, 2.45, 0]]) b.ball(0.055, { at: [x, y, z], color: '#FFE3A8', mat: 'glow', seg: 8 });
}

/** Cavalete com pintura, banquinho e potes de tinta. */
export function drawEasel(b: PartBuilder) {
  for (const x of [-0.46, 0.46]) b.cyl(0.035, 0.035, 1.9, { at: [x, 0, 0.06], color: WOOD, rot: [-0.1, 0, -Math.sign(x) * -0.12] });
  b.cyl(0.035, 0.035, 1.8, { at: [0, 0, -0.5], color: WOOD, rot: [0.24, 0, 0] });
  b.box([1.2, 0.07, 0.16], { at: [0, 0.68, 0.08], color: WOOD, r: 0.02 });
  b.box([1.12, 0.96, 0.05], { at: [0, 0.75, 0.04], color: '#FFFDF6', rot: [-0.1, 0, 0], r: 0.01 });
  for (const [x, y, r, color] of [[-0.28, 1.28, 0.16, HONEY], [0.2, 1.36, 0.2, PINK], [0.02, 0.98, 0.22, TEAL], [-0.3, 0.92, 0.12, CORAL], [0.36, 0.95, 0.1, '#7A9CC6']] as const) {
    b.ball(r, { at: [x, y - r * 0.4, 0.02 - (y - 1.2) * 0.1 + 0.04], color, scale: [1, 1, 0.16], seg: 18 });
  }
  b.group([0.95, 0, 0.1], 0, () => {
    b.cyl(0.24, 0.24, 0.07, { at: [0, 0.42, 0], color: PINK, seg: 24 });
    for (const x of [-0.13, 0.13]) for (const z of [-0.13, 0.13]) b.cyl(0.025, 0.025, 0.42, { at: [x, 0, z], color: WOOD });
    for (const [x, z, color] of [[-0.09, 0.04, CORAL], [0.09, 0.07, HONEY], [0.01, -0.1, TEAL]] as const) {
      b.cyl(0.065, 0.06, 0.12, { at: [x, 0.49, z], color: CREAM });
      b.cyl(0.055, 0.055, 0.02, { at: [x, 0.6, z], color });
    }
    b.cyl(0.012, 0.012, 0.3, { at: [0.09, 0.56, 0.07], color: GOLD, rot: [0.2, 0, -0.3] });
  });
}

/** Moldura do celular gigante na parede. A tela é um CanvasPlane. */
export function drawPhoneFrame(b: PartBuilder) {
  b.box([1.24, 2.16, 0.12], { at: [0, 1.5, 0], color: '#2B2522', r: 0.055, mat: 'satin' });
  b.box([1.34, 2.26, 0.06], { at: [0, 1.45, -0.03], color: PINK, r: 0.03, mat: 'glow' });
  for (const [x, y, s] of [[0.78, 3.05, 0.8], [0.92, 2.55, 0.55]]) {
    for (const side of [-1, 1]) b.ball(0.1 * s, { at: [x + side * 0.07 * s, y, 0.06], color: '#C9364B', scale: [1, 1, 0.4], seg: 12 });
    b.box([0.17 * s, 0.17 * s, 0.06], { at: [x, y - 0.02, 0.06], color: '#C9364B', rot: [0, 0, Math.PI / 4], r: 0.01 });
  }
}

/** Tela com uma grade de fotos desenhada, sem copiar a interface de nenhum aplicativo. */
export const drawPhoneScreen: Draw2D = (ctx, w, h, fonts) => {
  ctx.fillStyle = '#FFF9EC'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#F0A7B2'; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.16, w * 0.16, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#FFF9EC'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `700 ${w * 0.2}px ${fonts.display}`; ctx.fillText('P', w * 0.5, h * 0.165);
  ctx.fillStyle = '#3A2A20'; ctx.font = `700 ${w * 0.098}px ${fonts.body}`;
  ctx.fillText('@paloma.albieri', w / 2, h * 0.31, w * 0.92);
  const colors = ['#E2856E', '#8FB7A8', '#E9B65F', '#C98BA8', '#3F7F6C', '#F0A7B2', '#7A9CC6', '#E9B65F', '#E2856E'];
  colors.forEach((color, i) => {
    ctx.fillStyle = color;
    ctx.fillRect(w * (0.05 + (i % 3) * 0.305), h * (0.38 + Math.floor(i / 3) * 0.175), w * 0.29, h * 0.165);
  });
  ctx.fillStyle = '#7A1226'; ctx.fillRect(w * 0.18, h * 0.92, w * 0.64, h * 0.055);
  ctx.fillStyle = '#FFF9EC'; ctx.font = `700 ${w * 0.075}px ${fonts.body}`; ctx.fillText('Me acompanhe', w / 2, h * 0.949);
};
