import type { CSSProperties } from 'react';
import Link from 'next/link';
import { UNIVERSE_PATH } from '@/lib/universe/establishments';
import { socialPage as copy } from '@/lib/universe/socialCopy';
import { ContactButton } from './ContactButton';
import { QuemEffects } from './QuemEffects';
import { FinalReward, QuemGame, ReachAchievement } from './QuemGame';
import { FocusCompass, ServiceCards } from './SocialPlay';
import base from './quem.module.css';
import styles from './social.module.css';

const reveal = (i = 0) => ({ 'data-reveal': 'up', style: { '--i': i } as CSSProperties });
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** Página escrita de Social Media: base editorial de "Quem é a Paloma?" em rubi. Texto em lib/universe/socialCopy.ts. */
export function SocialPage() {
  const { hero, focus, process, services, proof, contact, game } = copy;
  return (
    <article data-place="social" className={`${base.page} ${styles.page}`}>
      <QuemEffects />
      <QuemGame game={game}>
        <header className={styles.hero}>
          <div>
            <p className={base.kicker}>{hero.kicker}</p>
            <h1>{hero.title}</h1>
            <p className={styles.lead}>{hero.text}</p>
            <ContactButton topic="social" className={base.primary}>{hero.button}</ContactButton>
            <Link href={UNIVERSE_PATH} className={base.back}>Voltar ao mapa</Link>
          </div>
          <ol className={styles.board} aria-label="Partes do trabalho" data-tilt>
            {hero.board.map((part, i) => <li key={part} data-on={part === hero.highlight || undefined} style={{ '--i': i } as CSSProperties}>{part}</li>)}
          </ol>
        </header>

        <section id="o-que-mudar" className={styles.focus} aria-labelledby="o-que-mudar-titulo">
          <ReachAchievement id="pergunta" />
          <h2 id="o-que-mudar-titulo" {...reveal()}>{focus.title}</h2>
          <p className={styles.lead}>{focus.text}</p>
          <FocusCompass />
        </section>

        <section id="como-eu-trabalho" className={styles.process} aria-labelledby="como-eu-trabalho-titulo">
          <h2 id="como-eu-trabalho-titulo" {...reveal()}>{process.title}</h2>
          <p className={styles.lead}>{process.text}</p>
          <ol className={styles.days} data-timeline>
            {process.steps.map((step, i) => (
              <li key={step.when} {...reveal(i)}><h3><span>{step.when}</span> {capital(step.title)}</h3><p>{capital(step.text)}</p></li>
            ))}
          </ol>
          <ReachAchievement id="mapa" />
          <p className={styles.note}>{process.note}</p>
        </section>

        <section id="servicos" className={styles.services} aria-labelledby="servicos-titulo">
          <h2 id="servicos-titulo" {...reveal()}>{services.title}</h2>
          <ServiceCards />
          <div className={styles.know}>
            <h3>{services.goodToKnow.title}</h3>
            <ul>{services.goodToKnow.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </section>

        <section id="trabalhos" className={styles.proof} aria-labelledby="trabalhos-titulo">
          <h2 id="trabalhos-titulo" {...reveal()}>{proof.title}</h2>
          <div>
            <p className={styles.lead}>{proof.text}</p>
            <a href={proof.link.href} className={base.secondary} target="_blank" rel="noopener noreferrer">{proof.link.label}</a>
          </div>
          <ReachAchievement id="prova" />
        </section>

        <section id="contato" className={`${base.contact} ${styles.contact}`} aria-labelledby="contato-titulo">
          <h2 id="contato-titulo" {...reveal()}>{contact.title}</h2>
          <div className={base.text}><p>{contact.text}</p></div>
          <FinalReward />
          <ContactButton topic="social" className={base.primary}>{contact.button}</ContactButton>
        </section>
      </QuemGame>
    </article>
  );
}
