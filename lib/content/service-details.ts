import jp from '@/lib/i18n/dictionaries/jp.json';
import pt from '@/lib/i18n/dictionaries/pt.json';
import type { Locale } from '@/lib/i18n/config';
import { servicesCopy } from '@/lib/site/services';
import { serviceById, serviceSummary, type ServiceId } from './services';

/** Conteúdo completo. Importar só em componentes de servidor: carrega os dicionários. */
const portfolio: Record<Locale, typeof pt.portfolio> = { pt: pt.portfolio, jp: jp.portfolio };
const about: Record<Locale, { p3: string }> = { pt: pt.about, jp: jp.about };
/** Os cinco pilares detalhados só existem em português no site oficial. */
const pillarId: Record<ServiceId, string> = { diagnostico: 'strategy', web: 'web', automacao: 'processes', sistemas: 'products', direcao: 'direction' };

export function serviceDetails(id: ServiceId, lang: Locale) {
  const summary = serviceSummary(id, lang);
  const pillar = lang === 'pt' ? pt.architecture.pillars.find((item) => item.id === pillarId[id]) : undefined;
  const { episodes } = serviceById(id);
  return {
    ...summary,
    concept: pillar?.concept ?? null,
    flow: pillar?.flow ?? [],
    deliverables: [...summary.deliverables, ...(pillar?.deliverables ?? [])],
    method: servicesCopy[lang].steps,
    /** Experiência própria já publicada na home; não é caso de cliente. */
    proof: id === 'sistemas' ? about[lang].p3 : null,
    cases: portfolio[lang].episodes.filter((item) => episodes.includes(item.id)).map(({ id: key, title, tagline }) => ({ id: key, title, tagline })),
    casesNote: portfolio[lang].reference_note,
    seo: { title: `${summary.title} | ${lang === 'pt' ? 'Paloma Albieri' : 'パロマ・アルビエリ'}`, description: summary.summary }
  };
}
