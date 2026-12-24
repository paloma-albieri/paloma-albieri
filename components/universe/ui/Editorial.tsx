import { Fragment, type CSSProperties } from 'react';
import styles from './quem.module.css';

/** Efeitos das páginas editoriais ("Quem é a Paloma?" e Social Media). O movimento fica em QuemEffects e quem.module.css. */

/** Marca um bloco para aparecer ao entrar na tela; `i` escalona os vizinhos. */
export const reveal = (i = 0, kind: 'up' | 'left' | 'flip' | 'zoom' = 'up') => ({ 'data-reveal': kind, style: { '--i': i } as CSSProperties });

/** Título da abertura com cada palavra numa caixinha, para subirem uma a uma. */
export function Words({ text }: { text: string }) {
  return <>{text.split(' ').map((word, i) => <Fragment key={i}>{i > 0 && ' '}<span className={styles.word} style={{ '--i': i } as CSSProperties}><span>{word}</span></span></Fragment>)}</>;
}

/** Faixa de palavras: duas linhas que deslizam em sentidos opostos com a rolagem. */
export function WordBand({ words }: { words: string[] }) {
  return (
    <div className={styles.band} aria-hidden="true">
      {[1, -1].map((drift) => (
        <p key={drift} className={styles.bandRow} data-drift={drift}>
          {[...words, ...words, ...words].map((text, i) => <span key={i}>{text}</span>)}
        </p>
      ))}
    </div>
  );
}

/** Reflexo de luz que segue o mouse nas peças com profundidade (data-tilt). */
export const Sheen = () => <span className={styles.sheen} aria-hidden="true" />;
