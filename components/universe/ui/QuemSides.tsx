'use client';

import { useEffect, useState } from 'react';
import type React from 'react';
import { Armchair, BookOpen, Compass, Dumbbell, Feather, House, IceCreamCone, Megaphone, Moon, Paintbrush, RotateCw, Tent, Trophy, Utensils } from 'lucide-react';
import { quemEditorial, type SideCard, type SideIcon } from '@/lib/universe/quemEditorial';
import { useQuemGame } from './QuemGame';
import styles from './quem.module.css';

const icons: Record<SideIcon, typeof Moon> = {
  dumbbell: Dumbbell, feather: Feather, compass: Compass, house: House, tent: Tent, armchair: Armchair,
  book: BookOpen, brush: Paintbrush, icecream: IceCreamCone, utensils: Utensils, megaphone: Megaphone, moon: Moon
};
const sides = quemEditorial.sides;

function Face({ card, side }: { card: SideCard; side: 'A' | 'B' }) {
  const Icon = icons[card.icon];
  return (
    <div className={`${styles.face} ${side === 'A' ? styles.faceA : styles.faceB}`}>
      <span className={styles.faceIndex} aria-hidden="true">{side}</span>
      <span className={styles.faceIcon} aria-hidden="true"><Icon size={26} strokeWidth={1.5} /></span>
      <h3>{card.title}</h3>
      <p>{card.text}</p>
    </div>
  );
}

/**
 * "A mulher por trás dos projetos" como jogo de cartas: cada par é uma carta de dois lados.
 * Virar todas desbloqueia uma conquista. Sem JavaScript, os dois lados aparecem lado a lado.
 */
export function QuemSides() {
  const [ready, setReady] = useState(false);
  const [flipped, setFlipped] = useState<boolean[]>(() => sides.pairs.map(() => false));
  const [seen, setSeen] = useState<boolean[]>(() => sides.pairs.map(() => false));
  useEffect(() => setReady(true), []);

  const found = seen.filter(Boolean).length;
  const total = sides.pairs.length;
  const { unlock } = useQuemGame();
  useEffect(() => { if (found === total) unlock('lados'); }, [found, total, unlock]);
  const turn = (i: number) => {
    setFlipped((list) => list.map((value, k) => (k === i ? !value : value)));
    setSeen((list) => list.map((value, k) => value || k === i));
  };

  return (
    <div className={styles.game} data-ready={ready || undefined}>
      <div className={styles.gameBar}>
        <p className={styles.gameHint}><RotateCw size={16} aria-hidden="true" />{sides.hint}</p>
        <p className={styles.gameScore} aria-live="polite">
          <span>{sides.progress}</span>
          <span className={styles.pips} aria-hidden="true">{seen.map((on, i) => <span key={i} data-on={on || undefined} />)}</span>
          <strong>{found}/{total}</strong>
        </p>
      </div>

      <ul className={styles.cards}>
        {sides.pairs.map(({ left, right }, i) => (
          <li key={left.title} className={styles.flipCard} data-flipped={flipped[i] || undefined} data-reveal="zoom" style={{ '--i': i % 3 } as React.CSSProperties}>
            <div className={styles.flipInner}>
              <Face card={left} side="A" />
              <Face card={right} side="B" />
            </div>
            <button type="button" className={styles.flipButton} aria-pressed={flipped[i]} aria-label={sides.flip(left.title.replace('.', ''), right.title.replace('.', ''))} onClick={() => turn(i)}>
              <RotateCw size={18} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>

      {found === total && (
        <div className={styles.reward} role="status">
          <span className={styles.trophy} aria-hidden="true"><Trophy size={26} strokeWidth={1.5} /></span>
          <p><strong>{sides.reward.title}</strong>{sides.reward.text}</p>
        </div>
      )}
    </div>
  );
}
