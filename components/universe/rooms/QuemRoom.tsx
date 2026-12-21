'use client';

import type { ReactNode } from 'react';
import { routes } from '@/lib/universe/navigation';
import { objectDef } from '@/lib/universe/objects';
import { socials } from '@/lib/universe/socials';
import { AssetSlot } from '../assets/AssetSlot';
import { CanvasPlane } from '../assets/CanvasPlane';
import { Blockout } from '../assets/Model';
import { Cat, coats, type Coat } from '../characters/Cat';
import { Paloma, WalkingCat } from '../characters/Npc';
import { InteractiveObject } from '../interactions/InteractiveObject';
import { Steam } from '../world/Steam';
import { drawTower } from './inzaggiModels';
import {
  drawAddresses, drawBed, drawBoard, drawBookshelf, drawCoffeeMaker, drawCoffeeTable, drawDeskScreen, drawKeys, drawMirror, drawPhotos, drawPole,
  drawQuemDecor, drawQuemShell, drawRecordPlayer, drawSunset, drawSweets, drawWorkDesk
} from './quemModels';
import { drawEasel, drawGlobe, drawPuzzle, drawTelescope, drawToolbox } from './essenceModels';
import { phoneFrames, phoneScreens } from './socialPhones';
import { FloorLamp, Fridge, Record } from './quemProps';

const naps: { at: [number, number, number]; turn: number; coat: Coat }[] = [
  { at: [-6.2, 0.7, 0], turn: 1.2, coat: coats.cream },
  { at: [-5.2, 0.76, 4.1], turn: 0.8, coat: coats.charcoal },
  { at: [6, 2.42, -2.5], turn: 0.9, coat: coats.orange }
];

const props: [id: string, content: ReactNode][] = [
  ['geladeira', <Fridge key="m" />],
  ['cafeteira', <><Blockout draw={drawCoffeeMaker} /><Steam position={[0.02, 0.85, 0.1]} objectId="cafeteira" strength={1.3} /></>],
  ['doces', <Blockout key="m" draw={drawSweets} />],
  ['mural-frentes', <><Blockout draw={drawBoard} /><CanvasPlane draw={drawAddresses} size={[2.44, 1.64]} position={[0, 2.55, 0.08]} resolution={320} /></>],
  ['mesa-trabalho', <><Blockout draw={drawWorkDesk} /><CanvasPlane draw={drawDeskScreen} size={[1.08, 0.64]} position={[-0.15, 1.44, -0.2]} resolution={300} glow /></>],
  ['chaves', <Blockout key="m" draw={drawKeys} />],
  ['espelho', <Blockout key="m" draw={drawMirror} />],
  ['estante-livros', <Blockout key="m" draw={drawBookshelf} seed={18} />],
  ['fotos', <Blockout key="m" draw={drawPhotos} />],
  ['toca-discos', <><Blockout draw={drawRecordPlayer} /><Record position={[-0.22, 0.92, 0.02]} /></>],
  ['abajur', <FloorLamp key="m" />],
  ['pole', <Blockout key="m" draw={drawPole} />],
  ['mesa-cafe', <><Blockout draw={drawCoffeeTable} /><Steam position={[-0.3, 0.72, 0.3]} /><Steam position={[0.3, 0.72, -0.28]} /></>],
  ['cama', <Blockout key="m" draw={drawBed} />],
  ['torre-casa', <Blockout key="m" draw={drawTower} />],
  ['paloma-casa', <Paloma key="m" objectId="paloma-casa" />],
  ['gato-casa', <Cat key="m" coat={coats.orange} />],
  ['quebra-cabeca', <Blockout key="m" draw={drawPuzzle} />],
  ['ferramentas', <Blockout key="m" draw={drawToolbox} />],
  ['telescopio', <Blockout key="m" draw={drawTelescope} />],
  ['atelie', <Blockout key="m" draw={drawEasel} />],
  ['globo', <Blockout key="m" draw={drawGlobe} />],
  ...socials.map(({ id }): [string, ReactNode] => [`celular-${id}`, <><Blockout draw={phoneFrames[id]} /><CanvasPlane draw={phoneScreens[id]} size={[1.08, 1.96]} position={[0, 2.58, 0.07]} resolution={280} glow /></>])
];

/** Interior da casinha da Paloma: café quente, doces, gatos, pole e o jeito de pensar da Paloma em objetos. */
export default function QuemRoom() {
  return (
    <>
      <AssetSlot id="room.quem"><Blockout draw={drawQuemShell} seed={33} /></AssetSlot>
      <Blockout draw={drawQuemDecor} seed={14} />
      <CanvasPlane draw={drawSunset} size={[2.36, 2.36]} position={[-7.22, 2.75, -0.1]} rotation={[0, Math.PI / 2, 0]} glow />

      {props.map(([id, content]) => <InteractiveObject key={id} def={objectDef('quem', id)}>{content}</InteractiveObject>)}
      {naps.map(({ at, turn, coat }) => (
        <group key={at.join()} position={at} rotation={[0, turn, 0]}><AssetSlot id="character.cat"><Cat coat={coat} sleep /></AssetSlot></group>
      ))}
      <WalkingCat route={routes.homeCat} coat={coats.charcoal} />
    </>
  );
}
