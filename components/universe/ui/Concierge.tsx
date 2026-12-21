'use client';

import { useId } from 'react';
import Link from 'next/link';
import { needIds, needLabel, receptionCopy, recommend, type Answers } from '@/lib/content/concierge';
import { serviceById, serviceHref, serviceSummary } from '@/lib/content/services';
import type { Locale } from '@/lib/i18n/config';
import { servicesCopy } from '@/lib/site/services';
import { byKey, hrefFor } from '@/lib/universe/establishments';
import styles from './universe.module.css';

/** Perguntas e recomendação. Serve ao painel da praça e à página da recepção. */
export function Concierge({ lang, answers, onChange, triageHref, onNavigate }: {
  lang: Locale; answers: Answers; onChange: (answers: Answers) => void; triageHref: string; onNavigate?: () => void;
}) {
  const name = useId();
  const copy = receptionCopy[lang];
  const shared = servicesCopy[lang];
  const { needs, scope } = answers;
  const result = recommend(answers);
  const askScope = needs.length > 0 && !needs.includes('incerto');

  return (
    <div className={styles.concierge}>
      <fieldset>
        <legend>{copy.needsLegend}</legend>
        <p>{copy.needsHint}</p>
        {needIds.map((id) => (
          <label key={id}>
            <input type="checkbox" checked={needs.includes(id)}
              onChange={() => onChange({ ...answers, needs: needs.includes(id) ? needs.filter((item) => item !== id) : [...needs, id] })} />
            <span>{needLabel(id, lang)}</span>
          </label>
        ))}
      </fieldset>
      {askScope && (
        <fieldset>
          <legend>{copy.scopeLegend}</legend>
          {(['claro', 'incerto'] as const).map((value) => (
            <label key={value}>
              <input type="radio" name={name} checked={scope === value} onChange={() => onChange({ ...answers, scope: value })} />
              <span>{copy.scope[value]}</span>
            </label>
          ))}
        </fieldset>
      )}
      <div aria-live="polite">
        {result && (
          <section className={styles.recommendation}>
            <h3>{copy.resultTitle}</h3>
            <ul>
              {result.services.map((id) => {
                const { title, summary } = serviceSummary(id, lang);
                const { establishment } = serviceById(id).place;
                return (
                  <li key={id}>
                    <strong>{title}</strong>
                    <p>{summary}</p>
                    <p className={styles.links}>
                      <a href={serviceHref(id, lang)}>{copy.service}</a>
                      {lang === 'pt' && establishment !== 'recepcao' && (
                        <Link href={hrefFor(establishment)} onClick={onNavigate}>{copy.place} {byKey(establishment).name}</Link>
                      )}
                    </p>
                  </li>
                );
              })}
            </ul>
            <h4>{copy.next}</h4>
            <p>{shared.steps[0].text}</p>
            <a className={styles.button} href={triageHref}>{shared.cta}</a>
            <h4>{copy.paidTitle}</h4>
            <p>{result.diagnosis ? shared.diagnosticText : shared.diagnosticNote}</p>
            <p className={styles.links}><a href={`/${lang}/diagnostico`}>{shared.diagnosticLink}</a></p>
            <p className={styles.small}>{copy.disclaimer}</p>
          </section>
        )}
      </div>
    </div>
  );
}
