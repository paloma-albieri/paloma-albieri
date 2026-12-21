import type { PartBuilder } from '../assets/PartBuilder';

/** BLOCKOUT das quadras novas: café ao ar livre, laguinho, carros e terrenos em obra. */
const WOOD = '#B98253';
const CREAM = '#FAF6EC';
const CORAL = '#E2856E';

/** Mesinha de rua com guarda-sol, duas cadeiras e café. */
export function drawTerraceTable(b: PartBuilder) {
  b.cyl(0.5, 0.5, 0.06, { at: [0, 0.7, 0], color: CREAM, seg: 28 });
  b.cyl(0.04, 0.05, 2.3, { at: [0, 0, 0], color: WOOD, seg: 10 });
  b.cyl(0.28, 0.32, 0.06, { at: [0, 0, 0], color: '#8A5A36', seg: 20 });
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    b.box([0.76, 0.05, 0.98], { at: [Math.sin(angle) * 0.5, 2.12, Math.cos(angle) * 0.5], color: i % 2 ? CREAM : CORAL, rot: [0.32, angle, 0], scale: [0.82, 1, 1] });
  }
  b.ball(0.08, { at: [0, 2.34, 0], color: WOOD });
  for (const side of [-1, 1]) b.group([side * 0.85, 0, 0], -side * Math.PI / 2, () => {
    b.box([0.44, 0.06, 0.42], { at: [0, 0.42, 0], color: '#3F7F6C', r: 0.02 });
    b.box([0.44, 0.46, 0.06], { at: [0, 0.48, -0.2], color: '#3F7F6C', r: 0.02 });
    for (const x of [-0.18, 0.18]) for (const z of [-0.17, 0.17]) b.box([0.05, 0.42, 0.05], { at: [x, 0, z], color: '#2F6354' });
  });
  for (const x of [-0.22, 0.22]) b.cyl(0.07, 0.055, 0.12, { at: [x, 0.76, 0.16], color: '#E8CF9A', seg: 14 });
}

export function drawPond(b: PartBuilder) {
  b.cyl(2.6, 2.6, 0.05, { at: [0, -0.02, 0], color: '#E3D3B0', seg: 40, scale: [1, 1, 0.72] });
  b.cyl(2.3, 2.3, 0.05, { at: [0, 0, 0], color: '#7FBCC4', seg: 40, scale: [1, 1, 0.7], mat: 'satin' });
  for (let i = 0; i < 17; i++) {
    const angle = (i / 17) * Math.PI * 2;
    b.ball(0.24, { at: [Math.cos(angle) * 2.45, -0.06, Math.sin(angle) * 1.75], color: '#CFC3AE', vary: 0.12, scale: [1.2, 0.7, 1], seg: 9 });
  }
  for (const [x, z] of [[-1, 0.3], [0.5, -0.7], [1.1, 0.4]]) {
    b.cyl(0.26, 0.26, 0.02, { at: [x, 0.05, z], color: '#6E9E63', seg: 16 });
    b.ball(0.09, { at: [x, 0.07, z], color: '#F0A7B2', scale: [1, 0.7, 1], seg: 8 });
  }
}

export function drawCar(b: PartBuilder) {
  b.box([1.3, 0.55, 2.7], { at: [0, 0.24, 0], color: '#E9B65F', r: 0.2, mat: 'satin' });
  b.box([1.12, 0.56, 1.4], { at: [0, 0.7, -0.15], color: '#F6E6C6', r: 0.2 });
  b.box([1.16, 0.3, 1.1], { at: [0, 0.8, -0.15], color: '#7A9CA8', r: 0.05, mat: 'satin' });
  b.box([0.95, 0.3, 1.44], { at: [0, 0.8, -0.15], color: '#7A9CA8', r: 0.05, mat: 'satin' });
  for (const x of [-0.62, 0.62]) for (const z of [-0.85, 0.85]) {
    b.cyl(0.29, 0.29, 0.16, { at: [x, 0.2, z], color: '#3B2F2B', rot: [0, 0, Math.PI / 2], seg: 20 });
    b.cyl(0.13, 0.13, 0.18, { at: [x, 0.19, z], color: CREAM, rot: [0, 0, Math.PI / 2], seg: 14 });
  }
  for (const x of [-0.42, 0.42]) {
    b.ball(0.11, { at: [x, 0.42, 1.3], color: '#FFE9B8', scale: [1, 1, 0.5], mat: 'glow', seg: 10 });
    b.box([0.2, 0.1, 0.05], { at: [x, 0.46, -1.35], color: '#C9364B' });
  }
}
