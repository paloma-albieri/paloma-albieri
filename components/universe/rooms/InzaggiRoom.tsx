'use client';

import { routes } from '@/lib/universe/navigation';
import { objectDef } from '@/lib/universe/objects';
import { AssetSlot } from '../assets/AssetSlot';
import { CanvasPlane } from '../assets/CanvasPlane';
import { ImagePlane } from '../assets/ImagePlane';
import { Blockout } from '../assets/Model';
import type { PartBuilder } from '../assets/PartBuilder';
import { Cat, coats, type Coat } from '../characters/Cat';
import { visitorLook } from '../characters/Humanoid';
import { Paloma, WalkingCat, WalkingNpc } from '../characters/Npc';
import { InteractiveObject } from '../interactions/InteractiveObject';
import {
  drawBackpack, drawCounter, drawDaySky, drawFeeder, drawInzaggiDecor, drawInzaggiShell, drawPawBed, drawSleepingBag, drawTower, drawToy
} from './inzaggiModels';

const products: [id: string, draw: (b: PartBuilder) => void][] = [
  ['torre-gatos', drawTower], ['mochila-gatos', drawBackpack], ['comedouro-gatos', drawFeeder],
  ['cama-patinha', drawPawBed], ['brinquedo-gatos', drawToy], ['saco-dormir', drawSleepingBag]
];

/** Gatos que dormem pela loja. Ficam fora dos objetos para sobreviver à troca pelos GLB. */
const naps: { at: [number, number, number]; turn: number; coat: Coat }[] = [
  { at: [-4.6, 2.42, -3.5], turn: 0.9, coat: coats.charcoal },
  { at: [2.9, 0.3, 2.36], turn: 0.7, coat: coats.orange },
  { at: [-0.35, 3.29, -4.18], turn: 1.4, coat: coats.cream }
];

/** Interior da INZAGGI Store, o mundo dos gatinhos. */
export default function InzaggiRoom() {
  return (
    <>
      <AssetSlot id="room.inzaggi"><Blockout draw={drawInzaggiShell} seed={41} /></AssetSlot>
      <Blockout draw={drawInzaggiDecor} seed={6} />
      <CanvasPlane draw={drawDaySky} size={[3.1, 1.95]} position={[-5.47, 2.5, 1]} rotation={[0, Math.PI / 2, 0]} glow />
      <ImagePlane image="inzaggi" width={2.8} position={[3.5, 3, -4.36]} />

      {products.map(([id, draw]) => <InteractiveObject key={id} def={objectDef('inzaggi', id)}><Blockout draw={draw} /></InteractiveObject>)}
      <InteractiveObject def={objectDef('inzaggi', 'balcao-loja')}><Blockout draw={drawCounter} /></InteractiveObject>
      <InteractiveObject def={objectDef('inzaggi', 'paloma-loja')}><Paloma objectId="paloma-loja" /></InteractiveObject>
      <InteractiveObject def={objectDef('inzaggi', 'gato-loja')}><Cat coat={coats.cream} /></InteractiveObject>

      {naps.map(({ at, turn, coat }) => (
        <group key={at.join()} position={at} rotation={[0, turn, 0]}><AssetSlot id="character.cat"><Cat coat={coat} sleep /></AssetSlot></group>
      ))}
      <WalkingCat route={routes.shopCat} coat={coats.charcoal} />
      <WalkingNpc route={routes.shopVisitor} look={visitorLook} />
    </>
  );
}
