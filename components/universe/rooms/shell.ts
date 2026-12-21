import type { PartBuilder } from '../assets/PartBuilder';

export interface ShellColors { base: string; floor: string; wall: string; panel: string; slat: string; trim: string }

/** BLOCKOUT comum às salas: piso de tábuas e duas paredes de fundo com lambri (11,5 x 9,5 m, mais `extra`). */
export function roomShell(b: PartBuilder, { base, floor, wall, panel, slat, trim }: ShellColors, [ex, ez]: [number, number] = [0, 0]) {
  const left = -ex / 2;
  const back = -ez / 2;
  const right = 5.5 + ex / 2;
  b.box([11.6 + ex, 0.36, 9.6 + ez], { at: [0, -0.4, 0], color: base, r: 0.12 });
  for (let row = 0; row < 15 + Math.round(ez / 0.6); row++) {
    const z = back - 4.32 + row * 0.6;
    let x = left - 5.5;
    let first = true;
    while (x < right - 0.05) {
      const length = Math.min(first ? 1 + (row % 3) * 0.8 : 2.4, right - x);
      b.box([length - 0.025, 0.06, 0.575], { at: [x + length / 2, -0.06, z], color: floor, vary: 0.09 });
      x += length;
      first = false;
    }
  }

  // Paredes com lambri, rodapé e arremate claro
  b.box([0.24, 4.4, 9.5 + ez], { at: [left - 5.62, -0.06, 0], color: wall });
  b.box([11.5 + ex, 4.4, 0.24], { at: [0, -0.06, back - 4.62], color: wall });
  b.box([0.38, 0.16, 9.72 + ez], { at: [left - 5.62, 4.3, 0], color: trim, r: 0.06 });
  b.box([11.72 + ex, 0.16, 0.38], { at: [0, 4.3, back - 4.62], color: trim, r: 0.06 });
  b.box([0.07, 1.12, 9.2 + ez], { at: [left - 5.47, 0, 0.12], color: panel });
  b.box([11 + ex, 1.12, 0.07], { at: [0, 0, back - 4.47], color: panel });
  for (let i = 0; i < 24 + Math.floor(ez / 0.38); i++) b.box([0.05, 1, 0.045], { at: [left - 5.42, 0.08, back - 4.2 + i * 0.38], color: slat });
  for (let i = 0; i < 29 + Math.floor(ex / 0.38); i++) b.box([0.045, 1, 0.05], { at: [left - 5.3 + i * 0.38, 0.08, back - 4.42], color: slat });
  b.box([0.13, 0.08, 9.2 + ez], { at: [left - 5.45, 1.1, 0.12], color: trim, r: 0.02 });
  b.box([11 + ex, 0.08, 0.13], { at: [0, 1.1, back - 4.45], color: trim, r: 0.02 });
  b.box([0.13, 0.16, 9.2 + ez], { at: [left - 5.44, 0, 0.12], color: trim, r: 0.02 });
  b.box([11 + ex, 0.16, 0.13], { at: [0, 0, back - 4.44], color: trim, r: 0.02 });
}
