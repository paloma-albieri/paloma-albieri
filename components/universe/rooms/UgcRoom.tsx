'use client';

import type { ReactNode } from 'react';
import { pages } from '@/lib/universe/content';
import { routes } from '@/lib/universe/navigation';
import { objectDef } from '@/lib/universe/objects';
import { AssetSlot } from '../assets/AssetSlot';
import { CanvasPlane } from '../assets/CanvasPlane';
import { Blockout } from '../assets/Model';
import { Cat, coats } from '../characters/Cat';
import { labLook } from '../characters/Humanoid';
import { Paloma, WalkingNpc } from '../characters/Npc';
import { InteractiveObject } from '../interactions/InteractiveObject';
import { Steam } from '../world/Steam';
import { drawTalkTable } from './socialModels';
import {
  drawProductBox, drawRack, drawRealLife, drawShotBoard, drawSkincare, drawSteps, drawStudioCamera, drawTechDesk, drawUgcDecor, drawUgcShell, drawVanity, drawVideoWall, videoSlots
} from './ugcModels';

const steps = drawSteps((pages.ugc.sections.find((section) => section.steps)?.steps ?? []).map((step) => step.title));

const props: [id: string, content: ReactNode][] = [
  ['penteadeira', <Blockout key="m" draw={drawVanity} />],
  ['skincare', <Blockout key="m" draw={drawSkincare} />],
  ['arara', <Blockout key="m" draw={drawRack} />],
  ['bancada-tech', <Blockout key="m" draw={drawTechDesk} />],
  ['telas-ugc', <><Blockout draw={drawVideoWall} />{videoSlots.map((draw, i) => <CanvasPlane key={i} draw={draw} size={[0.82, 1.6]} position={[-1.1 + i * 1.1, 2.38, 0.06]} resolution={280} glow />)}</>],
  ['caixa-produto', <Blockout key="m" draw={drawProductBox} />],
  ['passo-a-passo', <><Blockout draw={drawShotBoard} /><CanvasPlane draw={steps} size={[1.36, 1.36]} position={[0, 1.5, 0.125]} /></>],
  ['camera-ugc', <Blockout key="m" draw={drawStudioCamera} />],
  ['mesa-ugc', <><Blockout draw={drawTalkTable} /><Steam position={[-0.26, 0.8, 0.1]} /></>],
  ['paloma-ugc', <Paloma key="m" objectId="paloma-ugc" />],
  ['gato-ugc', <Cat key="m" coat={coats.orange} />]
];

/** Estúdio de UGC: um canto para cada área. Por enquanto só com frases; as três telas esperam os primeiros vídeos. */
export default function UgcRoom() {
  return (
    <>
      <AssetSlot id="room.ugc"><Blockout draw={drawUgcShell} seed={53} /></AssetSlot>
      <Blockout draw={drawUgcDecor} seed={31} />
      <CanvasPlane draw={drawRealLife} size={[4.6, 1.25]} position={[-6.22, 3.35, 0.9]} rotation={[0, Math.PI / 2, 0]} />
      {props.map(([id, content]) => <InteractiveObject key={id} def={objectDef('ugc', id)}>{content}</InteractiveObject>)}
      <WalkingNpc route={routes.ugcGuest} look={{ ...labLook, hair: '#7A4A2E', top: '#A8D8CB', pants: '#4E3262' }} />
    </>
  );
}
