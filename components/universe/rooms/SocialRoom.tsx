'use client';

import type { ReactNode } from 'react';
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
import {
  drawBasket, drawCalendar, drawChart, drawChartFrame, drawClapper, drawCompass, drawManifesto, drawProfileMirror, drawRingLight, drawSocialDecor, drawSocialShell, drawTalkTable
} from './socialModels';

const props: [id: string, content: ReactNode][] = [
  ['cesto-posts', <Blockout key="m" draw={drawBasket} />],
  ['espelho-perfil', <Blockout key="m" draw={drawProfileMirror} />],
  ['bussola', <Blockout key="m" draw={drawCompass} />],
  ['calendario', <Blockout key="m" draw={drawCalendar} />],
  ['claquete', <Blockout key="m" draw={drawClapper} />],
  ['grafico', <><Blockout draw={drawChartFrame} /><CanvasPlane draw={drawChart} size={[2.5, 1.5]} position={[0, 2.6, 0.07]} glow /></>],
  ['ring-light', <Blockout key="m" draw={drawRingLight} />],
  ['mesa-social', <><Blockout draw={drawTalkTable} /><Steam position={[-0.26, 0.8, 0.1]} /></>],
  ['paloma-social', <Paloma key="m" objectId="paloma-social" />],
  ['gato-social', <Cat key="m" coat={coats.maron} />]
];

/** Estúdio de Social Media: cada objeto responde, em palavras simples, a uma dúvida de quem contrata. */
export default function SocialRoom() {
  return (
    <>
      <AssetSlot id="room.social"><Blockout draw={drawSocialShell} seed={47} /></AssetSlot>
      <Blockout draw={drawSocialDecor} seed={19} />
      <CanvasPlane draw={drawManifesto} size={[4.6, 2.1]} position={[-6.22, 2.7, 1.3]} rotation={[0, Math.PI / 2, 0]} />
      {props.map(([id, content]) => <InteractiveObject key={id} def={objectDef('social', id)}>{content}</InteractiveObject>)}
      <WalkingNpc route={routes.socialTeam} look={{ ...labLook, top: '#EE97A8', pants: '#5C2030' }} />
    </>
  );
}
