import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { MapContent } from '@/components/universe/ui/EstablishmentContent';
import { universeMetadata } from '@/lib/universe/seo';

export const metadata: Metadata = universeMetadata();

export default function UniversePage({ params }: { params: { lang: string } }) {
  if (params.lang !== 'pt') redirect(`/${params.lang}`);
  return <MapContent />;
}
