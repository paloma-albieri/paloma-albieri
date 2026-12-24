'use client';

import type { PartBuilder } from '../assets/PartBuilder';
import { routes } from '@/lib/universe/navigation';
import { objectDef } from '@/lib/universe/objects';
import { AssetSlot } from '../assets/AssetSlot';
import { CanvasPlane } from '../assets/CanvasPlane';
import { ImagePlane } from '../assets/ImagePlane';
import { Blockout } from '../assets/Model';
import { visitorLook } from '../characters/Humanoid';
import { Paloma, WalkingNpc } from '../characters/Npc';
import { InteractiveObject } from '../interactions/InteractiveObject';
import {
  drawAlbum, drawDeskSet, drawJournalTable, drawKukkiCounter, drawKukkiDecor, drawKukkiShell, drawMascot, drawMotto, drawPenPot, drawSquishies, drawStickerMural, drawWashiShelf
} from './kukkiModels';

const props: [id: string, draw: (b: PartBuilder) => void][] = [
  ['mural-adesivos', drawStickerMural], ['album', drawAlbum], ['journaling', drawJournalTable], ['pote-canetas', drawPenPot],
  ['sensorial', drawSquishies], ['fitas', drawWashiShelf], ['mesa-kawaii', drawDeskSet], ['balcao-kukki', drawKukkiCounter],
  ['mascote-kukki', (b) => drawMascot(b)]
];

/** Loja da Kukki Paper antes da inauguração: um canto para cada categoria, sem produto, preço nem venda. */
export default function KukkiRoom() {
  return (
    <>
      <AssetSlot id="room.kukki"><Blockout draw={drawKukkiShell} seed={67} /></AssetSlot>
      <Blockout draw={drawKukkiDecor} seed={13} />
      <ImagePlane image="kukki" width={3.8} position={[3.85, 2.8, -4.72]} />
      <CanvasPlane draw={drawMotto} size={[5, 1.7]} position={[-6.22, 2.95, 0.6]} rotation={[0, Math.PI / 2, 0]} />
      {props.map(([id, draw]) => <InteractiveObject key={id} def={objectDef('kukki', id)}><Blockout draw={draw} /></InteractiveObject>)}
      <InteractiveObject def={objectDef('kukki', 'paloma-kukki')}><Paloma objectId="paloma-kukki" /></InteractiveObject>
      <WalkingNpc route={routes.kukkiGuest} look={{ ...visitorLook, top: '#D5C8EF', pants: '#614B55' }} />
    </>
  );
}
