import type { PartBuilder } from '../assets/PartBuilder';

/** BLOCKOUT do rio e dos parques. O rio corre ao longo de z, em x = 30,2. */
const WOOD = '#B98253';
const CREAM = '#FAF6EC';
const CORAL = '#E2856E';
const WATER = '#7FBCC4';
export const RIVER_X = 30.2;

export function drawRiver(b: PartBuilder) {
  b.box([3.7, 0.03, 48.3], { at: [RIVER_X, -0.035, 9.2], color: '#E3D3B0' });
  b.box([3.1, 0.03, 48.38], { at: [RIVER_X, -0.03, 9.2], color: WATER, mat: 'satin' });
  // A água cai pela borda da maquete
  b.box([3, 1.2, 0.1], { at: [RIVER_X, -1.2, 33.4], color: '#9BD0D6', mat: 'satin' });
  for (let i = 0; i < 5; i++) b.box([0.1, 0.9 - (i % 2) * 0.3, 0.12], { at: [RIVER_X - 1.1 + i * 0.55, -1 + (i % 2) * 0.2, 33.42], color: '#D9F2F5' });
  for (let i = 0; i < 44; i++) for (const side of [-1, 1]) {
    const z = -14.4 + i * 1.09;
    if (z > 8 && z < 16.8) continue;
    b.ball(0.2 + b.random() * 0.13, { at: [RIVER_X + side * (1.62 + b.random() * 0.16), -0.09, z], color: '#CFC3AE', vary: 0.12, scale: [1, 0.75, 1.25], seg: 8 });
  }
  for (let i = 0; i < 26; i++) b.box([0.5 + b.random() * 0.5, 0.012, 0.05], { at: [RIVER_X + (b.random() - 0.5) * 2, 0.002, -13.6 + i * 1.8], color: '#BFE3E7' });
  for (const [x, z] of [[29.2, -8], [31.1, -6.9], [29.3, 6.4], [31, 19.4], [29.3, 24.2], [31.2, 30]]) {
    b.cyl(0.28, 0.28, 0.02, { at: [x, 0.005, z], color: '#6E9E63', seg: 16 });
    b.ball(0.1, { at: [x, 0.02, z], color: '#F0A7B2', scale: [1, 0.7, 1], seg: 8 });
  }
  for (const z of [-11, -3, 4, 21, 27.6]) for (let i = 0; i < 4; i++) {
    b.cyl(0.02, 0.02, 0.8 + i * 0.12, { at: [32.15 + i * 0.13, 0, z + (i % 2) * 0.2], color: '#6E9E63', seg: 5 });
    b.cyl(0.05, 0.05, 0.22, { at: [32.15 + i * 0.13, 0.72 + i * 0.12, z + (i % 2) * 0.2], color: '#8A5A36', seg: 8 });
  }

  // Ponte da rua, com guarda-corpo de pedra e luminárias
  b.box([4.3, 0.05, 7.3], { at: [RIVER_X, -0.046, 12.4], color: '#E3D8C3' });
  for (const z of [8.8, 16]) {
    b.box([4.6, 0.5, 0.26], { at: [RIVER_X, 0, z], color: '#EDE3D0', r: 0.05 });
    b.box([4.8, 0.12, 0.38], { at: [RIVER_X, 0.5, z], color: CREAM, r: 0.04 });
    for (const x of [-2.3, 0, 2.3]) {
      b.box([0.4, 0.78, 0.42], { at: [RIVER_X + x, 0, z], color: '#E3D8C3', r: 0.05 });
      b.ball(0.17, { at: [RIVER_X + x, 0.78, z], color: '#FFE3A8', mat: 'glow', seg: 14 });
    }
  }
}

/** Calçadão, pátio do café e caminhos dos parques novos. */
export function drawParkPaths(b: PartBuilder) {
  const tile = (x: number, z: number, color: string, size = 0.92) => b.box([size, 0.05, size], { at: [x, 0, z], color, vary: 0.06, r: 0.02 });
  for (let i = 0; i < 17; i++) for (const x of [27.1, 28.02]) tile(x, 16.4 + i, '#F0DDBE');
  for (let i = 0; i < 22; i++) tile(27.6, -13.4 + i, '#F0DDBE');
  // Café do rio
  for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) tile(21.2 + i, 26 + j, (i + j) % 2 ? '#F0D9BE' : '#E6C6A8', 0.98);
  for (let i = 0; i < 5; i++) tile(16.3 + i, 28, '#EFD9B4');
  // PokerCat: da porta até a calçada
  for (let i = 0; i < 5; i++) tile(16.3 + i, 23.3, '#EFD9B4');
  // Coreto e parquinho
  for (let i = 0; i < 4; i++) tile(8.8 - i * 0.95, 28.6, '#F0DDBE');
  for (let i = 0; i < 6; i++) tile(-3.4, 24.9 + i, '#EFD9B4');
  for (let i = 0; i < 4; i++) tile(-2.4 + i, 29.9, '#EFD9B4');
  b.cyl(2.7, 2.7, 0.05, { at: [-9.6, -0.01, 29.2], color: '#EAD9A8', seg: 40, scale: [1.35, 1, 0.85] });
}

export function drawBoat(b: PartBuilder) {
  b.box([0.85, 0.26, 1.7], { at: [0, 0.02, 0], color: CORAL, r: 0.12 });
  b.box([0.62, 0.05, 1.35], { at: [0, 0.27, 0], color: WOOD, r: 0.02 });
  b.cyl(0.035, 0.035, 1.7, { at: [0, 0.28, 0.1], color: WOOD, seg: 8 });
  b.box([0.03, 1.1, 0.72], { at: [0, 0.75, -0.3], color: CREAM, r: 0.01 });
  b.box([0.03, 0.75, 0.42], { at: [0, 0.75, 0.38], color: '#F0A7B2', r: 0.01 });
}

export function drawDucks(b: PartBuilder) {
  for (const [x, z, s, body] of [[0, 0, 1, '#FFFDF6'], [-0.4, 0.75, 0.6, '#F6D365'], [0.35, 0.95, 0.6, '#F6D365'], [0, 1.5, 0.6, '#F6D365']] as const) b.group([x, 0, z], Math.PI, () => {
    b.ball(0.26, { at: [0, -0.08, 0], color: body, scale: [0.9, 0.75, 1.25], seg: 16 });
    b.ball(0.15, { at: [0, 0.24, 0.22], color: body, seg: 14 });
    b.cyl(0.02, 0.055, 0.12, { at: [0, 0.3, 0.38], color: '#E9913F', rot: [Math.PI / 2, 0, 0], seg: 8 });
    for (const side of [-1, 1]) b.ball(0.022, { at: [side * 0.08, 0.39, 0.32], color: '#231B18', seg: 6 });
  }, s);
}

/** Balanço, escorregador e caixa de areia. */
export function drawPlayground(b: PartBuilder) {
  for (const x of [-1.3, 1.3]) for (const lean of [-0.28, 0.28]) b.cyl(0.06, 0.06, 2.3, { at: [x, 0, -lean * 2.4], color: '#3F7F6C', rot: [lean, 0, 0], seg: 10 });
  b.cyl(0.06, 0.06, 2.8, { at: [0, 0.82, 0], color: '#3F7F6C', rot: [0, 0, Math.PI / 2], seg: 10 });
  for (const x of [-0.6, 0.6]) {
    for (const side of [-0.2, 0.2]) b.cyl(0.015, 0.015, 1.65, { at: [x + side, 0.55, 0], color: '#D9C08A', seg: 6 });
    b.box([0.52, 0.06, 0.26], { at: [x, 0.5, 0], color: x < 0 ? CORAL : '#E9B65F', r: 0.02 });
  }
  b.group([-2.6, 0, 1.1], 0.4, () => {
    for (const x of [-0.32, 0.32]) for (const z of [-0.85, -0.3]) b.box([0.08, 1.5, 0.08], { at: [x, 0, z], color: '#E9B65F' });
    b.box([0.78, 0.08, 0.7], { at: [0, 1.2, -0.58], color: WOOD });
    b.box([0.6, 0.06, 1.9], { at: [0, 0.6, 0.58], color: '#7A9CC6', rot: [0.7, 0, 0], r: 0.02 });
    for (let i = 0; i < 4; i++) b.box([0.6, 0.05, 0.05], { at: [0, 0.24 + i * 0.28, -0.92], color: WOOD });
  });
  b.box([1.7, 0.18, 1.7], { at: [2.5, 0, 0.9], color: WOOD, r: 0.04 });
  b.box([1.45, 0.05, 1.45], { at: [2.5, 0.15, 0.9], color: '#EAD39F' });
  b.cyl(0.12, 0.16, 0.24, { at: [2.3, 0.2, 0.8], color: CORAL, seg: 14 });
  b.cyl(0, 0.24, 0.26, { at: [2.8, 0.2, 1.1], color: '#D9BC7E', seg: 14 });
}

/** Coreto do parque, com varal de luzes. */
export function drawBandstand(b: PartBuilder) {
  b.cyl(2, 2.1, 0.32, { at: [0, 0, 0], color: '#EDE3D0', seg: 8 });
  b.cyl(1.85, 1.85, 0.04, { at: [0, 0.32, 0], color: '#D9B48A', seg: 8 });
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const [x, z] = [Math.sin(angle) * 1.7, Math.cos(angle) * 1.7];
    b.cyl(0.07, 0.08, 2.1, { at: [x, 0.34, z], color: CREAM, seg: 10 });
    const next = angle + Math.PI / 8;
    if (i > 0 && i < 7) b.box([1.15, 0.08, 0.06], { at: [Math.sin(next) * 1.57, 0.95, Math.cos(next) * 1.57], color: CREAM, rot: [0, next, 0] });
    for (let k = 1; k < 4; k++) b.ball(0.05, { at: [Math.sin(angle + k * 0.196) * 1.85, 2.2 - Math.sin((k / 4) * Math.PI) * 0.1, Math.cos(angle + k * 0.196) * 1.85], color: '#FFD98A', mat: 'glow', seg: 8 });
  }
  b.cyl(2.05, 2.15, 0.16, { at: [0, 2.44, 0], color: CREAM, seg: 8 });
  b.cyl(0.25, 2.1, 0.95, { at: [0, 2.58, 0], color: '#3F7F6C', seg: 8 });
  b.cyl(0.2, 0.26, 0.3, { at: [0, 3.5, 0], color: CREAM, seg: 8 });
  b.cyl(0, 0.3, 0.34, { at: [0, 3.8, 0], color: '#3F7F6C', seg: 8 });
}

/** Toalha de piquenique com cesta, torta e frutas. */
export function drawPicnic(b: PartBuilder) {
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) b.box([0.4, 0.025, 0.4], { at: [-0.8 + i * 0.4, 0, -0.6 + j * 0.4], color: (i + j) % 2 ? CREAM : CORAL });
  b.box([0.6, 0.32, 0.42], { at: [-0.4, 0.03, -0.25], color: WOOD, r: 0.06 });
  b.torus(0.26, 0.025, { at: [-0.4, 0.34, -0.25], color: WOOD, arc: Math.PI });
  b.cyl(0.24, 0.2, 0.08, { at: [0.35, 0.03, -0.1], color: '#D99A5B', seg: 20 });
  b.cyl(0.19, 0.19, 0.03, { at: [0.35, 0.1, -0.1], color: '#C9364B', seg: 20 });
  for (const [x, z] of [[0.1, 0.4], [0.28, 0.46], [0.18, 0.28]]) b.ball(0.08, { at: [x, 0.03, z], color: '#C9364B', seg: 10 });
}

/** Arco de rosas do jardim ao lado da recepção. */
export function drawRoseArch(b: PartBuilder) {
  for (const x of [-0.85, 0.85]) for (const z of [-0.22, 0.22]) b.box([0.08, 2, 0.08], { at: [x, 0, z], color: CREAM });
  for (const z of [-0.22, 0.22]) b.torus(0.85, 0.045, { at: [0, 1.97, z], color: CREAM, arc: Math.PI });
  for (let i = 0; i < 9; i++) {
    const angle = (i / 8) * Math.PI;
    b.foliage(0.24, { at: [Math.cos(angle) * 0.88, 1.75 + Math.sin(angle) * 0.85, 0], color: '#6A9A60', blobs: 4 });
    b.ball(0.09, { at: [Math.cos(angle) * 0.92, 1.92 + Math.sin(angle) * 0.9, 0.28], color: i % 2 ? '#F0A7B2' : '#C9364B', seg: 10 });
  }
  for (const x of [-0.88, 0.88]) for (let i = 0; i < 3; i++) b.foliage(0.22, { at: [x, 0.05 + i * 0.55, 0.05], color: '#6A9A60', blobs: 4 });
}

/** Canteiro redondo de flores. */
export function drawFlowerBed(b: PartBuilder) {
  b.cyl(0.95, 1, 0.2, { at: [0, 0, 0], color: '#D9C6A6', seg: 28 });
  b.cyl(0.84, 0.84, 0.05, { at: [0, 0.18, 0], color: '#7A5A3E', seg: 28 });
  for (let i = 0; i < 26; i++) {
    const [angle, radius] = [i * 2.4, 0.16 * Math.sqrt(i)];
    b.foliage(0.12, { at: [Math.cos(angle) * radius, 0.18, Math.sin(angle) * radius], color: '#6E9E63', blobs: 2 });
    b.ball(0.075, { at: [Math.cos(angle) * radius, 0.36, Math.sin(angle) * radius], color: ['#F0A7B2', '#FAF6EC', '#E9B65F', '#C98BC0'][i % 4], seg: 8 });
  }
}

export function drawBike(b: PartBuilder) {
  for (const z of [-0.45, 0.45]) b.torus(0.3, 0.03, { at: [0, 0.32, z], color: '#3B2F2B', rot: [0, Math.PI / 2, 0] });
  b.box([0.045, 0.045, 0.72], { at: [0, 0.6, 0.02], color: '#3F7F6C' });
  b.box([0.045, 0.045, 0.6], { at: [0, 0.42, -0.02], color: '#3F7F6C', rot: [-0.7, 0, 0] });
  b.cyl(0.02, 0.02, 0.5, { at: [0, 0.4, 0.4], color: '#3F7F6C' });
  b.box([0.46, 0.035, 0.035], { at: [0, 0.9, 0.38], color: '#3B2F2B' });
  b.box([0.14, 0.06, 0.24], { at: [0, 0.76, -0.24], color: '#8A5A36', r: 0.02 });
  b.box([0.3, 0.2, 0.22], { at: [0, 0.66, 0.58], color: WOOD, r: 0.03 });
  b.ball(0.08, { at: [0, 0.84, 0.58], color: '#F0A7B2', seg: 8 });
}

/** Ponto de ônibus. Frente voltada para +z. */
export function drawBusStop(b: PartBuilder) {
  for (const x of [-1, 1]) for (const z of [-0.35, 0.35]) b.cyl(0.045, 0.045, 2.2, { at: [x, 0, z], color: '#0E4A3C', seg: 8 });
  b.box([2.4, 0.1, 1.1], { at: [0, 2.2, 0], color: CORAL, r: 0.04 });
  b.box([2, 1.4, 0.04], { at: [0, 0.6, -0.36], color: '#CDE6E2', mat: 'glass' });
  b.box([1.6, 0.08, 0.36], { at: [0, 0.44, -0.12], color: WOOD, r: 0.02 });
  b.cyl(0.03, 0.03, 2.4, { at: [1.45, 0, 0.35], color: '#0E4A3C', seg: 8 });
  b.cyl(0.24, 0.24, 0.05, { at: [1.45, 2.36, 0.35], color: '#E9B65F', rot: [Math.PI / 2, 0, 0], seg: 22 });
}

/** Pistas da KUKKI Paper no terreno: lápis, cadernos, fita e adesivos gigantes. */
export function drawStationery(b: PartBuilder) {
  b.group([-1.2, 0.2, -0.4], 0, () => {
    b.cyl(0.24, 0.24, 1.9, { at: [0, 0.42, 0], color: '#F6D365', seg: 6 });
    b.cyl(0.24, 0.02, 0.42, { at: [0, 0, 0], color: '#EFCFA6', seg: 6 });
    b.cyl(0.25, 0.25, 0.16, { at: [0, 2.32, 0], color: '#C9CDD2', seg: 16, mat: 'satin' });
    b.cyl(0.22, 0.25, 0.26, { at: [0, 2.48, 0], color: '#EE97A8', seg: 16 });
  });
  for (const [i, color] of ['#C7B6E8', '#F0A7B2', '#A8D8CB'].entries()) b.box([1.3 - i * 0.12, 0.2, 1 - i * 0.08], { at: [0.05, 0.22 + i * 0.21, 0.2], color, rot: [0, 0.2 - i * 0.18, 0], r: 0.04 });
  b.torus(0.3, 0.13, { at: [-2.1, 0.3, 0.6], color: '#F0A7B2', rot: [0, 0.6, 0] });
  // Coelhinho-borracha em cima dos cadernos
  b.ball(0.2, { at: [0.05, 0.84, 0.2], color: '#FFFDF6', seg: 16 });
  for (const x of [-0.07, 0.17]) b.ball(0.07, { at: [x, 1.16, 0.2], color: '#FFFDF6', scale: [0.8, 2, 0.7], seg: 10 });
  for (const x of [-0.03, 0.13]) b.ball(0.022, { at: [x, 1.04, 0.38], color: '#231B18', seg: 6 });
}
