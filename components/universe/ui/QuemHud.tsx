'use client';

import { useEffect, useState } from 'react';
import type React from 'react';
import { Cat, Coffee, Glasses, Heart, Laptop, Palette, Zap } from 'lucide-react';
import { quemEditorial } from '@/lib/universe/quemEditorial';
import { useQuemGame } from './QuemGame';
import styles from './quem.module.css';

const icons = { cat: Cat, laptop: Laptop, palette: Palette, glasses: Glasses };
const hud = quemEditorial.hero.hud;
const Sheen = () => <span className={styles.sheen} aria-hidden="true" />;

/**
 * Ficha da jogadora ao lado do retrato, como no jogo do Universo, com acabamento de revista.
 * O café do inventário é um botão: cada gole enche um gomo da barra de energia.
 */
export function QuemHud() {
  const { energy, inventory } = hud;
  const [level, setLevel] = useState(energy.start);
  const [fresh, setFresh] = useState(-1);
  const full = level >= energy.max;
  const { unlocked, unlock } = useQuemGame();
  useEffect(() => { if (full) unlock('cafe'); }, [full, unlock]);
  const drink = () => {
    if (full) return;
    setFresh(level);
    setLevel(level + 1);
  };

  return (
    <>
      <section className={styles.hud} aria-label={hud.label}>
        <div className={styles.hudCard} data-tilt>
          <p className={styles.hudName}>{hud.name}</p>
          <div className={styles.hudRow}>
            <span className={styles.hudLabel}>{hud.life.label}</span>
            <span className={styles.hearts} role="img" aria-label={hud.life.full}>
              {[0, 1, 2, 3, 4].map((i) => <Heart key={i} size={16} aria-hidden="true" style={{ '--i': i } as React.CSSProperties} />)}
            </span>
          </div>
          <div className={styles.hudRow}>
            <span className={styles.hudLabel}><Zap size={13} aria-hidden="true" />{energy.label}</span>
            <span className={styles.energy} data-energy={level} data-full={full || undefined} role="meter" aria-label={energy.label}
              aria-valuemin={0} aria-valuemax={energy.max} aria-valuenow={level} aria-valuetext={full ? energy.full : `${level} de ${energy.max}`}>
              {Array.from({ length: energy.max }, (_, i) => (
                <span key={i} data-on={i < level || undefined} data-fresh={i === fresh || undefined} style={{ '--i': i } as React.CSSProperties} />
              ))}
            </span>
          </div>
          <p className={styles.hudNote}>{energy.note}</p>
          <p className={styles.hudMode}><span className={styles.hudLabel}>{hud.mode.label}</span>{hud.mode.value}</p>
          <div className={styles.hudRow}>
            <span className={styles.hudLabel}>{quemEditorial.game.label}</span>
            <span className={styles.pips} role="img" aria-label={`${unlocked.size} de ${quemEditorial.game.achievements.length}`}>
              {quemEditorial.game.achievements.map(({ id }) => <span key={id} data-on={unlocked.has(id) || undefined} />)}
            </span>
          </div>
          <Sheen />
        </div>
      </section>

      <section className={`${styles.hudCard} ${styles.inventory}`} aria-label={inventory.label} data-tilt>
        <p className={styles.hudLabel} aria-hidden="true">{inventory.label}</p>
        <ul className={styles.slots}>
          <li className={styles.coffeeSlot} style={{ '--i': 0 } as React.CSSProperties}>
            <button type="button" className={styles.coffee} onClick={drink} aria-label={inventory.coffee.action} title={inventory.coffee.action} aria-disabled={full || undefined}>
              <Coffee size={22} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </li>
          {inventory.items.map(({ icon, label }, i) => {
            const Icon = icons[icon];
            return <li key={label} title={label} style={{ '--i': i + 1 } as React.CSSProperties}><Icon size={22} strokeWidth={1.5} aria-hidden="true" /><span className={styles.srOnly}>{label}</span></li>;
          })}
        </ul>
        <p className={styles.srOnly} aria-live="polite">{fresh >= 0 ? (full ? energy.full : `${energy.label}: ${level} de ${energy.max}`) : ''}</p>
        <Sheen />
      </section>
    </>
  );
}
