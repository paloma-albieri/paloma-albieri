import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { EstablishmentContent } from '@/components/universe/ui/EstablishmentContent';
import { bySlug } from '@/lib/universe/establishments';
import { universeMetadata } from '@/lib/universe/seo';

type Props = { params: { lang: string; slug: string } };

export function generateMetadata({ params }: Props): Metadata {
  return universeMetadata(bySlug(params.slug));
}

export default function EstablishmentPage({ params }: Props) {
  if (params.lang !== 'pt') redirect(`/${params.lang}`);
  const establishment = bySlug(params.slug);
  if (!establishment) notFound();
  return <EstablishmentContent establishment={establishment} />;
}
