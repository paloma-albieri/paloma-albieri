import type { Metadata } from 'next';
import { receptionCopy } from '@/lib/content/concierge';
import type { Locale } from '@/lib/i18n/config';
import { pages, mapContent } from './content';
import { UNIVERSE_PATH } from './establishments';
import { quemEditorial } from './quemEditorial';
import { socialPage } from './socialCopy';
import type { Establishment } from './types';

/**
 * Enquanto os modelos forem provisórios as páginas ficam fora dos buscadores.
 * Ao publicar: mudar para true e incluir as rotas em app/sitemap.ts.
 */
export const UNIVERSE_LAUNCHED = false;

export function universeMetadata(establishment?: Establishment): Metadata {
  const base = process.env.SITE_URL ?? 'https://palomaalbieri.com';
  const url = `${base}${UNIVERSE_PATH}${establishment ? `/${establishment.slug}` : ''}`;
  const key = establishment?.key;
  const description = key === 'quem' ? quemEditorial.seo.description : key === 'social' ? socialPage.hero.text : key ? pages[key].hero.text : mapContent.text;
  const title = key === 'quem' ? quemEditorial.seo.title : establishment ? `${establishment.name} | Universo Paloma` : 'Universo Paloma | Paloma Albieri';
  const indexable = UNIVERSE_LAUNCHED && establishment?.status !== 'construction';
  return {
    metadataBase: new URL(base),
    title,
    description,
    icons: { icon: '/favicon.svg', shortcut: '/favicon.svg' },
    alternates: { canonical: url },
    robots: { index: indexable, follow: true },
    openGraph: { title, description, url, siteName: 'Paloma Albieri', locale: 'pt_BR', type: 'website' },
    twitter: { card: 'summary', title, description }
  };
}

export function receptionMetadata(lang: Locale): Metadata {
  const base = process.env.SITE_URL ?? 'https://palomaalbieri.com';
  const url = (locale: Locale) => `${base}/${locale}/universo/recepcao`;
  const { name, description } = receptionCopy[lang];
  const title = `${name} | Universo Paloma`;
  return {
    metadataBase: new URL(base),
    title,
    description,
    icons: { icon: '/favicon.svg', shortcut: '/favicon.svg' },
    alternates: { canonical: url(lang), languages: { 'pt-BR': url('pt'), 'ja-JP': url('jp'), 'x-default': url('pt') } },
    robots: { index: UNIVERSE_LAUNCHED, follow: true },
    openGraph: { title, description, url: url(lang), siteName: 'Paloma Albieri', locale: lang === 'pt' ? 'pt_BR' : 'ja_JP', type: 'website' },
    twitter: { card: 'summary', title, description }
  };
}
