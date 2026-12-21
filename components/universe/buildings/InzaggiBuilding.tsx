'use client';

import { Blockout } from '../assets/Model';
import { CanvasPlane, type Draw2D } from '../assets/CanvasPlane';
import type { PartBuilder } from '../assets/PartBuilder';
import { Cat, coats } from '../characters/Cat';

const GOLD = '#86602B';
const HONEY = '#F0CB85';
const CREAM = '#FAF1DF';
const CORAL = '#E2856E';
const WOOD = '#B98253';
const GLOW = '#FFE3A8';

/** BLOCKOUT da INZAGGI Store: fachada com orelhinhas. Frente voltada para +z. */
export function InzaggiBuilding() {
  return (
    <>
      <Blockout draw={drawBuilding} seed={53} />
      <CanvasPlane draw={drawSign} size={[3.9, 0.72]} position={[0, 3.36, 2.77]} />
      <CanvasPlane draw={drawPaw} size={[1.3, 1.3]} position={[3.29, 1.95, 0.4]} rotation={[0, Math.PI / 2, 0]} />
      <group position={[2.1, 4.1, 2.05]} rotation={[0, 0.9, 0]}><Cat coat={coats.cream} sleep /></group>
    </>
  );
}

function display(b: PartBuilder, x: number) {
  b.group([x, 0.8, 2.52], 0, () => {
    b.box([1.8, 1.7, 0.05], { at: [0, 0, 0], color: GLOW, mat: 'glow' });
    b.box([1.8, 1.7, 0.03], { at: [0, 0, 0.12], color: '#CDE6E2', mat: 'glass' });
    for (const side of [-1, 1]) b.box([0.1, 1.86, 0.2], { at: [side * 0.92, -0.08, 0.06], color: GOLD, r: 0.03 });
    for (const y of [-0.08, 1.68]) b.box([1.94, 0.1, 0.2], { at: [0, y, 0.06], color: GOLD, r: 0.03 });
    // Silhueta de gato na vitrine
    b.ball(0.3, { at: [0, 0.06, 0.06], color: '#7A5426', scale: [1, 1.25, 0.25] });
    b.ball(0.23, { at: [0, 0.66, 0.06], color: '#7A5426', scale: [1.1, 0.95, 0.25] });
    for (const side of [-1, 1]) b.cyl(0, 0.1, 0.18, { at: [side * 0.15, 1, 0.06], color: '#7A5426', seg: 4, scale: [1, 1, 0.3], rot: [0, 0, -side * 0.2] });
  });
  // Floreira
  b.box([1.9, 0.26, 0.34], { at: [x, 0.3, 2.86], color: WOOD, r: 0.04 });
  for (let i = 0; i < 7; i++) {
    const px = x - 0.78 + i * 0.26;
    b.foliage(0.16, { at: [px, 0.46, 2.86], color: '#6E9A5C', blobs: 3 });
    b.ball(0.055, { at: [px, 0.72, 2.96], color: i % 2 ? '#F0A7B2' : '#FFF3D0', seg: 8 });
  }
  // Toldo
  for (let i = 0; i < 8; i++) {
    const color = i % 2 ? CREAM : CORAL;
    const px = x - 0.98 + i * 0.28;
    b.box([0.28, 0.06, 0.9], { at: [px, 2.66, 2.98], color, rot: [0.42, 0, 0] });
    b.cyl(0.14, 0.14, 0.06, { at: [px, 2.4, 3.39], color, rot: [Math.PI / 2, 0, 0], seg: 16 });
  }
}

function drawBuilding(b: PartBuilder) {
  b.box([6.8, 0.3, 5.4], { at: [0, 0, 0], color: '#DCCBAC', r: 0.06 });
  b.box([2, 0.18, 0.5], { at: [0, 0, 2.9], color: '#E8DABF', r: 0.05 });

  // Volume principal com tijolinhos aparentes nos cantos
  b.box([6.3, 3.5, 4.9], { at: [0, 0.28, 0], color: HONEY, r: 0.08 });
  for (let i = 0; i < 8; i++) for (const x of [-3.05, 3.05]) b.box([i % 2 ? 0.42 : 0.6, 0.34, 0.3], { at: [x, 0.34 + i * 0.42, 2.38], color: '#D99A6C', vary: 0.08, r: 0.03 });
  for (let i = 0; i < 8; i++) b.box([0.3, 0.34, i % 2 ? 0.42 : 0.6], { at: [3.08, 0.34 + i * 0.42, -2.2], color: '#D99A6C', vary: 0.08, r: 0.03 });

  display(b, -1.95);
  display(b, 1.95);

  // Porta com portinhola para gatos
  b.box([1.5, 2.3, 0.14], { at: [0, 0.3, 2.44], color: GOLD, r: 0.05 });
  b.box([1.2, 2.08, 0.1], { at: [0, 0.32, 2.5], color: '#A9743F', r: 0.04 });
  b.cyl(0.4, 0.4, 0.04, { at: [0, 1.66, 2.55], color: GLOW, rot: [Math.PI / 2, 0, 0], seg: 30, mat: 'glow' });
  b.torus(0.41, 0.045, { at: [0, 1.68, 2.58], color: GOLD });
  b.box([0.5, 0.52, 0.05], { at: [0, 0.36, 2.56], color: '#5C3D16', r: 0.12 });
  b.ball(0.05, { at: [0.46, 1.12, 2.6], color: '#E8CF9A', mat: 'satin' });
  b.box([1.2, 0.04, 0.42], { at: [0, 0.3, 2.82], color: CORAL, r: 0.015 });

  // Testeira, laje e orelhinhas
  b.box([4.3, 0.86, 0.16], { at: [0, 2.92, 2.66], color: GOLD, r: 0.07 });
  b.box([6.7, 0.28, 5.3], { at: [0, 3.76, 0], color: CREAM, r: 0.1 });
  for (const side of [-1, 1]) {
    b.cyl(0, 0.95, 1.5, { at: [side * 2.35, 4.02, -0.5], color: HONEY, seg: 4, rot: [0, Math.PI / 4, 0], scale: [1, 1, 1] });
    b.cyl(0, 0.52, 0.95, { at: [side * 2.35, 4.04, -0.1], color: '#F0A7B2', seg: 4, rot: [0, Math.PI / 4, 0] });
  }

  for (let i = 0; i < 15; i++) b.box([0.38, 0.05, 4.7], { at: [-2.8 + i * 0.4, 4.0, 0], color: '#DDB07F', vary: 0.09 });
  // Terraço: novelo gigante, almofadas e varal de luzes
  b.ball(0.72, { at: [0, 4.02, -0.7], color: CORAL, seg: 24 });
  for (const [x, y] of [[0.4, 0], [1.2, 0.5], [0.1, 1.1], [0.8, 1.9]]) b.torus(0.715, 0.035, { at: [0, 4.74, -0.7], color: '#C96A53', rot: [x, y, 0] });
  b.cyl(0.55, 0.6, 0.16, { at: [2.1, 4.02, 2.05], color: '#7FB3A2', seg: 28 });
  b.cyl(0.4, 0.45, 0.16, { at: [-1.9, 4.02, 1.6], color: '#F0A7B2', seg: 24 });
  for (let i = 0; i < 13; i++) {
    const k = i / 12;
    b.ball(0.055, { at: [-3 + k * 6, 4.85 - Math.sin(k * Math.PI) * 0.4, 2.4], color: '#FFD98A', mat: 'glow', seg: 8 });
  }
  for (const x of [-3, 3]) b.cyl(0.03, 0.03, 0.9, { at: [x, 4, 2.4], color: GOLD });

  // Lateral: moldura do selo e prateleiras para gatos
  b.box([0.08, 1.5, 1.5], { at: [3.2, 1.2, 0.4], color: GOLD, r: 0.03 });
  for (const [z, y] of [[-0.9, 0.9], [-1.5, 1.6], [-0.9, 2.3]]) b.box([0.5, 0.08, 0.55], { at: [3.36, y, z], color: WOOD, r: 0.03 });
}

const drawSign: Draw2D = (ctx, w, h, fonts) => {
  ctx.fillStyle = '#FFF9EC';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 ${h * 0.66}px ${fonts.display}`;
  ctx.fillText('INZAGGI Store', w / 2, h * 0.53);
};

const drawPaw: Draw2D = (ctx, w, h) => {
  ctx.fillStyle = '#FFF9EC';
  ctx.beginPath(); ctx.arc(w / 2, h / 2, w * 0.48, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#B3502F';
  ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.62, w * 0.17, h * 0.14, 0, 0, Math.PI * 2); ctx.fill();
  for (const [x, y] of [[0.27, 0.45], [0.42, 0.31], [0.58, 0.31], [0.73, 0.45]]) {
    ctx.beginPath(); ctx.ellipse(w * x, h * y, w * 0.065, h * 0.085, 0, 0, Math.PI * 2); ctx.fill();
  }
};
