'use client';

import type { ReactNode } from 'react';
import { routes } from '@/lib/universe/navigation';
import { objectDef } from '@/lib/universe/objects';
import { AssetSlot } from '../assets/AssetSlot';
import { CanvasPlane } from '../assets/CanvasPlane';
import { ImagePlane } from '../assets/ImagePlane';
import { Blockout } from '../assets/Model';
import { Cat, coats } from '../characters/Cat';
import { labLook } from '../characters/Humanoid';
import { WalkingNpc } from '../characters/Npc';
import { InteractiveObject } from '../interactions/InteractiveObject';
import { Steam } from '../world/Steam';
import {
  drawChannelScreen, drawChipStack, drawCover, drawGuide, drawHostCat, drawLesson, drawLessonBoard, drawOnAir, drawPodcastDesk,
  drawPokerDecor, drawPokerShell, drawPokerTable, drawReviewShelf, drawStickerBoard, drawStickers
} from './pokerModels';

const props: [id: string, content: ReactNode][] = [
  ['tela-canal', <><Blockout draw={drawChannelScreen} /><ImagePlane image="allIn" width={3.3} position={[0, 2.65, 0.07]} crop={[0.01, 1.9 / 3.3]} /></>],
  ['lousa', <><Blockout draw={drawLessonBoard} /><CanvasPlane draw={drawLesson} size={[2.5, 1.7]} position={[0, 2.6, 0.06]} /></>],
  ['stickers', <><Blockout draw={drawStickerBoard} /><CanvasPlane draw={drawStickers} size={[1.9, 1.8]} position={[0, 2.6, 0.06]} /></>],
  ['guia-basico', <><Blockout draw={drawGuide} /><CanvasPlane draw={drawCover} size={[0.8, 1.17]} position={[0.05, 1.18, 0.135]} resolution={320} /></>],
  ['podcast', <><Blockout draw={drawPodcastDesk} /><Steam position={[-0.36, 0.85, 0.3]} /></>],
  ['pokercat', <Blockout key="m" draw={drawHostCat} />],
  ['mesa-poker', <Blockout key="m" draw={drawPokerTable} />],
  ['reviews', <Blockout key="m" draw={drawReviewShelf} />],
  ['fichas', <Blockout key="m" draw={drawChipStack} />]
];

/** Estúdio do PokerCat: podcast, aulas, reviews e a futura lojinha de produtos digitais. */
export default function PokerCatRoom() {
  return (
    <>
      <AssetSlot id="room.pokercat"><Blockout draw={drawPokerShell} seed={61} /></AssetSlot>
      <Blockout draw={drawPokerDecor} seed={23} />
      <CanvasPlane draw={drawOnAir} size={[1.5, 0.5]} position={[-6.2, 3.65, 2.8]} rotation={[0, Math.PI / 2, 0]} glow />
      {props.map(([id, content]) => <InteractiveObject key={id} def={objectDef('pokercat', id)}>{content}</InteractiveObject>)}
      <group position={[3.95, 1.02, 1.75]} rotation={[0, 0.9, 0]}><AssetSlot id="character.cat"><Cat coat={coats.orange} sleep /></AssetSlot></group>
      <WalkingNpc route={routes.pokerGuest} look={{ ...labLook, top: '#D9A441', pants: '#2F2934' }} />
    </>
  );
}
