'use client';

import { useEffect, useRef } from 'react';
import type { Route } from '@/lib/universe/navigation';
import { AssetSlot } from '../assets/AssetSlot';
import { WaypointWalker } from '../navigation/WaypointWalker';
import { useUniverse } from '../state/store';
import { Cat, type Coat } from './Cat';
import { Humanoid, palomaLook, type Look } from './Humanoid';
import type { CharacterState } from './poses';

export function WalkingNpc({ route, look }: { route: Route; look: Look }) {
  const state = useRef<CharacterState>('idle');
  return <WaypointWalker route={route} state={state}><AssetSlot id="character.npc"><Humanoid look={look} state={state} /></AssetSlot></WaypointWalker>;
}

export function WalkingCat({ route, coat }: { route: Route; coat: Coat }) {
  const state = useRef<CharacterState>('idle');
  return <WaypointWalker route={route} state={state}><AssetSlot id="character.cat"><Cat coat={coat} state={state} /></AssetSlot></WaypointWalker>;
}

/** A Paloma fica no estúdio e acena quando o visitante diz oi. */
export function Paloma({ objectId }: { objectId: string }) {
  const state = useRef<CharacterState>('idle');
  const waving = useUniverse((s) => s.egg?.objectId === objectId);
  useEffect(() => { state.current = waving ? 'wave' : 'idle'; }, [waving]);
  return <Humanoid look={palomaLook} state={state} />;
}
