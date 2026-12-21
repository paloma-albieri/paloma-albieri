'use client';

import { Blockout } from '../assets/Model';
import { CanvasPlane, type Draw2D } from '../assets/CanvasPlane';
import type { PartBuilder } from '../assets/PartBuilder';
import { Cat, coats } from '../characters/Cat';
import { Steam } from '../world/Steam';

const GOLD = '#86602B';
const CREAM = '#FBF1DD';
const ROSE = '#EBB9A4';
const TILE = '#C9694E';
const WOOD = '#B98253';
const GLOW = '#FFE3A8';

const EAVE = 2.7;
const RIDGE = 4.6;
const HALF_DEPTH = 2.1;
const SLOPE = Math.atan((RIDGE - EAVE) / HALF_DEPTH);

/** BLOCKOUT da casinha da Paloma: chalé de telhado de duas águas com pergolado de pole ao lado. Frente voltada para +z. */
export function QuemBuilding() {
  return (
    <>
      <Blockout draw={drawHouse} seed={61} />
      <CanvasPlane draw={drawSign} size={[2.5, 0.5]} position={[0, 2.63, 3.03]} />
      <group position={[1.5, 1.02, 2.42]} rotation={[0, 1.2, 0]} scale={0.8}><Cat coat={coats.orange} sleep /></group>
      <group position={[1.7, 4.68, 0]} rotation={[0, 1.4, 0]} scale={0.8}><Cat coat={coats.charcoal} sleep /></group>
      <group position={[-1.4, 5.35, -0.9]} scale={2.6}><Steam position={[0, 0, 0]} /></group>
    </>
  );
}

function drawHouse(b: PartBuilder) {
  b.box([5.2, 0.28, 4.8], { at: [0, 0, 0], color: '#DCCBAC', r: 0.06 });
  b.box([4.7, EAVE - 0.1, HALF_DEPTH * 2], { at: [0, 0.2, 0], color: CREAM, r: 0.06 });
  b.box([4.78, 0.5, HALF_DEPTH * 2 + 0.08], { at: [0, 0.24, 0], color: ROSE, r: 0.04 });

  // Empenas de tábuas verticais acompanhando o telhado
  for (const x of [-2.32, 2.32]) for (let i = 0; i < 14; i++) {
    const z = -1.95 + i * 0.3;
    const top = RIDGE - (Math.abs(z) / HALF_DEPTH) * (RIDGE - EAVE);
    b.box([0.08, Math.max(0.05, top - EAVE + 0.02), 0.28], { at: [x, EAVE, z], color: ROSE, vary: 0.05, r: 0.01 });
  }

  // Telhado: fileiras de telhas nas duas águas e cumeeira
  for (const side of [-1, 1]) for (let row = 0; row < 8; row++) {
    const along = 0.22 + row * 0.41;
    b.box([5.4, 0.13, 0.46], {
      at: [0, RIDGE - Math.sin(SLOPE) * along + 0.02, side * Math.cos(SLOPE) * along], rot: [side * (SLOPE - 0.08), 0, 0], color: TILE, vary: 0.09, r: 0.04
    });
  }
  b.cyl(0.13, 0.13, 5.5, { at: [0, RIDGE - 2.62, 0], color: '#A9523B', rot: [0, 0, Math.PI / 2], seg: 14 });

  // Chaminé
  b.box([0.6, 1.5, 0.6], { at: [-1.4, 3.7, -0.9], color: '#D99A6C', r: 0.04 });
  b.box([0.74, 0.14, 0.74], { at: [-1.4, 5.2, -0.9], color: CREAM, r: 0.03 });

  // Porta arredondada
  b.box([1.24, 1.5, 0.12], { at: [0, 0.28, 2.12], color: GOLD, r: 0.05 });
  b.cyl(0.62, 0.62, 0.12, { at: [0, 1.7, 2.12], color: GOLD, rot: [Math.PI / 2, 0, 0], seg: 32 });
  b.box([1, 1.46, 0.1], { at: [0, 0.3, 2.17], color: '#3F7F6C', r: 0.03 });
  b.cyl(0.5, 0.5, 0.1, { at: [0, 1.7, 2.17], color: '#3F7F6C', rot: [Math.PI / 2, 0, 0], seg: 32 });
  b.cyl(0.24, 0.24, 0.04, { at: [0, 1.56, 2.23], color: GLOW, rot: [Math.PI / 2, 0, 0], seg: 24, mat: 'glow' });
  b.torus(0.25, 0.035, { at: [0, 1.58, 2.26], color: CREAM });
  b.ball(0.05, { at: [0.36, 0.95, 2.27], color: '#E8CF9A', mat: 'satin' });
  b.box([1.1, 0.04, 0.44], { at: [0, 0.28, 2.6], color: '#E2856E', r: 0.015 });

  // Varandinha com telhadinho e placa
  b.box([3.1, 0.16, 0.7], { at: [0, 0, 2.65], color: '#E8DABF', r: 0.04 });
  for (const x of [-1.32, 1.32]) b.box([0.12, 2.4, 0.12], { at: [x, 0.16, 2.86], color: WOOD, r: 0.03 });
  b.box([2.9, 0.62, 0.12], { at: [0, 2.32, 2.94], color: GOLD, r: 0.05 });
  b.box([3.1, 0.12, 1.05], { at: [0, 2.94, 2.6], color: TILE, rot: [0.16, 0, 0], r: 0.04 });

  // Janelas da frente com floreira
  for (const x of [-1.62, 1.62]) {
    b.box([0.92, 1, 0.05], { at: [x, 1.1, 2.1], color: GLOW, mat: 'glow' });
    for (const side of [-0.48, 0, 0.48]) b.box([side ? 0.1 : 0.05, 1.12, 0.1], { at: [x + side, 1.04, 2.14], color: GOLD, r: 0.02 });
    for (const y of [1.02, 1.56, 2.08]) b.box([1.06, y === 1.56 ? 0.05 : 0.1, 0.1], { at: [x, y, 2.14], color: GOLD, r: 0.02 });
    b.box([1.1, 0.22, 0.34], { at: [x, 0.76, 2.32], color: WOOD, r: 0.03 });
  }
  for (let i = 0; i < 4; i++) {
    b.foliage(0.14, { at: [-1.98 + i * 0.24, 0.92, 2.34], color: '#6E9A5C', blobs: 3 });
    b.ball(0.05, { at: [-1.98 + i * 0.24, 1.14, 2.42], color: i % 2 ? '#F0A7B2' : '#FFF3D0', seg: 8 });
  }

  // Lateral: janela redonda e trepadeira
  b.cyl(0.52, 0.52, 0.04, { at: [2.38, 1.6, 0], color: GLOW, rot: [0, 0, Math.PI / 2], seg: 32, mat: 'glow' });
  b.torus(0.54, 0.08, { at: [2.4, 1.62, 0], color: GOLD, rot: [0, Math.PI / 2, 0] });
  b.box([0.06, 1.04, 0.06], { at: [2.41, 1.1, 0], color: GOLD });
  b.box([0.06, 0.06, 1.04], { at: [2.41, 1.59, 0], color: GOLD });
  for (let i = 0; i < 9; i++) b.foliage(0.2, { at: [2.4, 0.3 + i * 0.27, 1.75 - Math.sin(i * 0.9) * 0.16], color: '#5F9160', blobs: 3 });

  // Janela do sótão, com telhadinho próprio
  b.box([1.3, 1.1, 1.5], { at: [0, 3.15, 1], color: CREAM, r: 0.03 });
  b.box([0.74, 0.7, 0.04], { at: [0, 3.42, 1.75], color: GLOW, mat: 'glow' });
  for (const x of [-0.4, 0, 0.4]) b.box([x ? 0.09 : 0.05, 0.84, 0.08], { at: [x, 3.35, 1.78], color: GOLD, r: 0.02 });
  for (const y of [3.35, 3.74, 4.1]) b.box([0.88, y === 3.74 ? 0.05 : 0.09, 0.08], { at: [0, y, 1.78], color: GOLD, r: 0.02 });
  for (const side of [-1, 1]) b.box([0.98, 0.12, 1.75], { at: [side * 0.4, 4.36, 1.02], color: TILE, rot: [0, 0, -side * 0.55], vary: 0.05, r: 0.04 });

  // Pergolado: tablado, pole com fita, flores no alto e luzinhas
  b.box([2.2, 0.2, 4.2], { at: [3.7, 0, 0.2], color: '#D9A878', r: 0.04 });
  for (let i = 0; i < 10; i++) b.box([2.12, 0.03, 0.38], { at: [3.7, 0.19, -1.68 + i * 0.415], color: '#CF9C6C', vary: 0.08, r: 0.01 });
  for (const x of [2.78, 4.64]) for (const z of [-1.7, 2.1]) b.box([0.14, 2.9, 0.14], { at: [x, 0.2, z], color: CREAM, r: 0.03 });
  for (const x of [2.78, 4.64]) b.box([0.14, 0.16, 4.3], { at: [x, 3.06, 0.2], color: CREAM, r: 0.03 });
  for (let i = 0; i < 8; i++) b.box([2.4, 0.1, 0.1], { at: [3.7, 3.22, -1.7 + i * 0.543], color: WOOD, vary: 0.06, r: 0.02 });
  for (let i = 0; i < 7; i++) {
    b.foliage(0.2, { at: [4.62, 3.12 + (i % 2) * 0.08, -1.5 + i * 0.58], color: '#6E9A5C', blobs: 3 });
    b.ball(0.08, { at: [4.76, 3.2 + (i % 3) * 0.07, -1.35 + i * 0.55], color: i % 2 ? '#F0A7B2' : '#FFF3D0', seg: 8 });
    b.ball(0.05, { at: [3.7, 3 - Math.sin((i / 6) * Math.PI) * 0.22, -1.6 + i * 0.6], color: '#FFD98A', mat: 'glow', seg: 8 });
  }
  b.cyl(0.8, 0.84, 0.1, { at: [3.75, 0.21, 0.5], color: '#EE97A8', seg: 36 });
  b.cyl(0.045, 0.045, 2.8, { at: [3.75, 0.3, 0.5], color: '#EDEDED', mat: 'satin', seg: 14 });
  for (let i = 0; i < 22; i++) {
    const turn = i * 0.52;
    b.box([0.13, 0.07, 0.03], { at: [3.75 + Math.cos(turn) * (0.34 - i * 0.012), 0.9 + i * 0.07, 0.5 + Math.sin(turn) * (0.34 - i * 0.012)], color: '#E2856E', rot: [0, -turn + Math.PI / 2, 0] });
  }

  // Canteiros da frente
  for (const side of [-1, 1]) for (let i = 0; i < 3; i++) {
    b.foliage(0.2, { at: [side * (1.75 + i * 0.32), 0.04, 2.72], color: '#6E9A5C', blobs: 3 });
    b.ball(0.07, { at: [side * (1.75 + i * 0.32), 0.36, 2.84], color: ['#F0A7B2', '#FFF3D0', '#E9B65F'][i], seg: 8 });
  }

  // Caixinha de correio
  b.cyl(0.05, 0.05, 0.9, { at: [-2.1, 0.02, 3.1], color: WOOD });
  b.box([0.34, 0.28, 0.46], { at: [-2.1, 0.9, 3.1], color: '#E2856E', r: 0.09 });
  b.box([0.03, 0.2, 0.05], { at: [-1.91, 1.06, 3.04], color: GOLD });
}

const drawSign: Draw2D = (ctx, w, h, fonts) => {
  ctx.fillStyle = '#FFF9EC';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 ${h * 0.66}px ${fonts.display}`;
  ctx.fillText('Quem é a Paloma', w / 2, h * 0.52, w * 0.94);
};
