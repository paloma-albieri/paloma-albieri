'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Color, Object3D, type InstancedMesh } from 'three';
import { routes } from '@/lib/universe/navigation';
import { objectDef } from '@/lib/universe/objects';
import { AssetSlot } from '../assets/AssetSlot';
import { CanvasPlane } from '../assets/CanvasPlane';
import { Blockout } from '../assets/Model';
import { Cat, coats } from '../characters/Cat';
import { labLook } from '../characters/Humanoid';
import { Paloma, WalkingNpc } from '../characters/Npc';
import { Robot } from '../characters/Robot';
import { InteractiveObject } from '../interactions/InteractiveObject';
import { useUniverse } from '../state/store';
import { drawDecor, drawDesk, drawMeeting, drawRack, drawShell, drawWallScreen, drawWhiteboard } from './sitesModels';
import { drawCode, drawFlow, drawNight, drawPreview, drawProjects } from './sitesScreens';

/** Interior do Digital Lab. Paredes só no fundo (x- e z-), para o corte de maquete. */
export default function SitesRoom() {
  return (
    <>
      <AssetSlot id="room.sites"><Blockout draw={drawShell} seed={21} /></AssetSlot>
      <Blockout draw={drawDecor} seed={9} />
      <CanvasPlane draw={drawNight} size={[3.4, 2.1]} position={[-5.47, 2.5, -1.9]} rotation={[0, Math.PI / 2, 0]} glow />

      <InteractiveObject def={objectDef('sites', 'computadores')}>
        <Blockout draw={drawDesk} />
        <CanvasPlane draw={drawCode} size={[1.16, 0.7]} position={[-0.673, 1.65, -0.192]} rotation={[0, 0.16, 0]} resolution={360} glow />
        <CanvasPlane draw={drawPreview} size={[1.16, 0.7]} position={[0.613, 1.65, -0.192]} rotation={[0, -0.16, 0]} resolution={360} glow />
      </InteractiveObject>
      <InteractiveObject def={objectDef('sites', 'telao')}>
        <Blockout draw={drawWallScreen} />
        <CanvasPlane draw={drawProjects} size={[3.3, 1.8]} position={[0, 2.6, 0.075]} resolution={300} glow />
      </InteractiveObject>
      <InteractiveObject def={objectDef('sites', 'quadro')}>
        <Blockout draw={drawWhiteboard} />
        <CanvasPlane draw={drawFlow} size={[2.6, 1.55]} position={[0, 2.4, 0.075]} resolution={260} />
      </InteractiveObject>
      <InteractiveObject def={objectDef('sites', 'servidor')}>
        <Blockout draw={drawRack} />
        <ServerLights />
      </InteractiveObject>
      <InteractiveObject def={objectDef('sites', 'mesa-reuniao')}><Blockout draw={drawMeeting} /></InteractiveObject>
      <InteractiveObject def={objectDef('sites', 'robo')}><Robot objectId="robo" /></InteractiveObject>
      <InteractiveObject def={objectDef('sites', 'gato')}><Cat coat={coats.maron} sleep /></InteractiveObject>
      <InteractiveObject def={objectDef('sites', 'paloma')}><Paloma objectId="paloma" outfit="moletom" /></InteractiveObject>
      <WalkingNpc route={routes.labTeam} look={labLook} />
    </>
  );
}

/** LEDs do servidor: piscam sempre e aceleram com o easter egg. */
function ServerLights() {
  const mesh = useRef<InstancedMesh>(null);
  const reduced = useUniverse((s) => s.reducedMotion);
  const excited = useUniverse((s) => s.egg?.objectId === 'servidor');
  const dummy = useMemo(() => new Object3D(), []);
  const palette = useMemo(() => ({ on: ['#8BF3D0', '#F2C230', '#E2856E'].map((c) => new Color(c)), off: new Color('#1D3A33') }), []);
  const count = 36;
  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const t = reduced ? 0 : clock.elapsedTime * (excited ? 4 : 1);
    for (let i = 0; i < count; i++) {
      const row = Math.floor(i / 6);
      dummy.position.set(-0.36 + (i % 6) * 0.09, 0.42 + row * 0.38, 0.535);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
      const lit = Math.sin(t * (1.5 + (i % 5) * 0.7) + i * 1.7) > -0.2;
      mesh.current.setColorAt(i, lit ? palette.on[i % 7 === 0 ? 2 : i % 4 === 0 ? 1 : 0] : palette.off);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
    if (mesh.current.instanceColor) mesh.current.instanceColor.needsUpdate = true;
  });
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
      <boxGeometry args={[0.045, 0.045, 0.02]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  );
}
