'use client';

import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { socialPage } from '@/lib/universe/socialCopy';
import { useUniverse } from '../state/store';
import { reveal, Sheen } from './Editorial';
import { useQuemGame } from './QuemGame';
import base from './quem.module.css';
import styles from './social.module.css';

const { focus, services } = socialPage;
const STEP = 360 / focus.options.length;

/** A bússola aponta para o que precisa mudar. Sem JavaScript, as respostas abrem como <details> comuns. */
export function FocusCompass() {
  const { unlock } = useQuemGame();
  const setMoment = useUniverse((s) => s.setSocialMoment);
  const [chosen, setChosen] = useState<number | null>(null);
  // Ângulo acumulado: a agulha gira sempre pelo caminho mais curto.
  const [angle, setAngle] = useState(-18);
  const choose = (index: number) => {
    setChosen(index);
    setMoment(focus.options[index].title);
    setAngle((current) => current + ((((index * STEP - current) % 360) + 540) % 360) - 180);
    unlock('bussola');
  };
  return (
    <div className={styles.focusGrid}>
      <div {...reveal(0, 'zoom')}><div className={styles.compassFrame} data-tilt>
      <svg className={styles.compass} viewBox="0 0 400 400" aria-hidden="true">
        <circle cx="200" cy="200" r="192" className={styles.rim} />
        <circle cx="200" cy="200" r="176" className={styles.face} />
        {Array.from({ length: 60 }, (_, i) => <line key={i} x1="200" y1="32" x2="200" y2={i % 12 === 0 ? 54 : 40} className={styles.tick} transform={`rotate(${i * 6} 200 200)`} />)}
        {focus.options.map((option, i) => (
          <g key={option.title} transform={`rotate(${i * STEP} 200 200)`}>
            <rect x="188" y="70" width="24" height="24" className={styles.point} data-on={chosen === i || undefined} transform="rotate(45 200 82)" />
          </g>
        ))}
        <g className={styles.needle} style={{ transform: `rotate(${angle}deg)` }}>
          <path d="M200 104 L216 200 L184 200 Z" className={styles.north} />
          <path d="M200 296 L216 200 L184 200 Z" className={styles.south} />
        </g>
        <circle cx="200" cy="200" r="11" className={styles.pin} />
      </svg>
      <Sheen />
      </div></div>
      <ul className={styles.options}>
        {focus.options.map((option, i) => (
          <li key={option.title}>
            <details open={chosen === i} onToggle={(event) => {
              const { open } = event.currentTarget;
              if (open && chosen !== i) choose(i);
              if (!open && chosen === i) setChosen(null);
            }}>
              <summary><span className={styles.mark} aria-hidden="true" />{option.title}</summary>
              <div className={styles.answer}><p>{option.text}</p><a href="#contato">{focus.link}</a></div>
            </details>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Três serviços: quem contrata aparece logo; o que recebe e quem executa abrem com um toque. */
export function ServiceCards() {
  const { unlock } = useQuemGame();
  const [opened, setOpened] = useState<boolean[]>(() => services.items.map(() => false));
  useEffect(() => { if (opened.every(Boolean)) unlock('apoio'); }, [opened, unlock]);
  const { labels } = services;
  return (
    <ul className={styles.cards}>
      {services.items.map((item, i) => (
        <li key={item.title} {...reveal(i)}><div className={styles.service} data-tilt>
          <h3>{item.title}</h3>
          <p className={styles.kind}>{item.kind}</p>
          <p><strong>{labels.who}:</strong> {item.who}</p>
          <details onToggle={(event) => { if (event.currentTarget.open) setOpened((list) => list.map((on, k) => on || k === i)); }}>
            <summary>{labels.gets}<span className={base.srOnly}>: {item.title}</span><Plus size={18} aria-hidden="true" /></summary>
            <p>{item.gets.charAt(0).toUpperCase() + item.gets.slice(1)}</p>
            <p><strong>{labels.runs}:</strong> {item.runs}</p>
          </details>
          <Sheen />
        </div></li>
      ))}
    </ul>
  );
}
