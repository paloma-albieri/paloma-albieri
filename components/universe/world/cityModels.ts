import type { PartBuilder } from '../assets/PartBuilder';

/** BLOCKOUT da praça. Topo do chão em y = 0. */
export function drawGround(b: PartBuilder) {
  // Base da maquete e gramado: quatro quadras em volta de um cruzamento
  b.box([48, 1.1, 48], { at: [9.2, -1.5, 9.2], color: '#B08A62', r: 0.35 });
  b.box([48.4, 0.44, 48.4], { at: [9.2, -0.46, 9.2], color: '#93B57F', r: 0.2 });

  // Ruas, faixas centrais e travessias
  const asphalt = '#7F7B80';
  b.box([3.6, 0.05, 47.6], { at: [12.4, -0.04, 9.2], color: asphalt });
  b.box([47.6, 0.05, 3.58], { at: [9.2, -0.041, 12.4], color: asphalt });
  for (let i = 0; i < 24; i++) {
    const along = -13.4 + i * 1.95;
    if (along > 9.4 && along < 15.6) continue;
    b.box([0.14, 0.02, 1.1], { at: [12.4, 0.01, along], color: '#F3ECDF' });
    b.box([1.1, 0.02, 0.14], { at: [along, 0.01, 12.4], color: '#F3ECDF' });
  }
  for (const from of [2, 16.6]) for (let i = 0; i < 6; i++) {
    b.box([0.36, 0.025, 2.9], { at: [from + i * 0.62, 0.012, 12.4], color: '#FAF6EC' });
    b.box([2.9, 0.025, 0.36], { at: [12.4, 0.012, from + i * 0.62], color: '#FAF6EC' });
  }

  // Guias e calçadas em placas, dos dois lados de cada rua
  for (const [center, length] of [[-1.9, 25], [23.8, 19]]) for (const edge of [10.5, 14.3]) {
    b.box([0.2, 0.12, length], { at: [edge, -0.03, center], color: '#EDE3D0', r: 0.03 });
    b.box([length, 0.12, 0.2], { at: [center, -0.03, edge], color: '#EDE3D0', r: 0.03 });
  }
  for (let i = 0; i < 42; i++) {
    const along = -13.6 + i * 1.1;
    if (along > 10 && along < 14.8) continue;
    for (const line of [9.66, 15.14]) {
      b.box([1.36, 0.06, 1.04], { at: [line, -0.03, along], color: '#E3D8C3', vary: 0.05, r: 0.02 });
      b.box([1.04, 0.06, 1.36], { at: [along, -0.03, line], color: '#E3D8C3', vary: 0.05, r: 0.02 });
    }
  }

  // Praça: anéis de pedra
  const [cx, cz] = [3.2, 3.2];
  b.cyl(5.75, 5.75, 0.04, { at: [cx, -0.02, cz], color: '#D9C6A6', seg: 64 });
  for (let ring = 0; ring < 5; ring++) {
    const radius = 2.25 + ring * 0.75;
    const pieces = Math.round(radius * 6.2);
    for (let i = 0; i < pieces; i++) {
      const angle = (i / pieces) * Math.PI * 2;
      b.box([0.66, 0.05, (Math.PI * 2 * radius) / pieces - 0.06], {
        at: [cx + Math.cos(angle) * radius, 0, cz + Math.sin(angle) * radius], rot: [0, -angle, 0],
        color: ring % 2 ? '#E9C9B1' : '#F0E4CD', vary: 0.07
      });
    }
  }

  // Caminho largo da casa da Paloma até a praça
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) b.box([0.92, 0.05, 0.92], { at: [-7.7 + j, 0, -0.5 + i], color: '#F0D3BF', vary: 0.07, r: 0.02 });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) b.box([0.92, 0.045, 0.92], { at: [-3.7 + i, 0, 0.5 + j], color: '#F0D3BF', vary: 0.07, r: 0.02 });

  // Recepção e jardim de rosas
  for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) b.box([0.92, 0.05, 0.92], { at: [3.7 + j, 0, -3.5 + i], color: '#F0D3BF', vary: 0.07, r: 0.02 });
  for (let i = 0; i < 4; i++) b.box([0.92, 0.05, 0.92], { at: [8.4, 0, -10.6 + i], color: '#EFD9B4', vary: 0.07, r: 0.02 });
  for (let i = 0; i < 3; i++) b.box([0.92, 0.05, 0.92], { at: [7.4 - i, 0, -9.6], color: '#EFD9B4', vary: 0.07, r: 0.02 });

  // Portas da quadra dos serviços até a calçada
  for (const [z, steps] of [[-4.4, 6], [3.2, 4]]) for (let i = 0; i < steps; i++) b.box([0.92, 0.05, 0.92], { at: [16.3 + i, 0, z], color: '#E8DCC4', vary: 0.07, r: 0.02 });

  // INZAGGI Store: da porta até a calçada, contornando a loja
  for (let i = 0; i < 6; i++) b.box([0.92, 0.05, 0.92], { at: [-8.4 + i, 0, 23.9], color: '#EFD9B4', vary: 0.07, r: 0.02 });
  for (let i = 0; i < 7; i++) b.box([0.92, 0.05, 0.92], { at: [-3.4, 0, 22.9 - i], color: '#EFD9B4', vary: 0.07, r: 0.02 });

  // Canteiros
  for (const [x, z, w, d] of [[-11.5, -2, 0.12, 15]]) b.box([w, 0.16, d], { at: [x, -0.02, z], color: '#C99F74', r: 0.03 });
}

export function drawFountain(b: PartBuilder) {
  b.cyl(1.85, 1.95, 0.2, { at: [0, 0, 0], color: '#DDD2BD', seg: 40 });
  b.cyl(1.7, 1.74, 0.42, { at: [0, 0.12, 0], color: '#F0E7D6', seg: 40 });
  b.torus(1.62, 0.13, { at: [0, 0.54, 0], color: '#FAF6EC', rot: [Math.PI / 2, 0, 0] });
  b.cyl(0.2, 0.34, 0.9, { at: [0, 0.4, 0], color: '#E9DFCB' });
  b.cyl(0.82, 0.3, 0.24, { at: [0, 1.2, 0], color: '#F0E7D6', seg: 32 });
  b.cyl(0.72, 0.72, 0.02, { at: [0, 1.435, 0], color: '#7FBCC4', seg: 32, mat: 'satin' });
  b.cyl(0.1, 0.16, 0.42, { at: [0, 1.4, 0], color: '#E9DFCB' });
  b.ball(0.16, { at: [0, 1.76, 0], color: '#E8CF9A', mat: 'satin' });
}

export function drawTree(b: PartBuilder) {
  b.cyl(0.13, 0.22, 1.5, { at: [0, 0, 0], color: '#8A5F42', seg: 9 });
  b.cyl(0.06, 0.09, 0.7, { at: [0.26, 0.95, 0], color: '#8A5F42', rot: [0, 0, -0.8], seg: 7 });
  b.foliage(1.1, { at: [0, 1.15, 0], color: '#6E9E63', blobs: 9 });
  b.foliage(0.7, { at: [0.1, 2.35, 0.05], color: '#86B475', blobs: 6 });
}
export function drawCherry(b: PartBuilder) {
  b.cyl(0.12, 0.2, 1.5, { at: [0, 0, 0], color: '#7A5140', seg: 9 });
  b.cyl(0.06, 0.09, 0.8, { at: [-0.28, 0.9, 0.05], color: '#7A5140', rot: [0, 0, 0.8], seg: 7 });
  b.foliage(1.15, { at: [0, 1.15, 0], color: '#EFA3B3', blobs: 10 });
  b.foliage(0.72, { at: [-0.1, 2.3, 0.05], color: '#F7C3CC', blobs: 7 });
}
export function drawBush(b: PartBuilder) {
  b.foliage(0.62, { at: [0, -0.2, 0], color: '#6A9A60', blobs: 7 });
  for (let i = 0; i < 7; i++) {
    const angle = i * 0.9;
    b.ball(0.06, { at: [Math.cos(angle) * 0.5, 0.35 + b.random() * 0.4, Math.sin(angle) * 0.5], color: '#FAF6EC', seg: 8 });
  }
}
export function drawFlower(b: PartBuilder) {
  b.cyl(0.012, 0.012, 0.24, { at: [0, 0, 0], color: '#5F8F5A', seg: 5 });
  b.ball(0.06, { at: [0, 0.21, 0], color: '#F7C3CC', scale: [1, 0.6, 1], seg: 8 });
  b.ball(0.028, { at: [0, 0.255, 0], color: '#F2C230', seg: 6 });
  b.ball(0.05, { at: [0.13, 0.08, 0.05], color: '#FAF6EC', scale: [1, 0.6, 1], seg: 8 });
  b.box([0.05, 0.12, 0.02], { at: [-0.06, 0, 0.03], color: '#7DA870', rot: [0, 0, 0.4] });
}
export function drawLamp(b: PartBuilder) {
  b.cyl(0.17, 0.22, 0.16, { at: [0, 0, 0], color: '#0E4A3C' });
  b.cyl(0.05, 0.07, 2.4, { at: [0, 0.1, 0], color: '#0E4A3C', seg: 12 });
  b.cyl(0.22, 0.14, 0.06, { at: [0, 2.44, 0], color: '#0E4A3C', seg: 6 });
  b.cyl(0.2, 0.14, 0.36, { at: [0, 2.5, 0], color: '#FFE3A8', mat: 'glow', seg: 6 });
  b.cyl(0.03, 0.28, 0.2, { at: [0, 2.86, 0], color: '#0E4A3C', seg: 6 });
  b.torus(0.17, 0.018, { at: [0.2, 2.02, 0], color: '#0E4A3C', arc: Math.PI, rot: [0, 0, -Math.PI / 2] });
  b.foliage(0.14, { at: [0.25, 1.72, 0], color: '#6A9A60', blobs: 4 });
  b.ball(0.045, { at: [0.3, 1.88, 0.1], color: '#EFA3B3', seg: 8 });
}
export function drawBench(b: PartBuilder) {
  for (const x of [-0.78, 0.78]) {
    b.box([0.09, 0.46, 0.5], { at: [x, 0, 0], color: '#0E4A3C', r: 0.03 });
    b.box([0.08, 0.52, 0.08], { at: [x, 0.44, -0.24], color: '#0E4A3C', rot: [-0.16, 0, 0], r: 0.03 });
  }
  for (let i = 0; i < 4; i++) b.box([1.8, 0.055, 0.12], { at: [0, 0.46, -0.18 + i * 0.14], color: '#C58B5A', vary: 0.1, r: 0.02 });
  for (let i = 0; i < 3; i++) b.box([1.8, 0.11, 0.045], { at: [0, 0.58 + i * 0.14, -0.245 - i * 0.022], color: '#C58B5A', vary: 0.1, r: 0.02 });
}
export function drawSignpost(b: PartBuilder) {
  b.cyl(0.3, 0.36, 0.14, { at: [0, 0, 0], color: '#CFC3AE' });
  b.cyl(0.07, 0.09, 3.1, { at: [0, 0.08, 0], color: '#8A5A36', seg: 10 });
  b.ball(0.13, { at: [0, 3.12, 0], color: '#E8CF9A', mat: 'satin' });
  // Uma seta por endereço, nas cores do protótipo
  const colors = ['#86602B', '#7A1226', '#0E4A3C', '#4E3262', '#D98B3A', '#E2856E', '#3B2A20'];
  colors.forEach((color, i) => {
    const side = i % 2 ? -1 : 1;
    const turn = -0.75 + (i % 3) * 0.22;
    b.group([0, 2.72 - i * 0.33, 0], turn + Math.PI / 2, () => {
      b.box([1.15, 0.25, 0.07], { at: [side * 0.42, 0, 0.09], color, r: 0.025 });
      b.box([0.18, 0.18, 0.068], { at: [side * 1, 0.035, 0.09], color, rot: [0, 0, Math.PI / 4] });
      b.box([0.72 - (i % 3) * 0.1, 0.035, 0.02], { at: [side * 0.42, 0.11, 0.13], color: '#FAF6EC' });
    });
  });
}
export function drawCart(b: PartBuilder) {
  b.box([2.2, 0.9, 1.25], { at: [0, 0.3, 0], color: '#F7DDD2', r: 0.08 });
  b.box([2.4, 0.1, 1.45], { at: [0, 1.2, 0], color: '#B98253', r: 0.03 });
  for (let i = 0; i < 9; i++) b.box([0.04, 0.8, 0.02], { at: [-1 + i * 0.25, 0.34, 0.63], color: '#EFC4B4' });
  b.box([1.6, 0.44, 0.03], { at: [0, 0.5, 0.64], color: '#FAF6EC', r: 0.01 });
  for (const x of [-0.72, 0.72]) for (const z of [-0.66, 0.66]) {
    b.cyl(0.3, 0.3, 0.09, { at: [x, 0.26, z], color: '#4A3517', rot: [Math.PI / 2, 0, 0], seg: 24 });
    b.cyl(0.12, 0.12, 0.11, { at: [x, 0.25, z], color: '#E8CF9A', rot: [Math.PI / 2, 0, 0], seg: 16 });
  }
  for (const x of [-1.08, 1.08]) for (const z of [-0.6, 0.6]) b.cyl(0.035, 0.035, 1.35, { at: [x, 1.25, z], color: '#B98253', seg: 8 });
  for (let i = 0; i < 9; i++) {
    const color = i % 2 ? '#FAF6EC' : '#E2856E';
    b.box([0.285, 0.07, 1.8], { at: [-1.14 + i * 0.285, 2.58, 0], color });
    b.cyl(0.1425, 0.1425, 0.06, { at: [-1.14 + i * 0.285, 2.55, 0.9], color, rot: [Math.PI / 2, 0, 0], seg: 14 });
  }
  b.box([0.6, 0.5, 0.45], { at: [-0.6, 1.3, -0.2], color: '#1E6B5A', r: 0.06, mat: 'satin' });
  b.cyl(0.05, 0.05, 0.16, { at: [-0.6, 1.36, 0.1], color: '#E8CF9A', mat: 'satin' });
  for (let i = 0; i < 3; i++) b.cyl(0.075, 0.055, 0.14, { at: [0.05 + i * 0.22, 1.3, 0.25], color: '#FAF6EC', seg: 12 });
  b.cyl(0.24, 0.24, 0.03, { at: [0.7, 1.42, -0.15], color: '#FAF6EC' });
  b.cyl(0.05, 0.08, 0.12, { at: [0.7, 1.3, -0.15], color: '#FAF6EC' });
  b.cyl(0.19, 0.19, 0.14, { at: [0.7, 1.45, -0.15], color: '#E9A9A9' });
  b.cyl(0.19, 0.19, 0.05, { at: [0.7, 1.59, -0.15], color: '#FAF6EC' });
  b.ball(0.045, { at: [0.7, 1.63, -0.15], color: '#C0392B', seg: 8 });
}
