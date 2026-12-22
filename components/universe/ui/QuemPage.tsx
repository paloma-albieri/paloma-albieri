import Link from 'next/link';
import { pages } from '@/lib/universe/content';
import { UNIVERSE_PATH } from '@/lib/universe/establishments';
import type { ContactTopic, ContentSection, TitledText } from '@/lib/universe/types';
import { ContactButton } from './ContactButton';
import { MotionPhoto } from './MotionPhoto';
import { Paragraphs, RichText } from './RichText';
import styles from './quem.module.css';

const page = pages.quem;
const section = (kicker: string): ContentSection => {
  const found = page.sections.find((item) => item.kicker === kicker);
  if (!found) throw new Error(`Seção ausente em content.json: ${kicker}`);
  return found;
};
const plain = (text: string) => text.replace(/\*/g, '');
/** Quebra o título no trecho marcado com asteriscos: um pedaço para cada lado da moeda. */
const halves = (title: string) => title.split('*').map((part) => part.trim()).filter(Boolean);
/** Divide um título sem marcação em duas metades: na primeira pausa (ponto ou vírgula) ou no meio das palavras. */
function split(title: string): [string, string] {
  const pause = title.search(/[.,] /);
  if (pause > 0) return [title.slice(0, pause + 1), title.slice(pause + 2)];
  const words = title.split(' ');
  const middle = Math.ceil(words.length / 2);
  return [words.slice(0, middle).join(' '), words.slice(middle).join(' ')];
}
const paragraphsOf = (text: string) => text.split(/\n{2,}/);

/** Página da Paloma: tudo gira em torno dos dois lados da mesma moeda. */
export function QuemPage({ contact }: { contact: ContactTopic }) {
  const story = section('Minha história');
  const cats = section('Meus gatos');
  const sides = section('Os dois lados');
  const manner = section('Meu jeito');
  const work = section('O que eu faço');
  const fronts = section('Meu universo profissional');
  const thinking = section('Como eu penso');
  const [left, right] = halves(page.hero.title);
  const [sidesLeft, sidesRight] = halves(sides.title);

  return (
    <article data-place="quem" className={styles.page}>
      <header className={styles.hero}>
        <p className={styles.hello}>{page.hero.kicker}</p>
        <h1><span>{left}</span>{' '}<span>{right}</span></h1>
        <div className={styles.portrait}>
          <MotionPhoto id="retrato" start="retratoSemMoeda" startOnTop clip="/assets/universo/paloma/moeda-caindo.webp" duration={3160} priority />
        </div>
        <div className={styles.intro}><Paragraphs text={page.hero.text} /></div>
        <div className={styles.actions}>
          <ContactButton topic={contact} className={styles.primary}>Falar comigo</ContactButton>
          <Link href={UNIVERSE_PATH} className={styles.secondary}>Voltar ao mapa</Link>
        </div>
      </header>

      <section className={styles.story} id="minha-historia">
        <h2>{plain(story.title)}</h2>
        <ol>{story.principles?.map((item) => <Entry key={item.title} item={item} />)}</ol>
      </section>

      <section className={styles.cats}>
        <MotionPhoto id="gatos" start="gatosInicio" clip="/assets/universo/paloma/gatos-entrada.webp" duration={2880} />
        <div>
          <h2>{plain(cats.title)}</h2>
          <ul>{cats.principles?.map((item) => <Entry key={item.title} item={item} />)}</ul>
        </div>
      </section>

      <section className={styles.sides}>
        <h2><span>{sidesLeft}</span>{' '}<span>{sidesRight}</span></h2>
        {sides.principles?.map(({ title, text }) => {
          const [one, other] = split(title);
          const paragraphs = paragraphsOf(text);
          const middle = Math.ceil(paragraphs.length / 2);
          return (
            <div key={title} className={styles.pair}>
              <h3><span>{one}</span>{' '}<span>{other}</span></h3>
              <div>{paragraphs.slice(0, middle).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
              <div>{paragraphs.slice(middle).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            </div>
          );
        })}
      </section>

      <section className={styles.manner}>
        <h2>{plain(manner.title)}</h2>
        <ul>{manner.principles?.map((item) => <Entry key={item.title} item={item} />)}</ul>
      </section>

      <section className={styles.work}>
        <div>
          <h2>{plain(work.title)}</h2>
          <Paragraphs text={work.lead ?? ''} />
        </div>
        <div>
          <h3>{plain(fronts.title)}</h3>
          <ul>{fronts.services?.map(({ title, text }) => <li key={title}><strong>{title}</strong><p><RichText text={text} /></p></li>)}</ul>
        </div>
      </section>

      <section className={styles.thinking}>
        <h2>{plain(thinking.title)}</h2>
        <div className={styles.lead}><Paragraphs text={thinking.lead ?? ''} /></div>
        <ul>{thinking.principles?.map((item) => <Entry key={item.title} item={item} />)}</ul>
      </section>

      <section className={styles.cta}>
        <p className={styles.ctaKicker}>{page.cta.kicker}</p>
        <h2>{page.cta.title}</h2>
        <div className={styles.ctaText}><Paragraphs text={page.cta.text} /></div>
        {page.cta.links ? (
          <ul className={styles.channels}>
            {page.cta.links.map(({ label, href }, i) => (
              <li key={href}>
                <a className={i === 0 ? styles.primary : styles.secondary} href={href}
                  {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>{label}</a>
              </li>
            ))}
          </ul>
        ) : <ContactButton topic={contact} className={styles.primary}>Pedir orçamento</ContactButton>}
      </section>
    </article>
  );
}

function Entry({ item }: { item: TitledText }) {
  return <li><h3>{item.title}</h3><Paragraphs text={item.text} /></li>;
}
