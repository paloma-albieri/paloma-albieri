import type { PartBuilder } from '../assets/PartBuilder';

const GREEN = '#1E6B5A';
const DEEP = '#0E4A3C';
const CREAM = '#F3ECDF';
const WOOD = '#C08A5A';
const DARK = '#2B2F31';

function plant(b: PartBuilder, scale = 1, pot = '#F3ECDF') {
  b.group([0, 0, 0], 0, () => {
    b.cyl(0.24, 0.18, 0.4, { at: [0, 0, 0], color: pot });
    b.cyl(0.21, 0.21, 0.02, { at: [0, 0.39, 0], color: '#5A4030' });
    for (let i = 0; i < 11; i++) {
      const angle = i * 2.4;
      const tilt = 0.25 + (i % 4) * 0.2;
      b.ball(0.24, { at: [Math.cos(angle) * tilt * 0.62, 0.42 + (i % 3) * 0.13, Math.sin(angle) * tilt * 0.62], color: '#4F8A5B', vary: 0.12,
        scale: [0.36, 1.5, 0.14], rot: [Math.sin(angle) * tilt, -angle, -Math.cos(angle) * tilt] });
    }
  }, scale);
}

function books(b: PartBuilder, count: number) {
  const colors = ['#E2856E', '#1E6B5A', '#E8CF9A', '#7A9CC6', '#F3ECDF', '#8E6FB0'];
  let x = 0;
  for (let i = 0; i < count; i++) {
    const w = 0.07 + b.random() * 0.05;
    b.box([w, 0.28 + b.random() * 0.13, 0.22], { at: [x + w / 2, 0, 0], color: colors[Math.floor(b.random() * colors.length)], r: 0.012 });
    x += w + 0.006;
  }
}

export function drawShell(b: PartBuilder) {
  // Piso de tábuas sobre a base da maquete
  b.box([11.6, 0.36, 9.6], { at: [0, -0.4, 0], color: DEEP, r: 0.12 });
  for (let row = 0; row < 15; row++) {
    const z = -4.32 + row * 0.6;
    let x = -5.5;
    let first = true;
    while (x < 5.45) {
      const length = Math.min(first ? 1 + (row % 3) * 0.8 : 2.4, 5.5 - x);
      b.box([length - 0.025, 0.06, 0.575], { at: [x + length / 2, -0.06, z], color: '#CF9F6E', vary: 0.09 });
      x += length;
      first = false;
    }
  }

  // Paredes com lambri, rodapé e arremate claro
  const wall = '#DCE8DE';
  b.box([0.24, 4.4, 9.5], { at: [-5.62, -0.06, 0], color: wall });
  b.box([11.5, 4.4, 0.24], { at: [0, -0.06, -4.62], color: wall });
  b.box([0.38, 0.16, 9.72], { at: [-5.62, 4.3, 0], color: '#FAF6EC', r: 0.06 });
  b.box([11.72, 0.16, 0.38], { at: [0, 4.3, -4.62], color: '#FAF6EC', r: 0.06 });
  b.box([0.07, 1.12, 9.2], { at: [-5.47, 0, 0.12], color: GREEN });
  b.box([11, 1.12, 0.07], { at: [0, 0, -4.47], color: GREEN });
  for (let i = 0; i < 24; i++) b.box([0.05, 1, 0.045], { at: [-5.42, 0.08, -4.2 + i * 0.38], color: '#268069' });
  for (let i = 0; i < 29; i++) b.box([0.045, 1, 0.05], { at: [-5.3 + i * 0.38, 0.08, -4.42], color: '#268069' });
  b.box([0.13, 0.08, 9.2], { at: [-5.45, 1.1, 0.12], color: '#FAF6EC', r: 0.02 });
  b.box([11, 0.08, 0.13], { at: [0, 1.1, -4.45], color: '#FAF6EC', r: 0.02 });
  b.box([0.13, 0.16, 9.2], { at: [-5.44, 0, 0.12], color: '#FAF6EC', r: 0.02 });
  b.box([11, 0.16, 0.13], { at: [0, 0, -4.44], color: '#FAF6EC', r: 0.02 });

  // Janela noturna: moldura, caixilhos e peitoril com plantas
  b.group([-5.44, 1.45, -1.9], Math.PI / 2, () => {
    for (const x of [-1.75, 0, 1.75]) b.box([x ? 0.14 : 0.07, 2.2, 0.14], { at: [x, -0.05, 0], color: WOOD, r: 0.03 });
    for (const y of [-0.08, 2.06]) b.box([3.64, 0.14, 0.16], { at: [0, y, 0], color: WOOD, r: 0.03 });
    b.box([3.5, 0.06, 0.08], { at: [0, 1.35, 0], color: WOOD });
    b.box([3.9, 0.08, 0.42], { at: [0, -0.16, 0.16], color: '#FAF6EC', r: 0.03 });
    for (const [x, s] of [[-1.4, 0.55], [1.35, 0.62]]) b.group([x, -0.08, 0.18], 0, () => plant(b, s, x < 0 ? '#E2856E' : '#F2D9A0'));
    for (const side of [-1, 1]) for (let i = 0; i < 4; i++) b.cyl(0.07, 0.09, 2.5, { at: [side * (1.9 + i * 0.1), -0.25, 0.08], color: '#F3D9CF', seg: 8 });
  });
}

export function drawDecor(b: PartBuilder) {
  // Tapetes
  b.cyl(2.05, 2.05, 0.035, { at: [2.7, 0, 1.7], color: '#F3DCD0', seg: 48 });
  b.cyl(1.85, 1.85, 0.045, { at: [2.7, 0, 1.7], color: '#FAF1E4', seg: 48 });
  b.cyl(1.1, 1.1, 0.05, { at: [2.7, 0, 1.7], color: '#F3DCD0', seg: 48 });
  b.box([3.9, 0.035, 2], { at: [-2.9, 0, -2.4], color: '#3B7F6D', r: 0.015 });
  b.box([3.6, 0.045, 1.7], { at: [-2.9, 0, -2.4], color: '#CFE3D8', r: 0.02 });

  // Cadeira do desenvolvimento
  b.group([-3.3, 0, -2.2], Math.PI + 0.5, () => {
    for (let i = 0; i < 5; i++) b.box([0.07, 0.06, 0.4], { at: [Math.sin(i * 1.257) * 0.18, 0.09, Math.cos(i * 1.257) * 0.18], color: DARK, rot: [0, i * 1.257, 0], r: 0.02 });
    b.cyl(0.045, 0.045, 0.36, { at: [0, 0.1, 0], color: '#9A9A98', mat: 'satin' });
    b.box([0.64, 0.14, 0.62], { at: [0, 0.45, 0], color: '#E2856E', r: 0.06 });
    b.box([0.58, 0.78, 0.13], { at: [0, 0.62, -0.28], color: '#E2856E', rot: [-0.12, 0, 0], r: 0.06 });
    for (const x of [-0.35, 0.35]) b.box([0.07, 0.06, 0.4], { at: [x, 0.75, 0], color: DARK, r: 0.02 });
  });

  // Prateleira sobre as mesas
  b.box([2.9, 0.07, 0.34], { at: [-3.2, 3.15, -4.3], color: WOOD, r: 0.02 });
  b.group([-4.5, 3.22, -4.3], 0, () => books(b, 7));
  b.group([-3.35, 3.22, -4.3], 0, () => plant(b, 0.45, '#E2856E'));
  b.group([-2.9, 3.22, -4.3], 0, () => books(b, 4));
  b.box([0.3, 0.34, 0.05], { at: [-2.1, 3.22, -4.3], color: '#E8CF9A', r: 0.02 });
  b.box([0.22, 0.26, 0.03], { at: [-2.1, 3.26, -4.27], color: '#F0A7B2' });

  // Neon </>
  b.group([-0.95, 3.35, -4.42], 0, () => {
    for (const [x, y, r] of [[-0.42, 0.13, 0.75], [-0.42, -0.13, -0.75], [0.42, 0.13, -0.75], [0.42, -0.13, 0.75]]) b.box([0.44, 0.05, 0.05], { at: [x, y, 0], color: '#FFB3C7', rot: [0, 0, r], mat: 'glow', r: 0.024 });
    b.box([0.05, 0.72, 0.05], { at: [0, -0.33, 0], color: '#FFB3C7', rot: [0, 0, -0.32], mat: 'glow', r: 0.024 });
  });

  // Varal de luzes nas duas paredes
  for (let i = 0; i < 25; i++) {
    const sag = Math.abs(Math.sin((i / 8) * Math.PI)) * 0.26;
    b.ball(0.05, { at: [-5.1 + i * 0.425, 4.2 - sag, -4.38], color: '#FFD98A', mat: 'glow', seg: 8 });
    if (i < 21) b.ball(0.05, { at: [-5.38, 4.2 - sag, -4 + i * 0.425], color: '#FFD98A', mat: 'glow', seg: 8 });
  }

  // Pufe, planta, luminária e estante baixa
  b.ball(0.68, { at: [-4.4, -0.02, 3.5], color: '#E2856E', scale: [1, 0.62, 1], seg: 24 });
  b.ball(0.42, { at: [-4.62, 0.5, 3.35], color: '#E89680', scale: [1.05, 0.62, 1], seg: 18 });
  b.group([-4.85, 0, 0.35], 0, () => plant(b, 1.05, '#E8CF9A'));
  b.group([5, 0, -2.3], 0, () => plant(b, 1.25, '#E2856E'));
  b.cyl(0.24, 0.28, 0.06, { at: [-4.95, 0, -4], color: DEEP });
  b.cyl(0.03, 0.03, 1.85, { at: [-4.95, 0.05, -4], color: DEEP });
  b.cyl(0.2, 0.36, 0.42, { at: [-4.95, 1.8, -4], color: '#FFE3A8', mat: 'glow' });
  b.box([1.5, 0.72, 0.5], { at: [-0.35, 0, -4.05], color: WOOD, r: 0.04 });
  for (const x of [-0.72, 0.02]) b.box([0.64, 0.5, 0.03], { at: [x, 0.12, -3.79], color: '#8A5A36' });
  b.group([-0.98, 0.18, -3.86], 0, () => books(b, 5));
  b.box([0.42, 0.28, 0.3], { at: [0.06, 0.18, -3.86], color: '#CFE3D8', r: 0.03 });
  b.cyl(0.1, 0.12, 0.3, { at: [-0.75, 0.72, -4.05], color: '#F2C230', mat: 'satin' });
  b.box([0.42, 0.34, 0.34], { at: [-0.1, 0.72, -4.05], color: DARK, r: 0.05, mat: 'satin' });
  b.cyl(0.06, 0.05, 0.1, { at: [-0.1, 0.78, -3.84], color: '#FAF6EC' });
  // Cabos do servidor, como no protótipo
  for (let i = 0; i < 16; i++) b.ball(0.035, { at: [4 - i * 0.12, 0, -3.35 + Math.sin(i / 2) * 0.16], color: DEEP, seg: 6 });
}

export function drawDesk(b: PartBuilder) {
  b.box([3.4, 0.1, 1.2], { at: [0, 0.96, 0], color: WOOD, r: 0.035 });
  b.box([0.8, 0.9, 1.05], { at: [-1.22, 0.06, 0], color: '#FAF6EC', r: 0.04 });
  for (let i = 0; i < 3; i++) {
    b.box([0.7, 0.24, 0.03], { at: [-1.22, 0.14 + i * 0.27, 0.53], color: '#CFE3D8', r: 0.012 });
    b.box([0.2, 0.03, 0.04], { at: [-1.22, 0.25 + i * 0.27, 0.55], color: '#E8CF9A' });
  }
  for (const z of [-0.48, 0.48]) b.box([0.09, 0.96, 0.09], { at: [1.56, 0, z], color: '#8A5A36', r: 0.02 });
  for (const [x, turn] of [[-0.68, 0.16], [0.62, -0.16]]) {
    b.group([x, 1.06, -0.24], turn, () => {
      b.box([1.28, 0.82, 0.08], { at: [0, 0.18, 0], color: DARK, r: 0.035, mat: 'satin' });
      b.cyl(0.05, 0.05, 0.24, { at: [0, 0, -0.06], color: '#9A9A98', mat: 'satin' });
      b.cyl(0.22, 0.24, 0.03, { at: [0, 0, -0.04], color: '#9A9A98', mat: 'satin' });
    });
  }
  // Teclado com teclas, mouse, caneca e bloco
  b.box([0.96, 0.05, 0.32], { at: [-0.45, 1.06, 0.32], color: '#F3ECDF', r: 0.02 });
  for (let row = 0; row < 3; row++) for (let col = 0; col < 11; col++) {
    b.box([0.066, 0.03, 0.07], { at: [-0.85 + col * 0.08, 1.1, 0.23 + row * 0.09], color: (row + col) % 9 === 0 ? '#E2856E' : '#CFE3D8' });
  }
  b.ball(0.07, { at: [0.22, 1.06, 0.36], color: '#FAF6EC', scale: [0.8, 0.5, 1.2], mat: 'satin' });
  b.cyl(0.075, 0.065, 0.16, { at: [-1.38, 1.06, 0.3], color: '#E2856E' });
  b.cyl(0.065, 0.065, 0.01, { at: [-1.38, 1.212, 0.3], color: '#5A3524' });
  b.box([0.3, 0.03, 0.4], { at: [-1.5, 1.06, -0.15], color: '#F2C230', rot: [0, 0.3, 0] });
}

export function drawRack(b: PartBuilder) {
  b.box([1.15, 2.75, 1], { at: [0, 0.06, 0], color: '#26413A', r: 0.06, mat: 'satin' });
  b.box([0.98, 2.5, 0.04], { at: [0, 0.18, 0.5], color: '#14231F', r: 0.02 });
  for (let i = 0; i < 6; i++) {
    b.box([0.92, 0.3, 0.05], { at: [0, 0.27 + i * 0.38, 0.505], color: '#38584F', r: 0.02, mat: 'satin' });
    for (let k = 0; k < 5; k++) b.box([0.03, 0.18, 0.02], { at: [0.2 + k * 0.055, 0.33 + i * 0.38, 0.53], color: '#14231F' });
  }
  for (const x of [-0.45, 0.45]) for (const z of [-0.38, 0.38]) b.cyl(0.06, 0.06, 0.08, { at: [x, 0, z], color: '#14231F' });
  // Carinha feliz: "Servidor feliz, cliente atendido."
  b.box([0.5, 0.2, 0.03], { at: [0, 2.55, 0.5], color: '#CFE3D8', r: 0.02 });
  for (const x of [-0.1, 0.1]) b.ball(0.022, { at: [x, 2.65, 0.52], color: DARK, seg: 8 });
  b.torus(0.05, 0.01, { at: [0, 2.64, 0.52], color: DARK, arc: Math.PI, rot: [0, 0, Math.PI] });
  b.group([0.2, 2.8, 0], 0, () => plant(b, 0.4, '#F0A7B2'));
}

export function drawWallScreen(b: PartBuilder) {
  b.box([3.5, 2, 0.12], { at: [0, 1.6, 0], color: DARK, r: 0.05, mat: 'satin' });
}

export function drawWhiteboard(b: PartBuilder) {
  b.box([2.8, 1.75, 0.08], { at: [0, 1.52, 0], color: WOOD, r: 0.03 });
  b.box([2.62, 1.57, 0.04], { at: [0, 1.61, 0.04], color: '#FDFBF5' });
  b.box([1.4, 0.05, 0.16], { at: [0, 1.48, 0.1], color: '#8A5A36', r: 0.015 });
  ['#E2856E', '#1E6B5A', '#F2C230'].forEach((color, i) => b.cyl(0.022, 0.022, 0.2, { at: [-0.3 + i * 0.26, 1.45, 0.12], color, rot: [0, 0, Math.PI / 2], seg: 8 }));
}

export function drawMeeting(b: PartBuilder) {
  b.cyl(1, 1, 0.09, { at: [0, 0.76, 0], color: WOOD, seg: 40 });
  b.cyl(0.92, 0.92, 0.015, { at: [0, 0.85, 0], color: '#CF9F6E', seg: 40 });
  b.cyl(0.1, 0.14, 0.7, { at: [0, 0.08, 0], color: DEEP });
  b.cyl(0.46, 0.52, 0.07, { at: [0, 0.04, 0], color: DEEP, seg: 28 });
  ['#1E6B5A', '#E8CF9A', '#E2856E', '#1E6B5A'].forEach((color, i) => {
    b.group([Math.sin(i * Math.PI / 2 + 0.78) * 1.32, 0, Math.cos(i * Math.PI / 2 + 0.78) * 1.32], i * Math.PI / 2 + 0.78 + Math.PI, () => {
      for (const x of [-0.2, 0.2]) for (const z of [-0.2, 0.2]) b.cyl(0.028, 0.022, 0.46, { at: [x, 0.04, z], color: '#8A5A36', seg: 8 });
      b.box([0.54, 0.11, 0.52], { at: [0, 0.48, 0], color, r: 0.05 });
      b.box([0.52, 0.44, 0.1], { at: [0, 0.62, -0.23], color, rot: [-0.12, 0, 0], r: 0.05 });
    });
  });
  // Notebook, papéis e cafés
  b.group([0.12, 0.86, 0.15], 0.6, () => {
    b.box([0.6, 0.03, 0.4], { at: [0, 0, 0], color: '#D8D4CA', r: 0.012, mat: 'satin' });
    b.box([0.6, 0.4, 0.025], { at: [0, 0.02, -0.26], color: '#D8D4CA', rot: [-0.3, 0, 0], r: 0.012, mat: 'satin' });
    b.box([0.54, 0.33, 0.01], { at: [0, 0.055, -0.24], color: '#8BF3D0', rot: [-0.3, 0, 0], mat: 'glow' });
  });
  b.box([0.34, 0.012, 0.44], { at: [-0.48, 0.865, 0.1], color: '#FDFBF5', rot: [0, 0.4, 0] });
  b.box([0.3, 0.012, 0.4], { at: [-0.4, 0.877, 0.2], color: '#FFF1D6', rot: [0, 0.1, 0] });
  for (const [x, z] of [[0.6, -0.3], [-0.2, 0.65]]) {
    b.cyl(0.07, 0.055, 0.13, { at: [x, 0.865, z], color: '#FAF6EC' });
    b.cyl(0.06, 0.06, 0.008, { at: [x, 0.99, z], color: '#6B4630' });
  }
  b.cyl(0.08, 0.06, 0.2, { at: [-0.1, 0.865, -0.5], color: '#7FBCC4', mat: 'satin' });
  for (let i = 0; i < 4; i++) b.ball(0.07, { at: [-0.1 + Math.cos(i * 1.6) * 0.07, 1.1 + (i % 2) * 0.06, -0.5 + Math.sin(i * 1.6) * 0.07], color: i % 2 ? '#F0A7B2' : '#FAF6EC', seg: 8 });
}
