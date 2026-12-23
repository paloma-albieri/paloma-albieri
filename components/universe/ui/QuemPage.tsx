import { Fragment } from 'react';
import type React from 'react';
import Link from 'next/link';
import { AtSign, Mail, MessageCircle } from 'lucide-react';
import { UNIVERSE_PATH } from '@/lib/universe/establishments';
import { quemEditorial as copy, type EditorialItem } from '@/lib/universe/quemEditorial';
import { HeroCoin } from './HeroCoin';
import { MotionPhoto } from './MotionPhoto';
import { Photo } from './Photo';
import { QuemEffects } from './QuemEffects';
import { Paragraphs } from './RichText';
import styles from './quem.module.css';

const icons = { whatsapp: MessageCircle, instagram: AtSign, email: Mail };
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'];

/** Marca um bloco para aparecer ao entrar na tela (QuemEffects); `i` escalona os vizinhos. */
const reveal = (i = 0, kind: 'up' | 'left' | 'flip' | 'zoom' = 'up') => ({ 'data-reveal': kind, style: { '--i': i } as React.CSSProperties });

/** Título da abertura com cada palavra numa caixinha, para subirem uma a uma. */
function Words({ text }: { text: string }) {
  return <>{text.split(' ').map((word, i) => <Fragment key={i}>{i > 0 && ' '}<span className={styles.word} style={{ '--i': i } as React.CSSProperties}><span>{word}</span></span></Fragment>)}</>;
}

/**
 * Página escrita "Quem é a Paloma?": apresentação pessoal, não portfólio.
 * Texto em lib/universe/quemEditorial.ts; a casa 3D tem copy própria.
 */
export function QuemPage() {
  const { band, hero, story, work, values, sides, cats, universe, contact } = copy;
  return (
    <article data-place="quem" className={styles.page}>
      <QuemEffects />
      <header className={styles.hero}>
        <div className={styles.heroHead}>
          <p className={styles.kicker}>{hero.kicker}</p>
          <h1><Words text={hero.title} /></h1>
        </div>
        <div className={styles.heroPhoto}>
          <div className={styles.portrait} data-tilt>
            <HeroCoin className={styles.coin} />
            <Photo id="retratoPrincipal" className={styles.cutout} priority />
          </div>
        </div>
        <div className={styles.heroBody} {...reveal(4)}>
          <div className={styles.text}><Paragraphs text={hero.text} /></div>
          <div className={styles.actions}>
            {hero.links.map(({ label, href }, i) => (
              <a key={href} href={href} className={i === 0 ? styles.primary : styles.secondary}>{label}</a>
            ))}
          </div>
          <Link href={UNIVERSE_PATH} className={styles.back}>Voltar ao mapa</Link>
        </div>
      </header>

      <div className={styles.band} aria-hidden="true">
        {[0, 1].map((row) => (
          <p key={row} className={styles.bandRow} data-drift={row === 0 ? 1 : -1}>
            {[...band, ...band, ...band].map((words, i) => <span key={i}>{words}</span>)}
          </p>
        ))}
      </div>

      <section id={story.id} className={styles.story} aria-labelledby={`${story.id}-titulo`}>
        <div className={styles.storyHead} {...reveal()}>
          <p className={styles.kicker}>{story.kicker}</p>
          <h2 id={`${story.id}-titulo`}>{story.title}</h2>
          <figure className={styles.frame} data-tilt><Photo id="sobreMim" className={styles.picture} /><Sheen /></figure>
        </div>
        <ol className={styles.timeline} data-timeline>
          {story.items.map((item, i) => (
            <li key={item.title} {...reveal(0, 'left')}>
              <span className={styles.chapter} aria-hidden="true">{ROMAN[i]}</span>
              <h3>{item.title}</h3><Paragraphs text={item.text} />
            </li>
          ))}
        </ol>
      </section>

      <figure className={styles.quote} aria-hidden="true" {...reveal(0, 'zoom')}>
        <blockquote>{story.quote}</blockquote>
      </figure>

      <section id={work.id} className={styles.work} aria-labelledby={`${work.id}-titulo`}>
        <div className={styles.workIntro} {...reveal()}>
          <div>
            <p className={styles.kicker}>{work.kicker}</p>
            <h2 id={`${work.id}-titulo`}>{work.title}</h2>
            <div className={styles.text}><Paragraphs text={work.text} /></div>
          </div>
          <Photo id="codigo" className={styles.picture} />
        </div>
        <ul className={styles.directions}>
          {work.directions.map(({ title, text, link, tone }, i) => (
            <li key={title} className={styles[tone]} {...reveal(i)}>
              <div className={styles.card} data-tilt>
                <h3>{title}</h3>
                <p>{text}</p>
                <Link href={link.href}>{link.label}</Link>
                <Sheen />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id={values.id} className={styles.values} aria-labelledby={`${values.id}-titulo`}>
        <div {...reveal()}>
          <p className={styles.kicker}>{values.kicker}</p>
          <h2 id={`${values.id}-titulo`}>{values.title}</h2>
          <div className={styles.text}><Paragraphs text={values.text} /></div>
        </div>
        <ul className={styles.benefits}>{values.items.map((item, i) => <Entry key={item.title} item={item} {...reveal(i % 2)} />)}</ul>
      </section>

      <section id={sides.id} className={styles.sides} aria-labelledby={`${sides.id}-titulo`}>
        <div className={styles.sidesIntro} {...reveal()}>
          <div>
            <p className={styles.kicker}>{sides.kicker}</p>
            <h2 id={`${sides.id}-titulo`}>{sides.title}</h2>
            <div className={styles.text}><Paragraphs text={sides.text} /></div>
          </div>
          <Photo id="oculos" className={styles.picture} />
        </div>
        <ul className={styles.pairs}>
          {sides.pairs.map(({ left, right, photo }) => (
            <li key={left.title} className={styles.pair}>
              <div className={styles.sideA} {...reveal(0, 'left')}>
                {photo && <Photo id={photo} className={styles.detail} />}
                <h3>{left.title}</h3>
                <p>{left.text}</p>
              </div>
              <div className={styles.sideB} {...reveal(1, 'flip')}>
                <h3>{right.title}</h3>
                <p>{right.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id={cats.id} className={styles.cats} aria-labelledby={`${cats.id}-titulo`}>
        <div className={styles.catsPhoto} {...reveal(0, 'zoom')}>
          <div className={styles.catsFrame} data-tilt>
            <MotionPhoto id="gatos" start="gatosInicio" clip="/assets/universo/paloma/gatos-entrada.webp" duration={2880} />
            <Sheen />
          </div>
        </div>
        <div className={styles.catsText} {...reveal(1)}>
          <p className={styles.kicker}>{cats.kicker}</p>
          <h2 id={`${cats.id}-titulo`}>{cats.title}</h2>
          <p>{cats.text}</p>
          <ul>{cats.items.map((item, i) => <Entry key={item.title} item={item} {...reveal(i)} />)}</ul>
          <p className={styles.closing} {...reveal(1)}>{cats.closing}</p>
        </div>
      </section>

      <section id={universe.id} className={styles.universe} aria-labelledby={`${universe.id}-titulo`}>
        <p className={styles.kicker}>{universe.kicker}</p>
        <h2 id={`${universe.id}-titulo`} {...reveal()}>{universe.title}</h2>
        <div className={styles.text} {...reveal(1)}><Paragraphs text={universe.text} /></div>
        <Link href={universe.link.href} className={styles.secondary}>{universe.link.label}</Link>
      </section>

      <section id={contact.id} className={styles.contact} aria-labelledby={`${contact.id}-titulo`}>
        <p className={styles.kicker}>{contact.kicker}</p>
        <h2 id={`${contact.id}-titulo`} {...reveal()}>{contact.title}</h2>
        <div className={styles.text}><Paragraphs text={contact.text} /></div>
        <ul className={styles.channels}>
          {contact.links.map(({ channel, label, href }, i) => {
            const Icon = icons[channel];
            return (
              <li key={href} {...reveal(i)}>
                <a className={i === 0 ? styles.primary : styles.secondary} href={href}
                  {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>
                  <Icon size={18} aria-hidden="true" />{label}
                </a>
              </li>
            );
          })}
        </ul>
      </section>
    </article>
  );
}

/** Reflexo de luz que segue o mouse nas peças com profundidade (data-tilt). */
const Sheen = () => <span className={styles.sheen} aria-hidden="true" />;

function Entry({ item, ...rest }: { item: EditorialItem } & React.HTMLAttributes<HTMLLIElement>) {
  return <li {...rest}><h3>{item.title}</h3><Paragraphs text={item.text} /></li>;
}
