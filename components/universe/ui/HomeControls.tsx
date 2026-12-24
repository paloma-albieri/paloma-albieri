'use client';

import { useEffect } from 'react';
import { Cat, Lamp, Moon, Music } from 'lucide-react';
import { homeCopy } from '@/lib/universe/homeCopy';
import { gameScene } from '@/lib/universe/gameScenes';
import { objectDef } from '@/lib/universe/objects';
import type { SceneId } from '@/lib/universe/types';
import { useUniverse, type Home } from '../state/store';
import { playTrack } from './homeMusic';
import styles from './universe.module.css';

const switches: { key: keyof Home; label: string; Icon: typeof Moon }[] = [
  { key: 'night', label: homeCopy.switches.night, Icon: Moon },
  { key: 'lights', label: homeCopy.switches.lights, Icon: Lamp },
  { key: 'music', label: homeCopy.switches.music, Icon: Music }
];

/** Cantos e interruptores das salas com jogo. */
export function HomeControls({ scene }: { scene: SceneId }) {
  const game = gameScene(scene);
  const zone = useUniverse((s) => s.zone);
  const home = useUniverse((s) => s.home);
  const track = useUniverse((s) => s.track);
  const { setZone, toggleHome, callCats, interact } = useUniverse.getState();

  // Cada clique na vitrola toca a faixa da frase uma vez. Ela para sozinha no fim,
  // ao desligar o interruptor, ao sair da casa ou ao esconder a aba.
  useEffect(() => {
    if (!home.music) return;
    const off = () => { if (useUniverse.getState().home.music) toggleHome('music'); };
    const stop = playTrack(track.index, off);
    const hide = () => { if (document.hidden) off(); };
    document.addEventListener('visibilitychange', hide);
    return () => { document.removeEventListener('visibilitychange', hide); stop(); };
  }, [home.music, track, toggleHome]);

  /** Ligar a música pelo interruptor é o mesmo que clicar nela: próxima frase, próxima faixa. */
  const flip = (key: keyof typeof home) => (key === 'music' && !home.music ? game && interact(objectDef(scene, game.music)) : toggleHome(key));

  if (!game) return null;
  return (
    <>
      <div className={styles.switches} role="group" aria-label={game.switchesLabel}>
        {switches.map(({ key, label, Icon }) => (
          <button key={key} type="button" role="switch" aria-checked={home[key]} onClick={() => flip(key)}>
            <Icon size={18} aria-hidden="true" /><span>{label}</span><i aria-hidden="true" />
          </button>
        ))}
        <button type="button" onClick={callCats}><Cat size={18} aria-hidden="true" /><span>{game.call.label}</span></button>
      </div>
      <nav className={styles.rooms} aria-label={game.zonesLabel}>
        <button type="button" aria-pressed={zone === null} onClick={() => setZone(null)}>{game.whole}</button>
        {game.zones.map(({ id, name }) => (
          <button key={id} type="button" aria-pressed={zone === id} onClick={() => setZone(zone === id ? null : id)}>{name}</button>
        ))}
      </nav>
    </>
  );
}
