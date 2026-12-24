import { socialRoom } from '@/lib/universe/socialCopy';
import type { Draw2D } from '../assets/CanvasPlane';
import type { PartBuilder } from '../assets/PartBuilder';
import { roomShell } from './shell';
import { plant } from './sitesModels';

/** BLOCKOUT do estúdio de Social Media. Modelos próprios. */
const WINE = '#7A1226';
const CREAM = '#FAF1DF';
const PINK = '#EE97A8';
const GOLD = '#86602B';
const BRASS = '#D9B468';
const WOOD = '#B98253';
const HONEY = '#E9B65F';
const TEAL = '#3F7F6C';
const DARK = '#3A2A28';

export function drawSocialShell(b: PartBuilder) {
  roomShell(b, { base: '#5C2030', floor: '#D3A07A', wall: '#F6DAD3', panel: '#96384A', slat: '#A94B5C', trim: '#FFF7EA' }, [1.5, 0.8]);
}

export function drawSocialDecor(b: PartBuilder) {
  b.cyl(2.2, 2.2, 0.035, { at: [-0.7, 0, 1.3], color: WINE, seg: 52 });
  b.cyl(2, 2, 0.04, { at: [-0.7, 0, 1.3], color: '#F8E2DC', seg: 52 });
  b.torus(1.65, 0.03, { at: [-0.7, 0.04, 1.3], color: PINK, rot: [Math.PI / 2, 0, 0], scale: [1, 1, 0.4] });
  b.group([5.5, 0, 4.2], 0, () => plant(b, 1.1, CREAM));
  b.group([-5.6, 0, -4], 0, () => plant(b, 1.15, PINK));
  for (let i = 0; i < 25; i++) {
    const k = i / 24;
    b.ball(0.05, { at: [-6 + k * 12, 4.05 - Math.abs(Math.sin(k * Math.PI * 3)) * 0.28, -4.72], color: '#FFD98A', mat: 'glow', seg: 8 });
  }
}

/** Espelho com moldura de celular: o perfil visto por quem chega. */
export function drawProfileMirror(b: PartBuilder) {
  b.box([1.36, 2.5, 0.16], { at: [0, 0.14, 0], color: WINE, r: 0.075, mat: 'satin' });
  b.box([1.14, 2.2, 0.04], { at: [0, 0.29, 0.08], color: '#D3EAEE', r: 0.015, mat: 'satin' });
  b.box([0.34, 0.05, 0.03], { at: [0, 2.53, 0.08], color: DARK, r: 0.01 });
  // Silhueta refletida e brilhos
  b.ball(0.2, { at: [0, 1.62, 0.1], color: '#A9C9D0', scale: [1, 1.1, 0.15], seg: 20 });
  b.ball(0.42, { at: [0, 0.86, 0.1], color: '#A9C9D0', scale: [1, 0.95, 0.08], seg: 20 });
  for (const [x, y] of [[-0.36, 1.7], [-0.24, 1.86]]) b.box([0.05, 0.6, 0.01], { at: [x, y, 0.13], color: '#FFFFFF', rot: [0, 0, -0.5] });
  for (const x of [-0.5, 0.5]) b.box([0.12, 0.16, 0.6], { at: [x, 0, 0], color: GOLD, r: 0.03 });
}

/** Bússola gigante sobre um pedestal. */
export function drawCompass(b: PartBuilder) {
  b.cyl(0.42, 0.52, 0.1, { at: [0, 0, 0], color: WOOD, seg: 32 });
  b.cyl(0.15, 0.24, 0.62, { at: [0, 0.09, 0], color: WINE });
  b.group([0, 0.72, 0], Math.PI / 4, () => {
    b.cyl(0.66, 0.6, 0.2, { at: [0, 0, 0], color: BRASS, rot: [0.42, 0, 0], seg: 44, mat: 'satin' });
    b.cyl(0.56, 0.56, 0.03, { at: [0, 0.19, 0.075], color: '#FFFDF6', rot: [0.42, 0, 0], seg: 44 });
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const flat = Math.cos(angle) * 0.47;
      b.ball(i % 3 ? 0.022 : 0.042, { at: [Math.sin(angle) * 0.47, 0.2 - flat * 0.41, 0.09 + flat * 0.91], color: i % 3 ? GOLD : WINE, seg: 8 });
    }
  });
}

/** Agulha solta da bússola, deitada, com o eixo na origem: gira no clique. */
export function drawNeedle(b: PartBuilder) {
  for (const [side, color] of [[-1, '#C9364B'], [1, '#6E8E9A']] as const) b.box([0.13, 0.03, 0.38], { at: [0, 0, side * 0.19], color, r: 0.01, mat: 'satin' });
  b.ball(0.055, { at: [0, -0.02, 0], color: BRASS, mat: 'satin' });
}

/** Quadro do calendário: cartões coloridos ligados por um caminho. */
export function drawCalendar(b: PartBuilder) {
  b.box([2.9, 2, 0.1], { at: [0, 1.6, 0], color: WINE, r: 0.05 });
  b.box([2.7, 1.8, 0.03], { at: [0, 1.7, 0.055], color: '#FFF9EC', r: 0.01 });
  b.box([2.7, 0.32, 0.03], { at: [0, 3.18, 0.07], color: PINK, r: 0.01 });
  for (let i = 0; i < 5; i++) b.torus(0.06, 0.018, { at: [-1.1 + i * 0.55, 3.56, 0.08], color: BRASS, mat: 'satin' });
  const colors = [HONEY, '#8FB7A8', PINK, '#7A9CC6', '#E2856E'];
  for (let row = 0; row < 3; row++) for (let col = 0; col < 5; col++) {
    const filled = (row * 5 + col) % 3 !== 1;
    b.box([0.44, 0.38, 0.025], { at: [-1.04 + col * 0.52, 2.72 - row * 0.46, 0.075], color: filled ? colors[(row + col * 2) % 5] : '#EFE3D0', r: 0.01 });
    if (filled) b.box([0.26, 0.045, 0.015], { at: [-1.04 + col * 0.52, 2.86 - row * 0.46, 0.1], color: '#FFFDF6' });
  }
}

/** Claquete em pé, com câmera no tripé e cadeira de direção. */
export function drawClapper(b: PartBuilder) {
  b.group([-0.5, 0, 0.35], 0.25, () => {
    b.box([1, 0.72, 0.08], { at: [0, 0.52, 0], color: DARK, r: 0.03 });
    for (const x of [-0.36, 0.36]) b.cyl(0.03, 0.03, 0.6, { at: [x, 0, -0.06], color: WOOD, rot: [0.12, 0, 0] });
    b.group([0, 1.26, 0], 0, () => {
      b.box([1, 0.15, 0.09], { at: [0, 0, 0], color: '#FFFDF6', r: 0.02 });
      for (let i = 0; i < 4; i++) b.box([0.13, 0.15, 0.095], { at: [-0.36 + i * 0.25, 0, 0], color: DARK, rot: [0, 0, 0.0] });
    });
    for (let i = 0; i < 3; i++) b.box([0.72 - i * 0.16, 0.05, 0.02], { at: [-0.08 * i, 1.04 - i * 0.17, 0.045], color: ['#FFFDF6', PINK, HONEY][i] });
  });
  // Câmera
  b.group([0.75, 0, -0.35], -0.6, () => {
    for (let i = 0; i < 3; i++) {
      const angle = (i / 3) * Math.PI * 2;
      b.cyl(0.03, 0.025, 1.15, { at: [Math.sin(angle) * 0.22, 0, Math.cos(angle) * 0.22], color: DARK, rot: [-Math.cos(angle) * 0.34, 0, Math.sin(angle) * 0.34] });
    }
    b.box([0.5, 0.36, 0.34], { at: [0, 1.12, 0], color: WINE, r: 0.06, mat: 'satin' });
    b.cyl(0.14, 0.14, 0.24, { at: [0, 1.18, 0.26], color: DARK, rot: [Math.PI / 2, 0, 0], mat: 'satin' });
    b.cyl(0.1, 0.1, 0.02, { at: [0, 1.29, 0.39], color: '#7FB4C4', rot: [Math.PI / 2, 0, 0], mat: 'satin' });
    for (const x of [-0.13, 0.13]) b.cyl(0.13, 0.13, 0.09, { at: [x, 1.48, 0], color: DARK, rot: [Math.PI / 2, 0, 0], seg: 20 });
    b.ball(0.03, { at: [0.2, 1.38, 0.17], color: '#FF6B6B', mat: 'glow', seg: 8 });
  });
}

/** Régua de cima da claquete, com a dobradiça na origem: bate no clique. */
export function drawClapArm(b: PartBuilder) {
  b.box([1, 0.15, 0.09], { at: [0.5, 0, 0], color: '#FFFDF6', r: 0.02 });
  for (let i = 0; i < 4; i++) b.box([0.13, 0.15, 0.095], { at: [0.14 + i * 0.25, 0, 0], color: DARK });
}

/** Caixa de som de chão, com dois alto-falantes. */
export function drawSpeaker(b: PartBuilder) {
  b.box([0.7, 1.3, 0.54], { at: [0, 0.06, 0], color: WINE, r: 0.07, mat: 'satin' });
  b.box([0.58, 1.16, 0.03], { at: [0, 0.13, 0.27], color: DARK, r: 0.01 });
  for (const [y, size] of [[0.42, 0.22], [0.98, 0.14]]) {
    b.cyl(size, size, 0.04, { at: [0, y, 0.28], color: BRASS, rot: [Math.PI / 2, 0, 0], seg: 28, mat: 'satin' });
    b.cyl(size * 0.82, size * 0.82, 0.05, { at: [0, y, 0.285], color: '#5C2030', rot: [Math.PI / 2, 0, 0], seg: 28 });
    b.ball(size * 0.34, { at: [0, y - size * 0.34, 0.32], color: BRASS, seg: 14, mat: 'satin' });
  }
  for (const x of [-0.24, 0.24]) for (const z of [-0.16, 0.16]) b.cyl(0.05, 0.04, 0.07, { at: [x, 0, z], color: DARK });
}

/** Janela redonda: moldura e travessas. O céu é um CanvasPlane. */
export function drawWindowFrame(b: PartBuilder) {
  b.torus(0.86, 0.07, { at: [0, 0, 0], color: '#FFF7EA' });
  b.box([0.05, 1.7, 0.05], { at: [0, -0.85, 0.02], color: '#FFF7EA' });
  b.box([1.7, 0.05, 0.05], { at: [0, -0.025, 0.02], color: '#FFF7EA' });
}

export const drawDaySky: Draw2D = (ctx, w, h) => {
  ctx.save();
  ctx.beginPath(); ctx.arc(w / 2, h / 2, w / 2, 0, Math.PI * 2); ctx.clip();
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#F1A9B0'); sky.addColorStop(1, '#FFE9CC');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#FFF9EC';
  for (const [x, y, size] of [[0.3, 0.34, 0.09], [0.4, 0.3, 0.12], [0.51, 0.35, 0.08], [0.66, 0.6, 0.07], [0.75, 0.57, 0.1]]) { ctx.beginPath(); ctx.arc(w * x, h * y, w * size, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
};

/** Suporte do painel de resultados. O gráfico é um CanvasPlane. */
export function drawChartFrame(b: PartBuilder) {
  b.box([2.7, 1.7, 0.12], { at: [0, 1.75, 0], color: DARK, r: 0.05, mat: 'satin' });
  // Mesinha com barras em volume
  b.box([2.2, 0.62, 0.62], { at: [0, 0, 0.34], color: '#A94B5C', r: 0.05 });
  b.box([2.3, 0.07, 0.72], { at: [0, 0.62, 0.34], color: WOOD, r: 0.02 });
  for (let i = 0; i < 5; i++) b.box([0.26, 0.14 + [0.1, 0.06, 0.24, 0.32, 0.5][i], 0.26], { at: [-0.8 + i * 0.4, 0.69, 0.34], color: [PINK, HONEY, '#8FB7A8', '#7A9CC6', '#C9364B'][i], r: 0.03 });
}

/** Cesto furado: posts amassados caindo junto com moedas. */
export function drawBasket(b: PartBuilder) {
  b.cyl(0.62, 0.46, 0.9, { at: [0, 0, 0], color: '#9AA3A8', seg: 30, mat: 'satin' });
  b.cyl(0.55, 0.55, 0.03, { at: [0, 0.88, 0], color: '#5B6468', seg: 30 });
  b.torus(0.62, 0.045, { at: [0, 0.9, 0], color: WINE, rot: [Math.PI / 2, 0, 0] });
  // Posts amassados e soltos
  for (const [x, y, z, color, turn] of [[-0.2, 0.88, 0.1, PINK, 0.4], [0.18, 0.94, -0.12, '#8FB7A8', 1.1], [0.06, 1.08, 0.14, HONEY, 0.2], [-0.14, 1.18, -0.1, '#7A9CC6', 2]] as const) {
    b.box([0.4, 0.42, 0.05], { at: [x, y, z], color, rot: [0.4, turn, 0.3], r: 0.02 });
    b.box([0.2, 0.05, 0.06], { at: [x, y + 0.2, z], color: '#FFFDF6', rot: [0.4, turn, 0.3] });
  }
  for (const [x, z, color] of [[-0.95, 0.35, PINK], [0.7, 0.75, HONEY], [-0.5, 0.95, '#7A9CC6']] as const) b.box([0.36, 0.05, 0.38], { at: [x, 0, z], color, rot: [0, x * 2, 0], r: 0.015 });
  // Moedas escapando pelo rasgo na frente
  b.box([0.26, 0.3, 0.05], { at: [0.05, 0.06, 0.49], color: DARK, r: 0.02 });
  for (const [x, y, z, tilt] of [[0.05, 0.1, 0.55, 1.2], [0.1, 0, 0.8, 0], [-0.12, 0, 0.98, 0], [0.28, 0, 1.08, 0], [0.06, 0.035, 0.98, 0.15], [0.42, 0, 0.62, 0]]) {
    b.cyl(0.12, 0.12, 0.035, { at: [x, y, z], color: '#F2C230', rot: [tilt, 0, 0], seg: 22, mat: 'satin' });
  }
}

/** Ring light de pé. O aro usa o material luminoso. */
export function drawRingLight(b: PartBuilder) {
  for (let i = 0; i < 3; i++) {
    const angle = (i / 3) * Math.PI * 2 + 0.4;
    b.cyl(0.028, 0.025, 0.6, { at: [Math.sin(angle) * 0.2, 0, Math.cos(angle) * 0.2], color: DARK, rot: [-Math.cos(angle) * 0.6, 0, Math.sin(angle) * 0.6] });
  }
  b.cyl(0.03, 0.03, 1.2, { at: [0, 0.4, 0], color: DARK });
  b.torus(0.46, 0.075, { at: [0, 2.06, 0], color: '#FFF6DC', mat: 'glow' });
  b.torus(0.46, 0.08, { at: [0, 2.06, -0.05], color: PINK });
  b.box([0.22, 0.42, 0.04], { at: [0, 1.85, 0], color: DARK, r: 0.02 });
}

/** Mesinha de conversa com duas poltronas e xícaras. */
export function drawTalkTable(b: PartBuilder) {
  b.cyl(0.62, 0.62, 0.07, { at: [0, 0.58, 0], color: WOOD, seg: 36 });
  b.cyl(0.07, 0.24, 0.58, { at: [0, 0, 0], color: WINE });
  for (const [x, z, turn, color] of [[-1.15, 0.1, Math.PI / 2, WINE], [0.25, -1.15, 0, TEAL]] as const) b.group([x, 0, z], turn, () => {
    b.box([0.9, 0.34, 0.8], { at: [0, 0.12, 0], color, r: 0.1 });
    b.box([0.9, 0.62, 0.24], { at: [0, 0.36, -0.32], color, r: 0.1 });
    for (const side of [-0.42, 0.42]) b.box([0.18, 0.34, 0.8], { at: [side, 0.32, 0], color, r: 0.07 });
  });
  for (const [x, z, color] of [[-0.26, 0.1, PINK], [0.24, -0.14, HONEY]] as const) {
    b.cyl(0.085, 0.07, 0.14, { at: [x, 0.65, z], color, mat: 'satin' });
    b.cyl(0.07, 0.07, 0.01, { at: [x, 0.785, z], color: '#3B2518' });
  }
  b.box([0.36, 0.03, 0.26], { at: [0.12, 0.65, 0.26], color: '#FFFDF6', rot: [0, 0.3, 0], r: 0.01 });
}

export const drawChart: Draw2D = (ctx, w, h, fonts) => {
  ctx.fillStyle = '#4A1220'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#FFF9EC'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.font = `700 ${h * 0.13}px ${fonts.display}`;
  ctx.fillText('O que gerou conversa?', w * 0.07, h * 0.16);
  // Ilustração: sem números, para não sugerir resultado real.
  ctx.strokeStyle = '#8FB7A8'; ctx.lineWidth = h * 0.028; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const line = [[0.08, 0.78], [0.24, 0.66], [0.38, 0.72], [0.54, 0.52], [0.7, 0.56], [0.9, 0.34]];
  ctx.beginPath(); line.forEach(([x, y], i) => (i ? ctx.lineTo(w * x, h * y) : ctx.moveTo(w * x, h * y))); ctx.stroke();
  ctx.fillStyle = '#F2C230';
  for (const [x, y] of line) { ctx.beginPath(); ctx.arc(w * x, h * y, h * 0.032, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#EE97A8'; ctx.fillRect(w * 0.07, h * 0.89, w * 0.86, h * 0.012);
};

/** Frase grande na parede: é a primeira coisa que o visitante lê. */
export const drawManifesto: Draw2D = (ctx, w, h, fonts) => {
  const [first, second, punchline] = socialRoom.wall;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#7A1226';
  ctx.font = `700 ${h * 0.235}px ${fonts.display}`;
  ctx.fillText(first, w / 2, h * 0.17, w * 0.98);
  ctx.fillText(second, w / 2, h * 0.43, w * 0.98);
  ctx.fillStyle = '#A8324A';
  ctx.font = `600 ${h * 0.19}px ${fonts.body}`;
  ctx.fillText(punchline, w / 2, h * 0.76, w * 0.98);
};
