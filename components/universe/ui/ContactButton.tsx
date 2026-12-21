'use client';

import type { ReactNode } from 'react';
import type { ContactTopic } from '@/lib/universe/types';
import { useUniverse } from '../state/store';

export function ContactButton({ topic, className, children }: { topic: ContactTopic; className?: string; children: ReactNode }) {
  const openContact = useUniverse((s) => s.openContact);
  return <button type="button" className={className} onClick={() => openContact(topic)}>{children}</button>;
}
