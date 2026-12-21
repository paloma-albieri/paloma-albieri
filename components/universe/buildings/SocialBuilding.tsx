'use client';

import { Blockout } from '../assets/Model';
import { CanvasPlane, type Draw2D } from '../assets/CanvasPlane';
import type { PartBuilder } from '../assets/PartBuilder';

const WINE = '#7A1226';
const BLUSH = '#F1D3CC';
const CREAM = '#FAF1DF';
const GOLD = '#C79A54';
const GLOW = '#FFE3A8';
const PINK = '#EE97A8';

/** BLOCKOUT do estúdio de Social Media: balão de conversa no telhado. Frente voltada para +z. */
export function SocialBuilding() {
  return (
    <>
      <Blockout draw={drawStudio} seed={71} />
      <CanvasPlane draw={drawSign} size={[3.7, 0.62]} position={[0, 3.13, 2.57]} />
      <CanvasPlane draw={drawPoster} size={[1.5, 1.9]} position={[3.06, 1.75, 0.3]} rotation={[0, Math.PI / 2, 0]} />
    </>
  );
}

/** Coração em volume, com a ponta para baixo. */
export function drawHeart(b: PartBuilder, at: [number, number, number], size: number, color: string) {
  b.group(at, 0, () => {
    for (const side of [-1, 1]) b.ball(0.36 * size, { at: [side * 0.25 * size, 0, 0], color, scale: [1, 1, 0.45], seg: 18 });
    b.box([0.6 * size, 0.6 * size, 0.28 * size], { at: [0, -0.2 * size, 0], color, rot: [0, 0, Math.PI / 4], r: 0.05 * size });
  });
}

function drawStudio(b: PartBuilder) {
  b.box([6.3, 0.28, 5], { at: [0, 0, 0], color: '#DCCBAC', r: 0.06 });
  b.box([1.9, 0.16, 0.5], { at: [0, 0, 2.7], color: '#E8DABF', r: 0.05 });
  b.box([5.9, 3.2, 4.6], { at: [0, 0.26, 0], color: BLUSH, r: 0.12 });
  b.box([5.98, 0.56, 4.68], { at: [0, 0.3, 0], color: WINE, r: 0.05 });
  for (const x of [-2.92, 2.92]) b.box([0.2, 3.1, 0.2], { at: [x, 0.3, 2.28], color: CREAM, r: 0.05 });

  // Vitrines: à esquerda a ring light, à direita os cartões do calendário
  for (const x of [-1.85, 1.85]) {
    b.box([1.6, 1.6, 0.05], { at: [x, 0.98, 2.3], color: GLOW, mat: 'glow' });
    for (const side of [-0.84, 0.84]) b.box([0.12, 1.8, 0.18], { at: [x + side, 0.88, 2.34], color: WINE, r: 0.03 });
    for (const y of [0.88, 2.58]) b.box([1.8, 0.12, 0.18], { at: [x, y, 2.34], color: WINE, r: 0.03 });
    for (let i = 0; i < 7; i++) {
      const color = i % 2 ? CREAM : PINK;
      b.box([0.28, 0.06, 0.8], { at: [x - 0.84 + i * 0.28, 2.62, 2.72], color, rot: [0.42, 0, 0] });
      b.cyl(0.14, 0.14, 0.06, { at: [x - 0.84 + i * 0.28, 2.38, 3.08], color, rot: [Math.PI / 2, 0, 0], seg: 14 });
    }
    b.box([1.7, 0.24, 0.32], { at: [x, 0.32, 2.62], color: '#B98253', r: 0.04 });
    for (let i = 0; i < 6; i++) {
      b.foliage(0.15, { at: [x - 0.66 + i * 0.26, 0.48, 2.62], color: '#6E9A5C', blobs: 3 });
      b.ball(0.055, { at: [x - 0.66 + i * 0.26, 0.72, 2.72], color: i % 2 ? PINK : '#FFF3D0', seg: 8 });
    }
  }
  b.torus(0.42, 0.07, { at: [-1.85, 1.95, 2.42], color: '#FFFDF4', mat: 'glow' });
  b.cyl(0.03, 0.03, 0.55, { at: [-1.85, 1.02, 2.42], color: WINE });
  for (let i = 0; i < 9; i++) b.box([0.34, 0.34, 0.03], { at: [1.42 + (i % 3) * 0.43, 1.14 + Math.floor(i / 3) * 0.44, 2.36], color: [PINK, '#E9B65F', '#8FB7A8', CREAM][(i * 3) % 4], r: 0.01 });

  // Porta
  b.box([1.36, 2.1, 0.14], { at: [0, 0.28, 2.3], color: WINE, r: 0.05 });
  b.box([1.06, 1.88, 0.1], { at: [0, 0.3, 2.36], color: '#9A2B40', r: 0.04 });
  b.box([0.7, 0.9, 0.04], { at: [0, 1.06, 2.41], color: GLOW, mat: 'glow' });
  b.ball(0.05, { at: [0.4, 0.95, 2.45], color: '#E8CF9A', mat: 'satin' });
  b.box([1.1, 0.04, 0.42], { at: [0, 0.29, 2.68], color: PINK, r: 0.015 });

  // Testeira e laje
  b.box([4, 0.74, 0.16], { at: [0, 2.76, 2.46], color: WINE, r: 0.07 });
  b.box([6.3, 0.26, 5], { at: [0, 3.44, 0], color: CREAM, r: 0.1 });
  for (let i = 0; i < 14; i++) b.box([0.38, 0.05, 4.3], { at: [-2.6 + i * 0.4, 3.68, 0], color: '#DDB07F', vary: 0.09 });

  // Balão de conversa com coração
  b.cyl(0.05, 0.07, 0.7, { at: [-0.5, 3.7, -0.4], color: GOLD });
  b.cyl(0.05, 0.07, 0.7, { at: [0.7, 3.7, -0.4], color: GOLD });
  b.box([2.7, 1.6, 0.5], { at: [0.1, 4.25, -0.4], color: '#FFFDF6', r: 0.24 });
  b.cyl(0.3, 0, 0.55, { at: [-0.85, 3.86, -0.4], color: '#FFFDF6', seg: 4, rot: [0, Math.PI / 4, 0.35] });
  drawHeart(b, [0.1, 5.18, -0.12], 1.1, '#C9364B');

  // Terraço: vasos e luzinhas
  for (const [x, z] of [[-2.4, 1.6], [2.4, -1.6], [2.4, 1.6]]) {
    b.cyl(0.26, 0.2, 0.34, { at: [x, 3.72, z], color: '#D08A6C' });
    b.foliage(0.36, { at: [x, 3.98, z], color: '#5F9160', blobs: 5 });
  }
  for (const x of [-2.9, 2.9]) b.cyl(0.03, 0.03, 0.9, { at: [x, 3.7, 2.2], color: GOLD });
  for (let i = 0; i < 12; i++) b.ball(0.055, { at: [-2.9 + (i / 11) * 5.8, 4.55 - Math.sin((i / 11) * Math.PI) * 0.4, 2.2], color: '#FFD98A', mat: 'glow', seg: 8 });

  // Moldura do cartaz lateral
  b.box([0.08, 2.1, 1.7], { at: [2.98, 0.72, 0.3], color: WINE, r: 0.03 });
}

const drawSign: Draw2D = (ctx, w, h, fonts) => {
  ctx.fillStyle = '#FFF9EC';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 ${h * 0.72}px ${fonts.display}`;
  ctx.fillText('Social Media', w / 2, h * 0.52);
};

const drawPoster: Draw2D = (ctx, w, h, fonts) => {
  ctx.fillStyle = '#FFF9EC'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#7A1226'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `700 ${h * 0.15}px ${fonts.display}`;
  ['Estratégia', 'antes', 'do post'].forEach((line, i) => ctx.fillText(line, w / 2, h * (0.28 + i * 0.2)));
  ctx.fillStyle = '#EE97A8'; ctx.fillRect(w * 0.3, h * 0.84, w * 0.4, h * 0.02);
};
