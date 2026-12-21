import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServicePage } from '@/components/services/ServicePage';
import { serviceDetails } from '@/lib/content/service-details';
import { services } from '@/lib/content/services';
import { isLocale, type Locale } from '@/lib/i18n/config';
import { buildMetadata } from '@/lib/seo/metadata';

type Props = { params: { lang: string; slug: string } };
const bySlug = (slug: string) => services.find((item) => item.path === `servicos/${slug}`);

export function generateMetadata({ params }: Props): Metadata {
  const service = bySlug(params.slug);
  if (!service) return {};
  const lang: Locale = isLocale(params.lang) ? params.lang : 'pt';
  const { title, description } = serviceDetails(service.id, lang).seo;
  const base = buildMetadata(lang, service.path);
  return {
    ...base, title, description,
    openGraph: { ...base.openGraph, title, description },
    twitter: { ...base.twitter, title, description },
    ...(service.published ? {} : { robots: { index: false, follow: true } })
  };
}

export default function Page({ params }: Props) {
  const service = bySlug(params.slug);
  if (!service || !isLocale(params.lang)) notFound();
  return <ServicePage id={service.id} lang={params.lang} />;
}
