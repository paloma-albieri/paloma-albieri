'use client';

import { Blockout } from '../assets/Model';
import { CanvasPlane, type Draw2D } from '../assets/CanvasPlane';
import type { PartBuilder } from '../assets/PartBuilder';
import { drawLipstick } from '../rooms/ugcModels';

const PLUM = '#4E3262';
const WALL = '#E3D6F0';
const CREAM = '#FAF6EC';
const PINK = '#EE97A8';
const GOLD = '#D9B468';
const GLOW = '#FFE3A8';
const DARK = '#2F2934';

/** BLOCKOUT do estúdio de UGC: câmera e batom gigantes no telhado. Frente voltada para +z. */
export function UgcBuilding() {
  return (
    <>
      <Blockout draw={drawStudio} seed={37} />
      <CanvasPlane draw={drawSign} size={[3.7, 0.62]} position={[0, 3.03, 2.47]} />
      <CanvasPlane draw={drawPoster} size={[1.5, 1.9]} position={[2.96, 1.75, 0.3]} rotation={[0, Math.PI / 2, 0]} />
    </>
  );
}

function drawStudio(b: PartBuilder) {
  b.box([6.1, 0.28, 4.8], { at: [0, 0, 0], color: '#DCCBAC', r: 0.06 });
  b.box([1.9, 0.16, 0.4], { at: [0, 0, 2.55], color: '#E8DABF', r: 0.05 });
  b.box([5.7, 3.1, 4.4], { at: [0, 0.26, 0], color: WALL, r: 0.12 });
  b.box([5.78, 0.5, 4.48], { at: [0, 0.3, 0], color: PLUM, r: 0.05 });
  for (const x of [-2.82, 2.82]) b.box([0.2, 3, 0.2], { at: [x, 0.3, 2.18], color: CREAM, r: 0.05 });

  // Vitrines
  for (const x of [-1.8, 1.8]) {
    b.box([1.5, 1.5, 0.05], { at: [x, 0.98, 2.2], color: GLOW, mat: 'glow' });
    for (const side of [-0.79, 0.79]) b.box([0.12, 1.7, 0.18], { at: [x + side, 0.88, 2.24], color: PLUM, r: 0.03 });
    for (const y of [0.88, 2.48]) b.box([1.7, 0.12, 0.18], { at: [x, y, 2.24], color: PLUM, r: 0.03 });
    for (let i = 0; i < 6; i++) b.box([0.29, 0.06, 0.7], { at: [x - 0.725 + i * 0.29, 2.54, 2.55], color: i % 2 ? CREAM : '#B69AD6', rot: [0.42, 0, 0] });
  }
  drawLipstick(b, [-2.15, 1, 2.36], 0.95, '#C9364B');
  b.cyl(0.14, 0.14, 0.5, { at: [-1.75, 1, 2.36], color: '#A8D8CB', seg: 18 });
  b.cyl(0.12, 0.12, 0.34, { at: [-1.4, 1, 2.36], color: PINK, seg: 18 });
  b.box([0.36, 0.7, 0.05], { at: [1.5, 1, 2.36], color: DARK, r: 0.02 });
  b.torus(0.2, 0.04, { at: [2.1, 1.35, 2.36], color: PINK, arc: Math.PI });
  for (const x of [1.9, 2.3]) b.cyl(0.1, 0.1, 0.08, { at: [x, 1.24, 2.36], color: PINK, rot: [0, 0, Math.PI / 2], seg: 16 });

  // Porta
  b.box([1.36, 2, 0.14], { at: [0, 0.28, 2.2], color: PLUM, r: 0.05 });
  b.box([1.06, 1.78, 0.1], { at: [0, 0.3, 2.26], color: '#7C5A9C', r: 0.04 });
  b.box([0.7, 0.85, 0.04], { at: [0, 1.02, 2.31], color: GLOW, mat: 'glow' });
  b.ball(0.05, { at: [0.4, 0.92, 2.35], color: GOLD, mat: 'satin' });
  b.box([1.1, 0.04, 0.4], { at: [0, 0.29, 2.55], color: PINK, r: 0.015 });

  // Testeira e laje
  b.box([4, 0.74, 0.16], { at: [0, 2.66, 2.36], color: PLUM, r: 0.07 });
  b.box([6.1, 0.26, 4.8], { at: [0, 3.34, 0], color: CREAM, r: 0.1 });
  for (let i = 0; i < 13; i++) b.box([0.4, 0.05, 4.1], { at: [-2.52 + i * 0.42, 3.58, 0], color: '#DDB07F', vary: 0.09 });

  // Câmera gigante, voltada para a rua
  b.box([2, 1.25, 0.95], { at: [0.5, 3.75, -0.3], color: PLUM, r: 0.16, mat: 'satin' });
  b.box([2.02, 0.26, 0.97], { at: [0.5, 4.5, -0.3], color: PINK, r: 0.04 });
  b.box([0.7, 0.28, 0.6], { at: [0.5, 4.97, -0.3], color: DARK, r: 0.08 });
  b.cyl(0.13, 0.13, 0.12, { at: [1.2, 4.98, -0.3], color: '#C9364B', seg: 20 });
  b.cyl(0.47, 0.47, 0.4, { at: [0.5, 4.13, 0.3], color: DARK, rot: [Math.PI / 2, 0, 0], seg: 34, mat: 'satin' });
  b.cyl(0.35, 0.35, 0.03, { at: [0.5, 4.32, 0.52], color: '#7FB4C4', rot: [Math.PI / 2, 0, 0], seg: 30, mat: 'satin' });
  b.torus(0.47, 0.04, { at: [0.5, 4.33, 0.5], color: GOLD, mat: 'satin' });
  drawLipstick(b, [-1.75, 3.62, 0.4], 2, '#C9364B');

  for (const [x, z] of [[-2.4, -1.5], [2.4, 1.5]]) {
    b.cyl(0.26, 0.2, 0.34, { at: [x, 3.62, z], color: '#D08A6C' });
    b.foliage(0.36, { at: [x, 3.88, z], color: '#5F9160', blobs: 5 });
  }
  b.box([0.08, 2.1, 1.7], { at: [2.88, 0.72, 0.3], color: PLUM, r: 0.03 });
}

const drawSign: Draw2D = (ctx, w, h, fonts) => {
  ctx.fillStyle = '#FFF9EC'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `700 ${h * 0.72}px ${fonts.display}`;
  ctx.fillText('UGC Creator', w / 2, h * 0.52);
};

const drawPoster: Draw2D = (ctx, w, h, fonts) => {
  ctx.fillStyle = '#FFF9EC'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = PLUM; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `700 ${h * 0.16}px ${fonts.display}`;
  ['Conteúdo', 'de vida', 'real'].forEach((line, i) => ctx.fillText(line, w / 2, h * (0.28 + i * 0.2), w * 0.9));
  ctx.fillStyle = PINK; ctx.fillRect(w * 0.3, h * 0.84, w * 0.4, h * 0.02);
};
