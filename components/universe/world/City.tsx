'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Object3D, type InstancedMesh, type Mesh } from 'three';
import { routes } from '@/lib/universe/navigation';
import { objectDef } from '@/lib/universe/objects';
import { AssetSlot } from '../assets/AssetSlot';
import { CanvasPlane, type Draw2D } from '../assets/CanvasPlane';
import { Blockout, InstancedBlockout, type Placement } from '../assets/Model';
import { seeded } from '../assets/PartBuilder';
import { InzaggiBuilding } from '../buildings/InzaggiBuilding';
import { ConciergeNpc, DiagnosticBoard, Reception } from '../buildings/Reception';
import { SitesBuilding } from '../buildings/SitesBuilding';
import { Cat, coats } from '../characters/Cat';
import { visitorLook } from '../characters/Humanoid';
import { WalkingCat, WalkingNpc } from '../characters/Npc';
import { InteractiveObject } from '../interactions/InteractiveObject';
import { useUniverse } from '../state/store';
import { drawBench, drawBush, drawCart, drawCherry, drawFlower, drawFountain, drawGround, drawLamp, drawSignpost, drawTree } from './cityModels';

const PLAZA: [number, number] = [3.2, 3.2];

const trees: Placement[] = [
  { at: [-12.4, 0, -3], scale: 1.15 }, { at: [-12.6, 0, 1.4], scale: 0.95, rotY: 1 }, { at: [-11.6, 0, 9.4], scale: 1.05, rotY: 2 },
  { at: [0.4, 0, -12.6], scale: 1.1, rotY: 0.5 }, { at: [3, 0, -13.7], scale: 0.9, rotY: 2.4 }, { at: [-11.4, 0, -11.6], scale: 1.3, rotY: 1.7 }
];
const cherries: Placement[] = [
  { at: [-6.6, 0, -12.3], scale: 1.2 }, { at: [-2.4, 0, -12], scale: 1, rotY: 1.2 }, { at: [-12.7, 0, -7.4], scale: 1.1, rotY: 2.2 },
  { at: [0.3, 0, -9.2], scale: 0.85, rotY: 0.8 }, { at: [6.6, 0, -13.6], scale: 1.05, rotY: 3 }, { at: [-12.2, 0, 5.4], scale: 1.1, rotY: 0.4 }
];
const lamps: Placement[] = [
  { at: [-1.7, 0, 0.4] }, { at: [8.3, 0, 0.4] }, { at: [8.3, 0, 8.3] }, { at: [-1.7, 0, 8.9] }, { at: [-10.2, 0, 3.4] }, { at: [3.1, 0, -5.4] }
];
const bushes: Placement[] = [
  { at: [-10.1, 0, -7.4], scale: 1.1 }, { at: [-10.2, 0, -5.6] }, { at: [-10.1, 0, -3.9], scale: 0.9 }, { at: [0.6, 0, -7.4], scale: 0.9 },
  { at: [0.6, 0, -5.8], scale: 0.9 }, { at: [2.4, 0, -5.8], scale: 0.8 }, { at: [8.3, 0, -5.8], scale: 0.8 }, { at: [-7.4, 0, 9], scale: 1.1 },
  { at: [-9.4, 0, 8.8], scale: 0.9 }, { at: [1.8, 0, -4.4], scale: 0.8 }, { at: [-10.6, 0, 7.2] }
];
const benches: Placement[] = [{ at: [0.1, 0, 6.1], rotY: 2.36 }, { at: [8.2, 0, 4.4], rotY: -Math.PI / 2 }];

function scatter(seed: number, count: number, areas: [x: number, z: number, w: number, d: number][]): Placement[] {
  const random = seeded(seed);
  return Array.from({ length: count }, (_, i) => {
    const [x, z, w, d] = areas[i % areas.length];
    return { at: [x + (random() - 0.5) * w, 0, z + (random() - 0.5) * d], scale: 0.7 + random() * 0.6, rotY: random() * 6 };
  });
}
const flowers = scatter(12, 150, [[-11.5, 0, 3, 18], [0.6, -9.6, 1.4, 6], [-7, 9.6, 8, 2], [2.8, -5.2, 2.6, 0.8], [-5, -11.4, 11, 3]]);

export default function City() {
  return (
    <>
      <AssetSlot id="city.plaza"><Blockout draw={drawGround} seed={5} /></AssetSlot>
      <group position={[PLAZA[0], 0.02, PLAZA[1]]}>
        <AssetSlot id="prop.fountain"><Blockout draw={drawFountain} /></AssetSlot>
        <FountainWater />
      </group>
      <InstancedBlockout draw={drawTree} placements={trees} seed={3} />
      <InstancedBlockout draw={drawCherry} placements={cherries} seed={8} />
      <InstancedBlockout draw={drawLamp} placements={lamps} />
      <InstancedBlockout draw={drawBush} placements={bushes} seed={4} />
      <InstancedBlockout draw={drawBench} placements={benches} />
      <InstancedBlockout draw={drawFlower} placements={flowers} castShadow={false} />
      <group position={[-8.2, 0, 5.2]} rotation={[0, 0.5, 0]}>
        <AssetSlot id="prop.coffee-cart"><Blockout draw={drawCart} /></AssetSlot>
        <CanvasPlane draw={drawCoffeeSign} size={[1.5, 0.4]} position={[0, 0.72, 0.665]} />
      </group>
      <Petals />

      <InteractiveObject def={objectDef('city', 'predio-sites')}><SitesBuilding /></InteractiveObject>
      <InteractiveObject def={objectDef('city', 'predio-inzaggi')}><InzaggiBuilding /></InteractiveObject>
      <InteractiveObject def={objectDef('city', 'recepcao')}><Reception /></InteractiveObject>
      <group position={[3.2, 0.16, -2.95]}><ConciergeNpc /></group>
      <InteractiveObject def={objectDef('city', 'mapa-diagnostico')}><DiagnosticBoard /></InteractiveObject>
      <InteractiveObject def={objectDef('city', 'placa-enderecos')}><Blockout draw={drawSignpost} /></InteractiveObject>
      <InteractiveObject def={objectDef('city', 'gato-praca')}><Cat coat={coats.charcoal} sleep /></InteractiveObject>

      <WalkingNpc route={routes.plazaVisitor} look={visitorLook} />
      <WalkingCat route={routes.plazaCat} coat={coats.orange} />
    </>
  );
}

const drawCoffeeSign: Draw2D = (ctx, w, h, fonts) => {
  ctx.fillStyle = '#4A3517'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `700 ${h * 0.72}px ${fonts.display}`;
  ctx.fillText('Café da praça', w / 2, h / 2);
};

/** Gotas em arco saindo do topo da fonte. */
function FountainWater() {
  const drops = useRef<InstancedMesh>(null);
  const surface = useRef<Mesh>(null);
  const reduced = useUniverse((s) => s.reducedMotion);
  const dummy = useMemo(() => new Object3D(), []);
  const count = 48;
  useFrame(({ clock }) => {
    if (!drops.current) return;
    const t = reduced ? 0.4 : clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const phase = (t * 0.75 + i / count * 6) % 1;
      const angle = (i % 8) * (Math.PI / 4);
      const radius = 0.12 + phase * 1.02;
      dummy.position.set(Math.cos(angle) * radius, 1.95 + phase * 1.15 - phase * phase * 2.65, Math.sin(angle) * radius);
      dummy.scale.setScalar(0.75 + Math.sin(phase * Math.PI) * 0.5);
      dummy.updateMatrix();
      drops.current.setMatrixAt(i, dummy.matrix);
    }
    drops.current.instanceMatrix.needsUpdate = true;
    if (surface.current) surface.current.position.y = 0.46 + Math.sin(t * 2) * 0.008;
  });
  return (
    <>
      <instancedMesh ref={drops} args={[undefined, undefined, count]} frustumCulled={false}>
        <icosahedronGeometry args={[0.055, 1]} />
        <meshStandardMaterial color="#D9F2F5" roughness={0.15} />
      </instancedMesh>
      <mesh ref={surface} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.46, 0]} receiveShadow>
        <circleGeometry args={[1.5, 40]} />
        <meshStandardMaterial color="#7FBCC4" roughness={0.12} />
      </mesh>
    </>
  );
}

function Petals() {
  const mesh = useRef<InstancedMesh>(null);
  const reduced = useUniverse((s) => s.reducedMotion);
  const dummy = useMemo(() => new Object3D(), []);
  const petals = useMemo(() => {
    const random = seeded(77);
    return Array.from({ length: 46 }, () => ({ x: -13 + random() * 22, z: -13 + random() * 18, speed: 0.25 + random() * 0.3, phase: random() * 10 }));
  }, []);
  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const t = reduced ? 3 : clock.elapsedTime;
    petals.forEach(({ x, z, speed, phase }, i) => {
      const fall = (t * speed + phase) % 6;
      dummy.position.set(x + fall * 0.5 + Math.sin(t + phase) * 0.3, 6 - fall, z + fall * 0.4);
      dummy.rotation.set(t * speed * 3, phase, t * speed * 2);
      dummy.updateMatrix();
      mesh.current?.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, petals.length]} frustumCulled={false}>
      <boxGeometry args={[0.13, 0.015, 0.09]} />
      <meshStandardMaterial color="#F6B9C4" roughness={0.9} />
    </instancedMesh>
  );
}
