import type { PartBuilder } from '../assets/PartBuilder';

export interface ShellColors { base: string; floor: string; wall: string; panel: string; slat: string; trim: string }

/** BLOCKOUT comum às salas: piso de tábuas e duas paredes de fundo com lambri (11,5 x 9,5 m). */
export function roomShell(b: PartBuilder, { base, floor, wall, panel, slat, trim }: ShellColors) {
  b.box([11.6, 0.36, 9.6], { at: [0, -0.4, 0], color: base, r: 0.12 });
  for (let row = 0; row < 15; row++) {
    const z = -4.32 + row * 0.6;
    let x = -5.5;
    let first = true;
    while (x < 5.45) {
      const length = Math.min(first ? 1 + (row % 3) * 0.8 : 2.4, 5.5 - x);
      b.box([length - 0.025, 0.06, 0.575], { at: [x + length / 2, -0.06, z], color: floor, vary: 0.09 });
      x += length;
      first = false;
    }
  }

  // Paredes com lambri, rodapé e arremate claro
  b.box([0.24, 4.4, 9.5], { at: [-5.62, -0.06, 0], color: wall });
  b.box([11.5, 4.4, 0.24], { at: [0, -0.06, -4.62], color: wall });
  b.box([0.38, 0.16, 9.72], { at: [-5.62, 4.3, 0], color: trim, r: 0.06 });
  b.box([11.72, 0.16, 0.38], { at: [0, 4.3, -4.62], color: trim, r: 0.06 });
  b.box([0.07, 1.12, 9.2], { at: [-5.47, 0, 0.12], color: panel });
  b.box([11, 1.12, 0.07], { at: [0, 0, -4.47], color: panel });
  for (let i = 0; i < 24; i++) b.box([0.05, 1, 0.045], { at: [-5.42, 0.08, -4.2 + i * 0.38], color: slat });
  for (let i = 0; i < 29; i++) b.box([0.045, 1, 0.05], { at: [-5.3 + i * 0.38, 0.08, -4.42], color: slat });
  b.box([0.13, 0.08, 9.2], { at: [-5.45, 1.1, 0.12], color: trim, r: 0.02 });
  b.box([11, 0.08, 0.13], { at: [0, 1.1, -4.45], color: trim, r: 0.02 });
  b.box([0.13, 0.16, 9.2], { at: [-5.44, 0, 0.12], color: trim, r: 0.02 });
  b.box([11, 0.16, 0.13], { at: [0, 0, -4.44], color: trim, r: 0.02 });
}
