'use client';

import { useState } from 'react';
import { ContactForm } from '@/components/contact/ContactForm';
import { receptionCopy, recommend, triageMessage, type Answers } from '@/lib/content/concierge';
import type { Locale } from '@/lib/i18n/config';
import { Concierge } from './Concierge';
import styles from './universe.module.css';

/** Concierge e formulário de triagem do site na mesma página: as escolhas entram na mensagem. */
export function ReceptionDesk({ lang, initial }: { lang: Locale; initial: Answers }) {
  const [answers, setAnswers] = useState(initial);
  const copy = receptionCopy[lang];
  return (
    <>
      <Concierge lang={lang} answers={answers} onChange={setAnswers} triageHref="#formulario" />
      <section id="formulario" className={styles.triage} aria-labelledby="titulo-triagem">
        <h2 id="titulo-triagem">{copy.formTitle}</h2>
        <p>{copy.formLead} <a href={`/${lang}/triagem#agenda`}>{copy.calendar}</a></p>
        <div className={styles.formCard}>
          <ContactForm track={recommend(answers)?.track ?? 'home'} initialMessage={triageMessage(answers, lang)} />
        </div>
      </section>
    </>
  );
}
