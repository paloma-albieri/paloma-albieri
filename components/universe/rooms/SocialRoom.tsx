'use client';

import type { ReactNode } from 'react';
import { routes } from '@/lib/universe/navigation';
import { objectDef } from '@/lib/universe/objects';
import { AssetSlot } from '../assets/AssetSlot';
import { CanvasPlane } from '../assets/CanvasPlane';
import { Blockout } from '../assets/Model';
import { coats } from '../characters/Cat';
import { labLook } from '../characters/Humanoid';
import { Paloma, WalkingNpc } from '../characters/Npc';
import { InteractiveObject } from '../interactions/InteractiveObject';
import { Steam } from '../world/Steam';
import {
  drawBasket, drawCalendar, drawChart, drawChartFrame, drawDaySky, drawManifesto, drawProfileMirror, drawSocialDecor, drawSocialShell, drawTalkTable, drawWindowFrame
} from './socialModels';
import { GlowDimmer, Groove, HomeCat, MusicNotes, NightSparkles, NightWindow, Pendant, PopIn } from './homeLife';
import { Clapper, Compass, RingLight, Speaker } from './socialProps';

const props: [id: string, content: ReactNode][] = [
  ['cesto-posts', <Blockout key="m" draw={drawBasket} />],
  ['espelho-perfil', <Blockout key="m" draw={drawProfileMirror} />],
  ['bussola', <Compass key="m" />],
  ['calendario', <Blockout key="m" draw={drawCalendar} />],
  ['claquete', <Clapper key="m" />],
  ['grafico', <><Blockout draw={drawChartFrame} /><CanvasPlane draw={drawChart} size={[2.5, 1.5]} position={[0, 2.6, 0.07]} glow /></>],
  ['ring-light', <RingLight key="m" />],
  ['caixa-som', <><Speaker /><MusicNotes position={[0, 1.1, 0.1]} /></>],
  ['mesa-social', <><Blockout draw={drawTalkTable} /><Steam position={[-0.26, 0.8, 0.1]} /></>],
  ['paloma-social', <Groove key="m"><Paloma objectId="paloma-social" /></Groove>],
  ['gato-social', <HomeCat key="m" coat={coats.maron} origin={[1.7, 0, 3.5]} turn={0.4} home={[1.7, 0, 3.5]} path={[[1.9, 0, 1.2], [1.5, 0, -1.1]]} />]
];

/** Luminárias pendentes: planejamento, gravação e conversa. */
const lamps: [number, number, number][] = [[-1.9, 3.05, -2.9], [3.6, 3.05, -1.4], [0.4, 3.05, 0.9]];

/** Estúdio de Social Media: cada objeto responde, em palavras simples, a uma dúvida de quem contrata. */
export default function SocialRoom() {
  return (
    <>
      <AssetSlot id="room.social"><Blockout draw={drawSocialShell} seed={47} /></AssetSlot>
      <Blockout draw={drawSocialDecor} seed={19} />
      <CanvasPlane draw={drawManifesto} size={[4.6, 2.1]} position={[-6.22, 2.7, 1.3]} rotation={[0, Math.PI / 2, 0]} />
      <CanvasPlane draw={drawDaySky} size={[1.7, 1.7]} position={[-6.23, 3, -2.75]} rotation={[0, Math.PI / 2, 0]} glow />
      <NightWindow size={[1.7, 1.7]} position={[-6.21, 3, -2.75]} rotation={[0, Math.PI / 2, 0]} />
      <group position={[-6.18, 3, -2.75]} rotation={[0, Math.PI / 2, 0]}><Blockout draw={drawWindowFrame} /></group>
      {lamps.map((at) => <Pendant key={at.join()} position={at} />)}
      <NightSparkles />
      <GlowDimmer />
      {props.map(([id, content]) => {
        const def = objectDef('social', id);
        return <InteractiveObject key={id} def={def}><PopIn at={def.position} scene="social">{content}</PopIn></InteractiveObject>;
      })}
      <WalkingNpc route={routes.socialTeam} look={{ ...labLook, top: '#EE97A8', pants: '#5C2030' }} />
    </>
  );
}
