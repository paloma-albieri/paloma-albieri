'use client';

import { Blockout } from '../assets/Model';
import { CanvasPlane, type Draw2D } from '../assets/CanvasPlane';
import type { PartBuilder } from '../assets/PartBuilder';
import { drawChip } from '../rooms/pokerModels';

const COAL = '#2F2934';
const RED = '#C9364B';
const GOLD = '#D9A441';
const CREAM = '#FAF1DF';
const FELT = '#1F7A5C';
const GLOW = '#FFE3A8';

/** BLOCKOUT do estúdio do PokerCat: orelhas no telhado, microfone gigante e ficha na lateral. Frente voltada para +z. */
export function PokerCatBuilding() {
  return (
    <>
      <Blockout draw={drawStudio} seed={29} />
      <CanvasPlane draw={drawSign} size={[3.5, 0.66]} position={[0, 3.2, 2.57]} />
      <CanvasPlane draw={drawPodcast} size={[1.5, 0.42]} position={[-1.85, 1.86, 2.4]} glow />
      <CanvasPlane draw={drawCards} size={[1.4, 0.9]} position={[1.85, 1.75, 2.4]} glow />
    </>
  );
}

function drawStudio(b: PartBuilder) {
  b.box([6.4, 0.28, 5], { at: [0, 0, 0], color: '#CFC3AE', r: 0.06 });
  b.box([1.9, 0.16, 0.5], { at: [0, 0, 2.7], color: '#E8DABF', r: 0.05 });
  b.box([6, 3.3, 4.6], { at: [0, 0.26, 0], color: COAL, r: 0.12 });
  b.box([6.08, 0.5, 4.68], { at: [0, 0.3, 0], color: FELT, r: 0.05 });
  b.box([6.08, 0.1, 4.68], { at: [0, 0.8, 0], color: GOLD, r: 0.03, mat: 'satin' });

  // Vitrines com moldura dourada
  for (const x of [-1.85, 1.85]) {
    b.box([1.6, 1.5, 0.05], { at: [x, 1.05, 2.3], color: '#4A2C3C' });
    for (const side of [-0.84, 0.84]) b.box([0.12, 1.7, 0.18], { at: [x + side, 0.95, 2.34], color: GOLD, r: 0.03, mat: 'satin' });
    for (const y of [0.95, 2.55]) b.box([1.8, 0.12, 0.18], { at: [x, y, 2.34], color: GOLD, r: 0.03, mat: 'satin' });
    for (let i = 0; i < 6; i++) b.box([0.3, 0.06, 0.8], { at: [x - 0.75 + i * 0.3, 2.72, 2.72], color: i % 2 ? CREAM : RED, rot: [0.42, 0, 0] });
    // Fichas no peitoril
    for (let i = 0; i < 4; i++) for (let k = 0; k <= i % 3; k++) b.cyl(0.13, 0.13, 0.06, { at: [x - 0.5 + i * 0.33, 0.98 + k * 0.065, 2.52], color: [RED, FELT, GOLD, CREAM][i], seg: 18 });
  }

  // Porta com visor de gato
  b.box([1.36, 2.15, 0.14], { at: [0, 0.28, 2.3], color: GOLD, r: 0.05, mat: 'satin' });
  b.box([1.08, 1.92, 0.1], { at: [0, 0.3, 2.36], color: RED, r: 0.04 });
  b.cyl(0.3, 0.3, 0.04, { at: [0, 1.32, 2.42], color: GLOW, rot: [Math.PI / 2, 0, 0], seg: 28, mat: 'glow' });
  for (const side of [-1, 1]) b.cyl(0, 0.13, 0.2, { at: [side * 0.18, 1.6, 2.43], color: GLOW, seg: 4, rot: [0, 0, -side * 0.25], scale: [1, 1, 0.3], mat: 'glow' });
  b.box([1.1, 0.04, 0.42], { at: [0, 0.29, 2.68], color: FELT, r: 0.015 });

  // Testeira, laje e orelhas
  b.box([3.9, 0.8, 0.16], { at: [0, 2.8, 2.46], color: RED, r: 0.07 });
  b.box([6.4, 0.26, 5], { at: [0, 3.54, 0], color: GOLD, r: 0.1 });
  b.box([5.9, 0.06, 4.5], { at: [0, 3.79, 0], color: '#453C4D' });
  for (const side of [-1, 1]) {
    b.cyl(0, 0.85, 1.35, { at: [side * 2.1, 3.82, 1.2], color: COAL, seg: 4, rot: [0, Math.PI / 4, 0] });
    b.cyl(0, 0.46, 0.85, { at: [side * 2.1, 3.84, 1.55], color: '#EE97A8', seg: 4, rot: [0, Math.PI / 4, 0] });
  }

  // Microfone gigante
  b.cyl(0.7, 0.8, 0.14, { at: [0, 3.82, -0.5], color: COAL, seg: 32 });
  b.cyl(0.09, 0.09, 0.8, { at: [0, 3.94, -0.5], color: GOLD, mat: 'satin' });
  b.cyl(0.46, 0.36, 0.5, { at: [0, 4.65, -0.5], color: RED, seg: 28, mat: 'satin' });
  b.ball(0.5, { at: [0, 5.0, -0.5], color: '#C9CDD2', seg: 22, mat: 'satin' });
  b.torus(0.49, 0.05, { at: [0, 5.18, -0.5], color: GOLD, rot: [Math.PI / 2, 0, 0], mat: 'satin' });

  // Ficha gigante na lateral
  b.group([3.03, 1.95, 0.2], Math.PI / 2, () => drawChip(b, [0, 0, 0], 1.05, RED, true));
  for (let i = 0; i < 12; i++) b.ball(0.055, { at: [-2.9 + (i / 11) * 5.8, 4.5 - Math.sin((i / 11) * Math.PI) * 0.35, 2.3], color: '#FFD98A', mat: 'glow', seg: 8 });
  for (const x of [-2.95, 2.95]) b.cyl(0.03, 0.03, 0.8, { at: [x, 3.75, 2.3], color: GOLD });
}

const drawSign: Draw2D = (ctx, w, h, fonts) => {
  ctx.fillStyle = '#FFF9EC'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `700 ${h * 0.72}px ${fonts.display}`;
  ctx.fillText('PokerCat', w / 2, h * 0.52);
};
const drawPodcast: Draw2D = (ctx, w, h, fonts) => {
  ctx.fillStyle = '#FFE3A8'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `700 ${h * 0.62}px ${fonts.body}`;
  ctx.fillText('PODCAST', w / 2, h / 2, w * 0.96);
};
/** Duas cartas abertas em leque. */
const drawCards: Draw2D = (ctx, w, h, fonts) => {
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (const [side, suit, color] of [[-1, '♠', '#2F2934'], [1, '♥', '#C9364B']] as const) {
    ctx.save();
    ctx.translate(w / 2 + side * w * 0.15, h * 0.54); ctx.rotate(side * 0.18);
    ctx.fillStyle = '#FFFDF6'; ctx.fillRect(-w * 0.14, -h * 0.42, w * 0.28, h * 0.84);
    ctx.fillStyle = color;
    ctx.font = `700 ${h * 0.3}px ${fonts.body}`; ctx.fillText('A', 0, -h * 0.17);
    ctx.font = `${h * 0.34}px ${fonts.body}`; ctx.fillText(suit, 0, h * 0.17);
    ctx.restore();
  }
};
