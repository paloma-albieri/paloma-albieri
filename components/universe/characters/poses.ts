export type CharacterState = 'idle' | 'walk' | 'run' | 'sit' | 'interact' | 'wave';

/** Ângulos em radianos. Os estados viram clipes de animação no rig final (docs/universo-3d/ASSETS.md). */
export interface Pose {
  bob: number; torso: number; headX: number; headY: number;
  armL: number; armR: number; armLOut: number; armROut: number;
  legL: number; legR: number;
}

export function poseFor(state: CharacterState, t: number): Pose {
  const breath = Math.sin(t * 1.8);
  const base: Pose = {
    bob: breath * 0.012, torso: 0, headX: 0, headY: Math.sin(t * 0.5) * 0.18,
    armL: breath * 0.04, armR: -breath * 0.04, armLOut: 0.14, armROut: 0.14, legL: 0, legR: 0
  };
  switch (state) {
    case 'walk':
    case 'run': {
      const run = state === 'run';
      const swing = Math.sin(t * (run ? 11 : 7.5));
      const reach = run ? 0.95 : 0.6;
      return { ...base, bob: Math.abs(swing) * 0.05, torso: run ? 0.16 : 0.05, headY: 0,
        armL: -swing * reach, armR: swing * reach, legL: swing * reach, legR: -swing * reach };
    }
    case 'sit': return { ...base, bob: -0.32, armL: -0.7, armR: -0.7, legL: -1.5, legR: -1.5 };
    case 'interact': return { ...base, headX: 0.22, headY: 0, armL: -1.15 + Math.sin(t * 9) * 0.06, armR: -1.15 - Math.sin(t * 9) * 0.06 };
    case 'wave': return { ...base, headY: 0, armR: 0, armROut: 2.55 + Math.sin(t * 9) * 0.32 };
    default: return base;
  }
}
