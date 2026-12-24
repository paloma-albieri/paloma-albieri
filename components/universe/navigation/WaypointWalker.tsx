'use client';

import { useRef, type MutableRefObject, type ReactNode } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';
import { createWalker, stepWalker, type Route, type Walker } from '@/lib/universe/navigation';
import type { CharacterState } from '../characters/poses';
import { useUniverse } from '../state/store';

/** Move o personagem pela rota e informa o estado de animação pela ref. */
export function WaypointWalker({ route, state, children }: {
  route: Route; state: MutableRefObject<CharacterState>; children: ReactNode;
}) {
  const group = useRef<Group>(null);
  const walker = useRef<Walker | null>(null);
  const reduced = useUniverse((s) => s.reducedMotion);
  useFrame((_, delta) => {
    if (!group.current) return;
    walker.current ??= createWalker(route);
    if (!reduced) stepWalker(walker.current, route, Math.min(delta, 0.1));
    const { x, z, heading, moving } = walker.current;
    group.current.position.set(x, 0, z);
    group.current.rotation.y = heading;
    state.current = moving && !reduced ? 'walk' : 'idle';
  });
  return <group ref={group} name={`npc-${route.id}`}>{children}</group>;
}
