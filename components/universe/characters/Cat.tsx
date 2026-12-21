'use client';

import { useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';
import { Blockout } from '../assets/Model';
import type { PartBuilder } from '../assets/PartBuilder';
import { useUniverse } from '../state/store';
import type { CharacterState } from './poses';

export interface Coat { fur: string; belly: string; patch: string }
export const coats = {
  orange: { fur: '#E8984C', belly: '#FBE9D0', patch: '#C97430' },
  charcoal: { fur: '#4A4648', belly: '#F3ECDF', patch: '#343133' },
  cream: { fur: '#F0DDBE', belly: '#FFF8EA', patch: '#C99A66' }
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

function drawings({ fur, belly, patch }: Coat) {
  return {
    body(b: PartBuilder) {
      b.ball(0.22, { at: [0, 0, 0], color: fur, scale: [0.92, 0.86, 1.6], seg: 20 });
      b.ball(0.17, { at: [0, 0, 0.17], color: belly, scale: [0.9, 0.85, 1.1] });
      b.box([0.3, 0.05, 0.1], { at: [0, 0.34, -0.05], color: patch, r: 0.024 });
      b.box([0.26, 0.05, 0.08], { at: [0, 0.32, -0.2], color: patch, r: 0.024 });
      b.ball(0.2, { at: [0, 0.2, 0.36], color: fur, scale: [1.1, 0.95, 0.95], seg: 20 });
      b.ball(0.09, { at: [0, 0.25, 0.51], color: belly, scale: [1.15, 0.7, 0.7] });
      b.ball(0.02, { at: [0, 0.335, 0.575], color: '#D9707A' });
      for (const side of [-1, 1]) {
        b.cyl(0, 0.085, 0.15, { at: [side * 0.13, 0.52, 0.34], color: fur, seg: 4, rot: [0, 0, -side * 0.22] });
        b.cyl(0, 0.045, 0.09, { at: [side * 0.13, 0.53, 0.37], color: '#EFA6A6', seg: 4, rot: [0, 0, -side * 0.22] });
        b.ball(0.026, { at: [side * 0.085, 0.37, 0.53], color: '#231B18', scale: [0.9, 1.3, 0.6], mat: 'satin' });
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
    leg(b: PartBuilder) { b.box([0.085, 0.24, 0.095], { at: [0, -0.24, 0], color: belly, r: 0.04 }); }
  };
}
