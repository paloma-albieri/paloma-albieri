import type { Metadata } from 'next';
import Link from 'next/link';
import { EntryComparison } from '@/components/contact/EntryComparison';
import { ReceptionDesk } from '@/components/universe/ui/ReceptionDesk';
import styles from '@/components/universe/ui/universe.module.css';
import { parseAnswers, receptionCopy } from '@/lib/content/concierge';
import { isLocale, type Locale } from '@/lib/i18n/config';
import { establishments, hrefFor, UNIVERSE_PATH } from '@/lib/universe/establishments';
import { receptionMetadata } from '@/lib/universe/seo';

type Props = { params: { lang: string }; searchParams: { necessidade?: string | string[]; escopo?: string | string[] } };
const locale = (value: string): Locale => (isLocale(value) ? value : 'pt');

export function generateMetadata({ params }: Props): Metadata {
  return receptionMetadata(locale(params.lang));
}

/** Existe em todos os idiomas do site, mesmo onde a cidade 3D ainda não foi traduzida. */
export default function ReceptionPage({ params, searchParams }: Props) {
  const lang = locale(params.lang);
  const copy = receptionCopy[lang];
  // Social Media fica de fora até a oferta ser decidida (docs/universo-3d/DIVERGENCIAS.md).
  const others = lang === 'pt' ? establishments.filter((item) => item.key !== 'sites' && item.key !== 'social' && item.status === 'open') : [];
  return (
    <>
      <header className={styles.hero}>
        <p className={styles.tag}>{copy.name}</p>
        <h1>{copy.title}</h1>
        <p>{copy.lead}</p>
        <div className={styles.actions}>
          <Link href={lang === 'pt' ? UNIVERSE_PATH : `/${lang}`} className={styles.buttonGhost}>{copy.back}</Link>
        </div>
      </header>
      <ReceptionDesk lang={lang} initial={parseAnswers(searchParams)} />
      <div className={styles.section}><EntryComparison lang={lang} /></div>
      {others.length > 0 && (
        <section className={styles.section}>
          <h2>{copy.othersTitle}</h2>
          <ul className={styles.places}>
            {others.map((item) => (
              <li key={item.key} style={{ borderColor: item.accent }}>
                <Link href={hrefFor(item.key)}>
                  <span className={styles.placeHead}><strong>{item.name}</strong></span>
                  <span>{item.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
