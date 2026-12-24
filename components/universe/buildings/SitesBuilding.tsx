'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';
import { Blockout } from '../assets/Model';
import { CanvasPlane, type Draw2D } from '../assets/CanvasPlane';
import type { PartBuilder } from '../assets/PartBuilder';
import { useUniverse } from '../state/store';

const GREEN = '#1E6B5A';
const DEEP = '#0E4A3C';
const CREAM = '#F3ECDF';
const WOOD = '#B98253';
const GLOW = '#FFE3A8';

/** BLOCKOUT da fachada do Digital Lab. Frente voltada para +z. */
export function SitesBuilding() {
  const dish = useRef<Group>(null);
  const reduced = useUniverse((s) => s.reducedMotion);
  useFrame(({ clock }) => {
    if (dish.current) dish.current.rotation.y = 0.7 + (reduced ? 0 : Math.sin(clock.elapsedTime * 0.35) * 0.6);
  });
  return (
    <>
      <Blockout draw={drawBuilding} seed={31} />
      <group ref={dish} position={[2.7, 6.75, -1.7]}><Blockout draw={drawDish} /></group>
      <CanvasPlane draw={drawSign} size={[4.6, 0.86]} position={[0, 3.72, 3.6]} />
      <CanvasPlane draw={drawBadge} size={[1.5, 1.5]} position={[4.13, 5, 0.9]} rotation={[0, Math.PI / 2, 0]} />
      <CanvasPlane draw={drawEasel} size={[0.62, 0.8]} position={[-2.1, 0.62, 4.02]} rotation={[-0.16, 0, 0]} />
    </>
  );
}

function windowFrame(b: PartBuilder, w: number, h: number, columns: number, rows: number, color: string) {
  b.box([w, h, 0.05], { at: [0, 0, 0], color: GLOW, mat: 'glow' });
  b.box([w, h, 0.03], { at: [0, 0, 0.09], color: '#9CC7C0', mat: 'glass' });
  for (let i = 0; i <= columns; i++) b.box([0.08, h + 0.08, 0.16], { at: [-w / 2 + (w / columns) * i, -0.04, 0.05], color, r: 0.02 });
  for (let i = 0; i <= rows; i++) b.box([w + 0.12, 0.08, 0.17], { at: [0, (h / rows) * i - 0.04, 0.05], color, r: 0.02 });
}

function planter(b: PartBuilder, w: number, blooms = true) {
  b.box([w, 0.26, 0.34], { at: [0, 0, 0], color: WOOD, r: 0.04 });
  for (let i = 0; i < w / 0.26; i++) {
    const x = -w / 2 + 0.14 + i * 0.26;
    b.foliage(0.17, { at: [x, 0.16, 0], color: '#5F8F5A', blobs: 3 });
    if (blooms) b.ball(0.055, { at: [x + (b.random() - 0.5) * 0.15, 0.4 + b.random() * 0.1, 0.1], color: i % 2 ? '#F0A7B2' : '#F2C230' });
  }
}

function drawBuilding(b: PartBuilder) {
  // Base de pedra e degraus
  b.box([8.6, 0.32, 7], { at: [0, 0, 0], color: '#CFC3AE', r: 0.06 });
  b.box([2.6, 0.2, 0.62], { at: [0, 0, 3.75], color: '#DDD2BD', r: 0.05 });
  b.box([3, 0.1, 0.5], { at: [0, 0, 4.2], color: '#DDD2BD', r: 0.04 });

  // Térreo: volume recuado, colunas e ripado
  b.box([7.9, 2.95, 6.1], { at: [0, 0.3, -0.1], color: GREEN, r: 0.06 });
  for (const x of [-3.9, -1.35, 1.35, 3.9]) b.box([0.34, 2.95, 0.34], { at: [x, 0.3, 3], color: DEEP, r: 0.05 });
  for (let i = 0; i < 25; i++) b.box([0.1, 2.75, 0.1], { at: [3.99, 0.36, -2.9 + i * 0.238], color: WOOD, vary: 0.12, r: 0.02 });

  // Vitrines
  for (const x of [-2.62, 2.62]) {
    b.group([x, 0.85, 2.96], 0, () => {
      windowFrame(b, 2.1, 1.75, 3, 1, DEEP);
      b.box([1.7, 0.08, 0.02], { at: [0, 0.42, 0.04], color: '#8A5A36' });
      for (const dx of [-0.42, 0.42]) {
        b.box([0.62, 0.42, 0.02], { at: [dx, 0.58, 0.04], color: '#0B2A24' });
        for (let line = 0; line < 3; line++) b.box([0.36 - line * 0.08, 0.035, 0.02], { at: [dx - 0.05, 0.68 + line * 0.09, 0.055], color: '#8BF3D0', mat: 'glow' });
      }
    });
    b.box([2.3, 0.5, 0.2], { at: [x, 0.32, 3.02], color: CREAM, r: 0.04 });
    b.group([x, 0.32, 3.42], 0, () => planter(b, 2));
  }

  // Porta dupla
  b.box([2, 2.45, 0.16], { at: [0, 0.3, 2.97], color: WOOD, r: 0.04 });
  for (const side of [-1, 1]) {
    b.box([0.82, 2.2, 0.08], { at: [side * 0.44, 0.34, 3.05], color: '#8A5A36', r: 0.03 });
    b.box([0.6, 1.5, 0.05], { at: [side * 0.44, 0.86, 3.09], color: GLOW, mat: 'glow' });
    b.box([0.05, 1.5, 0.07], { at: [side * 0.44, 0.86, 3.1], color: '#8A5A36' });
    b.cyl(0.03, 0.03, 0.42, { at: [side * 0.1, 1.2, 3.17], color: '#E8CF9A', mat: 'satin' });
  }
  b.box([1.5, 0.04, 0.5], { at: [0, 0.32, 3.38], color: DEEP, r: 0.015 });

  // Toldos listrados
  for (const x of [-2.62, 2.62]) {
    for (let i = 0; i < 9; i++) {
      const color = i % 2 ? CREAM : GREEN;
      const px = x - 1.12 + i * 0.28;
      b.box([0.28, 0.06, 1], { at: [px, 2.82, 3.5], color, rot: [0.42, 0, 0] });
      b.cyl(0.14, 0.14, 0.06, { at: [px, 2.53, 3.95], color, rot: [Math.PI / 2, 0, 0], seg: 16 });
    }
  }

  // Laje e pavimento superior
  b.box([8.7, 0.3, 7], { at: [0, 3.22, 0.05], color: CREAM, r: 0.09 });
  b.box([5, 1, 0.14], { at: [0, 3.22, 3.51], color: DEEP, r: 0.06 });
  b.box([7.5, 2.7, 5.5], { at: [0.35, 3.5, -0.55], color: '#EDE3D0', r: 0.08 });
  for (let i = 0; i < 3; i++) b.group([-2.05 + i * 2.35, 4.05, 2.22], 0, () => windowFrame(b, 1.75, 1.6, 2, 2, DEEP));
  for (const z of [-2.1, 0.9]) {
    if (z < 0) b.group([4.12, 4.05, z], Math.PI / 2, () => windowFrame(b, 1.7, 1.6, 2, 2, DEEP));
  }
  for (let i = 0; i < 3; i++) b.group([-2.05 + i * 2.35, 3.64, 2.5], 0, () => planter(b, 1.6, i !== 1));

  // Guarda-corpo do terraço frontal
  for (const i of [0, 1, 7, 8]) b.box([0.05, 0.62, 0.05], { at: [-4.15 + i * 1.03, 3.5, 3.4], color: DEEP });
  b.box([8.35, 0.06, 0.09], { at: [-0.02, 4.1, 3.4], color: WOOD, r: 0.02 });

  // Cobertura
  b.box([8, 0.3, 6], { at: [0.35, 6.2, -0.55], color: '#FAF6EC', r: 0.1 });
  b.box([7.3, 0.05, 5.3], { at: [0.35, 6.5, -0.55], color: '#C99F74' });
  for (let i = 0; i < 18; i++) b.box([0.36, 0.04, 5.2], { at: [-3.1 + i * 0.406, 6.53, -0.55], color: '#C99F74', vary: 0.09 });
  for (let i = 0; i < 3; i++) {
    b.group([-2.2 + i * 1.55, 6.55, -2], 0, () => {
      b.box([1.35, 0.07, 1.5], { at: [0, 0.32, 0], color: '#28506B', rot: [0.42, 0, 0], mat: 'satin', r: 0.02 });
      for (let g = 0; g < 3; g++) b.box([0.02, 0.08, 1.46], { at: [-0.34 + g * 0.34, 0.325, 0], color: '#9CC1D4', rot: [0.42, 0, 0] });
      b.box([1.1, 0.5, 0.06], { at: [0, 0, -0.5], color: '#8D8474' });
    });
  }
  // Canto de estar no telhado
  b.box([1.5, 0.3, 0.7], { at: [-1.9, 6.57, 0.7], color: '#E2856E', r: 0.12 });
  b.box([1.5, 0.45, 0.22], { at: [-1.9, 6.75, 0.38], color: '#E2856E', r: 0.1 });
  b.cyl(0.36, 0.36, 0.07, { at: [-0.5, 6.95, 0.8], color: WOOD });
  b.cyl(0.05, 0.05, 0.4, { at: [-0.5, 6.57, 0.8], color: DEEP });
  for (const [x, z, s] of [[-3, 1.6, 0.55], [3.6, 1.5, 0.6], [1.2, 1.6, 0.42], [-3, -0.6, 0.4]]) {
    b.cyl(0.26, 0.2, 0.4, { at: [x, 6.55, z], color: '#D98B6A' });
    b.foliage(s, { at: [x, 6.85, z], color: '#5F8F5A' });
  }
  // Antena com ondas, como no mapa original
  b.cyl(0.05, 0.06, 1.7, { at: [3.5, 6.5, -0.2], color: DEEP, mat: 'satin' });
  b.ball(0.13, { at: [3.5, 8.15, -0.2], color: '#E2856E', mat: 'glow' });
  for (const r of [0.34, 0.58]) b.torus(r, 0.04, { at: [3.5, 8.25, -0.2], color: '#F2C230', arc: Math.PI * 0.6, rot: [0, 0.78, Math.PI * 0.2], mat: 'glow' });
  // Varal de luzes
  for (let i = 0; i < 15; i++) {
    const k = i / 14;
    b.ball(0.055, { at: [-3.2 + k * 6.9, 7.55 - Math.sin(k * Math.PI) * 0.45, 1.95], color: '#FFD98A', mat: 'glow', seg: 8 });
  }
  for (const x of [-3.2, 3.7]) b.cyl(0.03, 0.03, 1.15, { at: [x, 6.5, 1.95], color: DEEP });

  // Entrada: vasos, cavalete e arandelas
  for (const side of [-1, 1]) {
    b.cyl(0.24, 0.18, 0.42, { at: [side * 1.42, 0, 4.1], color: CREAM });
    b.cyl(0, 0.34, 1.05, { at: [side * 1.42, 0.38, 4.1], color: '#4F7F55', seg: 9 });
    b.box([0.12, 0.3, 0.16], { at: [side * 1.35, 2.1, 3.24], color: GLOW, mat: 'glow' });
  }
  b.box([0.74, 0.94, 0.05], { at: [-2.1, 0.12, 3.98], color: WOOD, rot: [-0.16, 0, 0], r: 0.02 });
}

function drawDish(b: PartBuilder) {
  b.cyl(0.06, 0.1, 0.5, { at: [0, -0.2, 0], color: '#8D8474' });
  b.cyl(0.52, 0.12, 0.2, { at: [0, 0.42, 0.1], color: '#FAF6EC', rot: [1, 0, 0], seg: 28 });
  b.ball(0.06, { at: [0, 0.72, 0.42], color: '#E2856E' });
}

const drawSign: Draw2D = (ctx, w, h, fonts) => {
  ctx.fillStyle = '#FAF6EC';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 ${h * 0.62}px ${fonts.display}`;
  ctx.fillText('Sites e Sistemas', w / 2, h * 0.52);
};
const drawBadge: Draw2D = (ctx, w, h, fonts) => {
  ctx.fillStyle = '#0E4A3C';
  ctx.beginPath(); ctx.arc(w / 2, h / 2, w * 0.48, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#E8CF9A'; ctx.lineWidth = w * 0.025;
  ctx.beginPath(); ctx.arc(w / 2, h / 2, w * 0.42, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#FAF6EC'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `500 ${h * 0.3}px ${fonts.mono}`;
  ctx.fillText('</>', w / 2, h * 0.52);
};
const drawEasel: Draw2D = (ctx, w, h, fonts) => {
  ctx.fillStyle = '#24312C'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#FAF6EC'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `700 ${h * 0.24}px ${fonts.display}`;
  ctx.fillText('Aberto', w / 2, h * 0.45);
  ctx.fillStyle = '#F2C230'; ctx.fillRect(w * 0.25, h * 0.64, w * 0.5, h * 0.02);
};
