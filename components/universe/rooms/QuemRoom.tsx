'use client';

import type { ReactNode } from 'react';
import { objectDef } from '@/lib/universe/objects';
import { homeSocials } from '@/lib/universe/socials';
import { AssetSlot } from '../assets/AssetSlot';
import { CanvasPlane } from '../assets/CanvasPlane';
import { Blockout } from '../assets/Model';
import { brandImages, ImagePlane } from '../assets/ImagePlane';
import { coats } from '../characters/Cat';
import { Paloma } from '../characters/Npc';
import { InteractiveObject } from '../interactions/InteractiveObject';
import { Steam } from '../world/Steam';
import { drawHomeTower } from './inzaggiModels';
import {
  drawAddresses, drawBed, drawBoard, drawBookshelf, drawBowls, drawCatCave, drawCoffeeMaker, drawCoffeeTable, drawDeskScreen, drawMirror, drawPhotos, drawPole,
  catsFrame, drawCatsFrame, drawPortraitFrame, drawQuemDecor, portraitFrame, drawQuemShell, drawRecordPlayer, drawSuitcase, drawSunset, drawSweets, drawWorkDesk, photoWall
} from './quemModels';
import { drawEasel, drawGlobe, drawPuzzle, drawTelescope, drawToolbox } from './essenceModels';
import { phoneFrames, phoneScreens } from './socialPhones';
import { FloorLamp, Fridge, Record } from './quemProps';
import { GlowDimmer, Groove, HomeCat, MusicNotes, NightSparkles, NightWindow, Pendant, PopIn } from './homeLife';

const props: [id: string, content: ReactNode][] = [
  ['geladeira', <Fridge key="m" />],
  ['cafeteira', <><Blockout draw={drawCoffeeMaker} /><Steam position={[0.02, 0.85, 0.1]} objectId="cafeteira" strength={1.3} /></>],
  ['doces', <Blockout key="m" draw={drawSweets} />],
  ['mural-frentes', <><Blockout draw={drawBoard} /><CanvasPlane draw={drawAddresses} size={[2.44, 1.64]} position={[0, 2.55, 0.08]} resolution={320} /></>],
  ['mesa-trabalho', <><Blockout draw={drawWorkDesk} /><CanvasPlane draw={drawDeskScreen} size={[1.08, 0.64]} position={[-0.15, 1.44, -0.2]} resolution={300} glow /></>],
  ['espelho', <Blockout key="m" draw={drawMirror} />],
  ['estante-livros', <Blockout key="m" draw={drawBookshelf} seed={18} />],
  ['fotos', <><Blockout draw={drawPhotos} />{photoWall.map(({ image, x, y, w }) => <ImagePlane key={image} image={image} width={w} position={[x, y - w / brandImages[image].ratio / 2, 0.04]} />)}</>],
  ['retrato-sobre-mim', <><Blockout draw={drawPortraitFrame} /><ImagePlane image={portraitFrame.image} width={portraitFrame.w} position={[0, portraitFrame.top - portraitFrame.w / brandImages[portraitFrame.image].ratio / 2, 0.08]} /></>],
  ['quadro-gatos', <><Blockout draw={drawCatsFrame} /><ImagePlane image={catsFrame.image} width={catsFrame.w} position={[0, catsFrame.top - catsFrame.w / brandImages[catsFrame.image].ratio / 2, 0.08]} /></>],
  ['mala', <Blockout key="m" draw={drawSuitcase} />],
  ['gato-oruin', <><Blockout draw={drawCatCave} /><group position={[0, 0.3, 0.42]}>
    <HomeCat coat={coats.oruin} sleep origin={[5.5, 0, 5]} turn={0.6} home={[5.74, 0.3, 5.35]} path={[[4.4, 0, 3.6], [2.3, 0, 3.15]]} />
  </group></>],
  ['gato-maron', <HomeCat key="m" coat={coats.maron} sleep scale={1.2} origin={[-5, 0.86, 4.3]} turn={0.8} home={[-5, 0.86, 4.3]} path={[[-3.9, 0, 3.05], [0.5, 0, 3.15]]} />],
  ['toca-discos', <><Blockout draw={drawRecordPlayer} /><Record position={[-0.22, 0.92, 0.02]} /><MusicNotes position={[-0.22, 0.9, 0]} /></>],
  ['abajur', <FloorLamp key="m" />],
  ['pole', <Blockout key="m" draw={drawPole} />],
  ['mesa-cafe', <><Blockout draw={drawCoffeeTable} /><Steam position={[-0.3, 0.72, 0.3]} /><Steam position={[0.3, 0.72, -0.28]} /></>],
  ['cama', <Blockout key="m" draw={drawBed} />],
  ['torre-casa', <Blockout key="m" draw={drawHomeTower} />],
  ['paloma-casa', <Groove key="m"><Paloma objectId="paloma-casa" /></Groove>],
  ['gato-casa', <><HomeCat coat={coats.kukki} scale={1.2} origin={[1.2, 0, 4.6]} turn={0.4} home={[1.2, 0, 4.6]} path={[[1.4, 0, 3.4]]} /><group position={[0.1, 0, 0.98]}><Blockout draw={drawBowls} /></group></>],
  ['quebra-cabeca', <Blockout key="m" draw={drawPuzzle} />],
  ['ferramentas', <Blockout key="m" draw={drawToolbox} />],
  ['telescopio', <Blockout key="m" draw={drawTelescope} />],
  ['atelie', <Blockout key="m" draw={drawEasel} />],
  ['globo', <Blockout key="m" draw={drawGlobe} />],
  ...homeSocials.map(({ id }): [string, ReactNode] => [`celular-${id}`, <><Blockout draw={phoneFrames[id]} /><CanvasPlane draw={phoneScreens[id]} size={[1.08, 1.96]} position={[0, 2.58, 0.07]} resolution={280} glow /></>])
];

/** Luminárias pendentes: cozinha, escritório, sala e canto dos gatos. */
const lamps: [number, number, number][] = [[-3.6, 3.05, -4.2], [2.3, 3.05, -3.7], [-2.5, 3.05, 1.1], [2.9, 3.05, 3.4]];

/** Interior da casinha da Paloma: café quente, doces, gatos, pole e o jeito de pensar da Paloma em objetos. */
export default function QuemRoom() {
  return (
    <>
      <AssetSlot id="room.quem"><Blockout draw={drawQuemShell} seed={33} /></AssetSlot>
      <Blockout draw={drawQuemDecor} seed={14} />
      <CanvasPlane draw={drawSunset} size={[2.36, 2.36]} position={[-7.22, 2.75, -0.1]} rotation={[0, Math.PI / 2, 0]} glow />
      <NightWindow size={[2.36, 2.36]} position={[-7.2, 2.75, -0.1]} rotation={[0, Math.PI / 2, 0]} />
      {lamps.map((at) => <Pendant key={at.join()} position={at} />)}
      <NightSparkles />
      <GlowDimmer />

      {props.map(([id, content]) => {
        const def = objectDef('quem', id);
        return <InteractiveObject key={id} def={def}><PopIn at={def.position}>{content}</PopIn></InteractiveObject>;
      })}
    </>
  );
}
