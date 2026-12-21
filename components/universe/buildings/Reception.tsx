'use client';

import { useEffect, useRef } from 'react';
import { AssetSlot } from '../assets/AssetSlot';
import { CanvasPlane, type Draw2D } from '../assets/CanvasPlane';
import { Blockout } from '../assets/Model';
import type { PartBuilder } from '../assets/PartBuilder';
import { conciergeLook, Humanoid } from '../characters/Humanoid';
import type { CharacterState } from '../characters/poses';
import { useUniverse } from '../state/store';

const WINE = '#7A1226';
const CREAM = '#F3ECDF';
const WOOD = '#B98253';

/** BLOCKOUT da recepção: pavilhão aberto, sem interior. Frente voltada para +z. */
export function Reception() {
  return (
    <>
      <Blockout draw={drawPavilion} seed={17} />
      <CanvasPlane draw={drawSign} size={[2.9, 0.5]} position={[0, 2.99, 0.79]} />
    </>
  );
}

/** Atendente atrás do balcão. Fica fora do prédio para sobreviver à troca pelo GLB. */
export function ConciergeNpc() {
  const state = useRef<CharacterState>('idle');
  const talking = useUniverse((s) => s.panel === 'concierge' || s.hovered === 'recepcao');
  useEffect(() => { state.current = talking ? 'wave' : 'idle'; }, [talking]);
  return <AssetSlot id="character.npc"><Humanoid look={conciergeLook} state={state} /></AssetSlot>;
}

function drawPavilion(b: PartBuilder) {
  b.box([3.9, 0.16, 2.4], { at: [0, 0, 0], color: '#DDD2BD', r: 0.05 });
  for (let i = 0; i < 9; i++) b.box([0.4, 0.03, 2.1], { at: [-1.64 + i * 0.41, 0.15, 0], color: '#D9B48A', vary: 0.1 });
  for (const x of [-1.75, 1.75]) for (const z of [-0.95, 0.62]) b.box([0.14, 2.65, 0.14], { at: [x, 0.15, z], color: WINE, r: 0.03 });

  // Fundo com escaninhos de chaves
  b.box([3.4, 1.7, 0.1], { at: [0, 0.15, -1], color: WOOD, r: 0.03 });
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 7; i++) {
      const x = -1.32 + i * 0.44;
      b.box([0.38, 0.34, 0.04], { at: [x, 0.62 + row * 0.4, -0.94], color: '#8A5A36' });
      if ((i + row) % 3) b.ball(0.045, { at: [x, 0.76 + row * 0.4, -0.9], color: '#E8CF9A', mat: 'satin', seg: 8 });
    }
  }

  // Balcão, campainha, livro de visitas e flores
  b.box([2.9, 0.88, 0.6], { at: [0, 0.16, 0.42], color: WINE, r: 0.05 });
  for (let i = 0; i < 13; i++) b.box([0.12, 0.72, 0.03], { at: [-1.32 + i * 0.22, 0.22, 0.73], color: '#94283A', r: 0.01 });
  b.box([3.1, 0.09, 0.76], { at: [0, 1.04, 0.42], color: CREAM, r: 0.03 });
  b.cyl(0.13, 0.15, 0.03, { at: [0.45, 1.13, 0.55], color: '#4A3517' });
  b.ball(0.11, { at: [0.45, 1.13, 0.55], color: '#E8CF9A', scale: [1, 0.8, 1], mat: 'satin' });
  for (const side of [-1, 1]) b.box([0.3, 0.03, 0.4], { at: [-0.5 + side * 0.15, 1.13, 0.48], color: '#FAF6EC', rot: [0, 0, side * 0.08] });
  b.cyl(0.09, 0.07, 0.2, { at: [1.18, 1.13, 0.4], color: '#9CC1D4' });
  for (let i = 0; i < 5; i++) {
    b.ball(0.07, { at: [1.18 + Math.cos(i * 1.3) * 0.1, 1.36 + (i % 2) * 0.08, 0.4 + Math.sin(i * 1.3) * 0.1], color: i % 2 ? '#EFA3B3' : '#F2C230', seg: 8 });
  }

  // Testeira, cobertura listrada, luminárias e vasos
  b.box([3.9, 0.56, 0.12], { at: [0, 2.7, 0.7], color: WINE, r: 0.04 });
  for (let i = 0; i < 13; i++) b.box([0.31, 0.08, 2.1], { at: [-1.86 + i * 0.31, 3.24, -0.28], color: i % 2 ? CREAM : '#E2856E', rot: [0.12, 0, 0] });
  b.ball(0.16, { at: [0, 3.42, -0.3], color: '#E8CF9A', mat: 'satin' });
  for (const x of [-1.3, 1.3]) b.ball(0.1, { at: [x, 2.5, 0.35], color: '#FFE3A8', mat: 'glow' });
  for (const x of [-1.75, 1.75]) {
    b.cyl(0.24, 0.18, 0.4, { at: [x, 0.1, 1.02], color: CREAM });
    b.foliage(0.34, { at: [x, 0.4, 1.02], color: '#5F8F5A', blobs: 5 });
  }
}

/** Painel do diagnóstico, ao lado da recepção. */
export function DiagnosticBoard() {
  return (
    <>
      <Blockout draw={drawBoard} />
      <CanvasPlane draw={drawMap} size={[1.34, 0.9]} position={[0, 1.245, 0.056]} />
    </>
  );
}

function drawBoard(b: PartBuilder) {
  for (const x of [-0.6, 0.6]) b.cyl(0.05, 0.06, 1.75, { at: [x, 0, 0], color: '#8A5A36', seg: 8 });
  b.box([1.5, 1.05, 0.1], { at: [0, 0.72, 0], color: WOOD, r: 0.03 });
  b.box([1.7, 0.09, 0.4], { at: [0, 1.8, 0], color: WINE, rot: [0.2, 0, 0], r: 0.02 });
}

const drawSign: Draw2D = (ctx, w, h, fonts) => {
  ctx.fillStyle = '#FAF6EC';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 ${h * 0.78}px ${fonts.display}`;
  ctx.fillText('Recepção', w / 2, h * 0.53);
};

const stops: [color: string, x: number, y: number][] = [['#0E4A3C', 0.14, 0.74], ['#D98B3A', 0.48, 0.58], ['#7A1226', 0.82, 0.28]];
const drawMap: Draw2D = (ctx, w, h) => {
  ctx.fillStyle = '#FAF6EC';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = WINE;
  ctx.lineWidth = w * 0.018;
  ctx.setLineDash([w * 0.03, w * 0.022]);
  ctx.beginPath();
  ctx.moveTo(w * 0.14, h * 0.74);
  ctx.bezierCurveTo(w * 0.35, h * 0.1, w * 0.5, h * 1.05, w * 0.82, h * 0.28);
  ctx.stroke();
  ctx.setLineDash([]);
  for (const [color, x, y] of stops) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(w * x, h * y, w * 0.055, 0, Math.PI * 2);
    ctx.fill();
  }
};
