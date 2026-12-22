'use client';

import { useEffect } from 'react';
import { Cat, Lamp, Moon, Music } from 'lucide-react';
import { homeZones } from '@/lib/universe/homeZones';
import { useUniverse, type Home } from '../state/store';
import { startMusic, stopMusic } from './homeMusic';
import styles from './universe.module.css';

const switches: { key: keyof Home; label: string; Icon: typeof Moon }[] = [
  { key: 'night', label: 'Noite', Icon: Moon },
  { key: 'lights', label: 'Luzes', Icon: Lamp },
  { key: 'music', label: 'Vitrola', Icon: Music }
];

/** Cômodos e interruptores da casa da Paloma. */
export function HomeControls() {
  const zone = useUniverse((s) => s.zone);
  const home = useUniverse((s) => s.home);
  const { setZone, toggleHome, callCats } = useUniverse.getState();

  // A música para ao sair da casa ou esconder a aba.
  useEffect(() => {
    if (!home.music) return;
    startMusic();
    const pause = () => (document.hidden ? stopMusic() : startMusic());
    document.addEventListener('visibilitychange', pause);
    return () => { document.removeEventListener('visibilitychange', pause); stopMusic(); };
  }, [home.music]);

  return (
    <>
      <div className={styles.switches} role="group" aria-label="Interruptores da casa">
        {switches.map(({ key, label, Icon }) => (
          <button key={key} type="button" role="switch" aria-checked={home[key]} onClick={() => toggleHome(key)}>
            <Icon size={18} aria-hidden="true" /><span>{label}</span><i aria-hidden="true" />
          </button>
        ))}
        <button type="button" onClick={callCats}><Cat size={18} aria-hidden="true" /><span>Chamar os gatos</span></button>
      </div>
      <nav className={styles.rooms} aria-label="Cômodos da casa">
        <button type="button" aria-pressed={zone === null} onClick={() => setZone(null)}>Casa toda</button>
        {homeZones.map(({ id, name }) => (
          <button key={id} type="button" aria-pressed={zone === id} onClick={() => setZone(zone === id ? null : id)}>{name}</button>
        ))}
      </nav>
    </>
  );
}
