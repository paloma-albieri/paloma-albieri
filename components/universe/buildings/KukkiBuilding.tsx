'use client';

import { Blockout } from '../assets/Model';
import { ImagePlane } from '../assets/ImagePlane';
import type { PartBuilder } from '../assets/PartBuilder';
import { drawMascot, kukki } from '../rooms/kukkiModels';
import { drawHeart } from './SocialBuilding';

const { sakura, vanilla, lavender, matcha, cocoa, paper } = kukki;
const ROSE = '#E59DB8';
const GLOW = '#FFE9C4';

/** BLOCKOUT da Kukki Paper: mascote, cadernos e lápis gigantes no telhado. Frente voltada para +z. */
export function KukkiBuilding() {
  return (
    <>
      <Blockout draw={drawShop} seed={43} />
      <ImagePlane image="kukki" width={3.7} position={[0, 3.32, 2.63]} />
    </>
  );
}

function drawShop(b: PartBuilder) {
  b.box([6.1, 0.28, 4.8], { at: [0, 0, 0], color: '#E8DABF', r: 0.06 });
  b.box([1.9, 0.16, 0.4], { at: [0, 0, 2.55], color: paper, r: 0.05 });
  b.box([5.7, 3.1, 4.4], { at: [0, 0.26, 0], color: vanilla, r: 0.16 });
  b.box([5.78, 0.6, 4.48], { at: [0, 0.3, 0], color: sakura, r: 0.06 });
  b.box([5.8, 0.07, 4.5], { at: [0, 0.9, 0], color: paper, r: 0.02 });

  // Vitrines arredondadas com toldo em ondas
  for (const x of [-1.8, 1.8]) {
    b.box([1.7, 1.62, 0.14], { at: [x, 0.94, 2.2], color: cocoa, r: 0.06 });
    b.box([1.48, 1.4, 0.06], { at: [x, 1.05, 2.26], color: GLOW, mat: 'glow' });
    for (let i = 0; i < 6; i++) {
      const color = i % 2 ? paper : ROSE;
      b.box([0.31, 0.06, 0.75], { at: [x - 0.775 + i * 0.31, 2.56, 2.55], color, rot: [0.42, 0, 0] });
      b.cyl(0.155, 0.155, 0.06, { at: [x - 0.775 + i * 0.31, 2.32, 2.9], color, rot: [Math.PI / 2, 0, 0], seg: 16 });
    }
  }
  // Cadernos à esquerda; canetas à direita
  for (const [i, color] of [ROSE, lavender, '#A9C79B', '#F3CF8E'].entries()) b.box([0.26, 0.74 - (i % 2) * 0.12, 0.1], { at: [-2.28 + i * 0.32, 1.1, 2.34], color, r: 0.02 });
  b.cyl(0.24, 0.2, 0.42, { at: [1.8, 1.08, 2.36], color: lavender, seg: 24 });
  for (const [i, color] of [ROSE, '#A9C79B', '#F3CF8E'].entries()) b.cyl(0.05, 0.05, 0.8, { at: [1.68 + i * 0.12, 1.24, 2.36], color, rot: [0, 0, 0.14 - i * 0.14], seg: 10 });

  // Porta com coração
  b.box([1.36, 2, 0.14], { at: [0, 0.28, 2.2], color: cocoa, r: 0.06 });
  b.box([1.06, 1.78, 0.1], { at: [0, 0.3, 2.26], color: ROSE, r: 0.045 });
  drawHeart(b, [0, 1.5, 2.34], 0.55, GLOW);
  b.ball(0.05, { at: [0.4, 0.92, 2.35], color: '#F3CF8E', mat: 'satin' });
  b.box([1.1, 0.04, 0.4], { at: [0, 0.29, 2.55], color: matcha, r: 0.015 });

  // Testeira e cobertura
  b.box([4.24, 1.36, 0.16], { at: [0, 2.64, 2.48], color: ROSE, r: 0.07 });
  b.box([4.08, 1.2, 0.05], { at: [0, 2.72, 2.57], color: paper, r: 0.02 });
  b.box([6.1, 0.28, 4.8], { at: [0, 3.34, 0], color: sakura, r: 0.12 });
  b.box([5.7, 0.06, 4.4], { at: [0, 3.61, 0], color: '#F8E3DC' });

  // Telhado: cadernos empilhados com o mascote em cima, e lápis
  for (const [i, color] of ['#C7B6E8', '#A9C79B', ROSE].entries()) {
    b.box([2.7 - i * 0.2, 0.3, 2 - i * 0.14], { at: [0.35, 3.67 + i * 0.31, -0.1], color, rot: [0, 0.14 - i * 0.13, 0], r: 0.05 });
    b.box([2.5 - i * 0.2, 0.18, 1.98 - i * 0.14], { at: [0.41, 3.73 + i * 0.31, -0.06], color: paper, rot: [0, 0.14 - i * 0.13, 0] });
  }
  drawMascot(b, [0.35, 4.6, 0], 1.25);
  b.group([-2, 3.66, 0.3], 0, () => {
    b.cyl(0.02, 0.28, 0.5, { at: [0, 1.95, 0], color: '#EFCFA6', seg: 6 });
    b.cyl(0.012, 0.09, 0.16, { at: [0, 2.3, 0], color: cocoa, seg: 6 });
    b.cyl(0.28, 0.28, 1.6, { at: [0, 0.36, 0], color: '#F3CF8E', seg: 6 });
    b.cyl(0.29, 0.29, 0.16, { at: [0, 0.22, 0], color: '#C9CDD2', seg: 18, mat: 'satin' });
    b.cyl(0.28, 0.26, 0.24, { at: [0, 0, 0], color: ROSE, seg: 18 });
  });
  // Coração na lateral e luzinhas
  b.group([2.9, 2, 0.2], Math.PI / 2, () => drawHeart(b, [0, 0, 0], 1.3, ROSE));
  for (const x of [-2.9, 2.9]) b.cyl(0.03, 0.03, 0.8, { at: [x, 3.6, 2.2], color: cocoa });
  for (let i = 0; i < 12; i++) b.ball(0.055, { at: [-2.9 + (i / 11) * 5.8, 4.35 - Math.sin((i / 11) * Math.PI) * 0.35, 2.2], color: '#FFD98A', mat: 'glow', seg: 8 });
}
