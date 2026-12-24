'use client';

import { useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';
import { Blockout } from '../assets/Model';
import type { PartBuilder } from '../assets/PartBuilder';
import { useUniverse } from '../state/store';
import type { CharacterState } from './poses';

/** `striped` = todo rajado; `white` = focinho, peito e patas brancos. */
export interface Coat { fur: string; belly: string; patch: string; striped?: boolean; white?: boolean; grumpy?: boolean }
/** Os três gatos da Paloma, com a pelagem das fotos. */
export const coats = {
  kukki: { fur: '#E5A05A', belly: '#FFF9EF', patch: '#CC7F3A', striped: true, white: true },
  oruin: { fur: '#8B7355', belly: '#B0946E', patch: '#362B24', striped: true, grumpy: true },
  maron: { fur: '#7E6B57', belly: '#FFFBF4', patch: '#33291F', striped: true, white: true }
} satisfies Record<string, Coat>;

const paws: [number, number][] = [[-0.1, 0.18], [0.1, 0.18], [-0.1, -0.2], [0.1, -0.2]];

/** BLOCKOUT articulado. sleep = deitado, com respiração lenta. */
export function Cat({ coat, state, sleep = false }: { coat: Coat; state?: MutableRefObject<CharacterState>; sleep?: boolean }) {
  const body = useRef<Group>(null);
  const tail = useRef<Group>(null);
  const legs = useRef<(Group | null)[]>([]);
  const reduced = useUniverse((s) => s.reducedMotion);
  const parts = useMemo(() => drawings(coat), [coat]);

  useFrame(({ clock }) => {
    const t = reduced ? 0 : clock.elapsedTime;
    const walking = state?.current === 'walk';
    if (body.current) {
      body.current.position.y = (sleep ? 0 : 0.2) + (walking ? Math.abs(Math.sin(t * 9)) * 0.025 : 0);
      body.current.scale.y = 1 + Math.sin(t * (sleep ? 1.4 : 2)) * 0.018;
    }
    if (tail.current && !sleep) tail.current.rotation.z = Math.sin(t * (walking ? 4 : 1.6)) * 0.35;
    legs.current.forEach((leg, i) => {
      if (leg) leg.rotation.x = walking ? Math.sin(t * 9 + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.55 : 0;
    });
  });

  return (
    <group>
      <group ref={body}>
        <Blockout draw={parts.body} />
        <group ref={tail} position={[0, 0.2, -0.3]}><Blockout draw={sleep ? parts.tailCurled : parts.tail} /></group>
      </group>
      {!sleep && paws.map(([x, z], i) => (
        <group key={i} position={[x, 0.24, z]} ref={(node) => { legs.current[i] = node; }}><Blockout draw={parts.leg} /></group>
      ))}
    </group>
  );
}

function drawings({ fur, belly, patch, striped, white, grumpy }: Coat) {
  return {
    body(b: PartBuilder) {
      b.ball(0.22, { at: [0, 0, 0], color: fur, scale: [0.92, 0.86, 1.6], seg: 20 });
      b.ball(0.17, { at: [0, 0, 0.17], color: belly, scale: [0.9, 0.85, 1.1] });
      if (striped) {
        for (const z of [-0.24, -0.15, -0.06, 0.03, 0.12]) {
          const k = Math.sqrt(1 - (z / 0.355) ** 2);
          b.torus(0.196, 0.013, { at: [0, 0.19, z], color: patch, arc: Math.PI, scale: [k * 1.03, k * 0.98, 1] });
        }
        for (const x of [-0.055, 0, 0.055]) b.box([0.018, 0.02, 0.13], { at: [x, 0.565 - Math.abs(x) * 0.25, 0.36], color: patch, rot: [0.25, 0, 0], r: 0.008 });
        for (const side of [-1, 1]) for (const y of [0.32, 0.375]) b.box([0.012, 0.016, 0.1], { at: [side * 0.21, y, 0.4], color: patch, rot: [0, side * -0.35, 0], r: 0.005 });
      }
      if (white) {
        b.ball(0.14, { at: [0, 0.09, 0.27], color: belly, scale: [0.95, 1.05, 0.8] });
        for (const [y, z, r] of [[0.36, 0.545, 0.034], [0.4, 0.535, 0.03], [0.44, 0.516, 0.026], [0.475, 0.49, 0.022], [0.505, 0.462, 0.017]]) b.ball(r, { at: [0, y - r, z - 0.01], color: belly, seg: 10 });
      }
      b.ball(0.2, { at: [0, 0.2, 0.36], color: fur, scale: [1.1, 0.95, 0.95], seg: 20 });
      b.ball(0.09, { at: [0, 0.25, 0.51], color: belly, scale: [1.15, 0.7, 0.7] });
      b.ball(0.02, { at: [0, 0.335, 0.575], color: '#D9707A' });
      for (const side of [-1, 1]) {
        b.cyl(0, 0.085, 0.15, { at: [side * 0.13, 0.52, 0.34], color: fur, seg: 4, rot: [0, 0, -side * 0.22] });
        b.cyl(0, 0.045, 0.09, { at: [side * 0.13, 0.53, 0.37], color: '#EFA6A6', seg: 4, rot: [0, 0, -side * 0.22] });
        b.ball(0.034, { at: [side * 0.085, 0.36, 0.52], color: '#C99A3C', scale: [0.95, 1.15, 0.6], mat: 'satin' });
        b.ball(0.024, { at: [side * 0.085, 0.366, 0.534], color: '#1B1512', scale: [0.9, 1.3, 0.6], mat: 'satin' });
        // Cara de poucos amigos: pálpebra caída para o meio
        if (grumpy) b.box([0.092, 0.04, 0.05], { at: [side * 0.085, 0.402, 0.525], color: patch, rot: [0.2, side * 0.3, side * 0.42], r: 0.012 });
      }
    },
    tail(b: PartBuilder) {
      for (let i = 0; i < 7; i++) b.ball(0.055 - i * 0.003, { at: [0, i * 0.075, -0.06 - Math.sin(i / 2.2) * 0.12], color: i > 4 ? patch : fur });
    },
    tailCurled(b: PartBuilder) {
      for (let i = 0; i < 8; i++) {
        const angle = -Math.PI / 2 + i * 0.24;
        b.ball(0.055, { at: [Math.cos(angle) * 0.3, -0.19, Math.sin(angle) * 0.32 + 0.3], color: i > 5 ? patch : fur });
      }
    },
    leg(b: PartBuilder) { b.box([0.085, 0.24, 0.095], { at: [0, -0.24, 0], color: white ? belly : fur, r: 0.04 }); }
  };
}
