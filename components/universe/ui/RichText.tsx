import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';
import { hrefFor } from '@/lib/universe/establishments';
import type { EstablishmentKey } from '@/lib/universe/types';

const token = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g;

/** Marcação mínima do content.json: *itálico*, **forte**, [texto](url) e [texto](go:endereço). */
export function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let cursor = 0;
  for (const match of text.matchAll(token)) {
    const at = match.index ?? 0;
    parts.push(text.slice(cursor, at));
    const [whole, label, href, strong, em] = match;
    if (href?.startsWith('go:')) parts.push(<Link href={hrefFor(href.slice(3) as EstablishmentKey)}>{label}</Link>);
    else if (href) parts.push(<a href={href} target="_blank" rel="noopener noreferrer">{label}</a>);
    else if (strong) parts.push(<strong>{strong}</strong>);
    else parts.push(<em>{em}</em>);
    cursor = at + whole.length;
  }
  parts.push(text.slice(cursor));
  return <>{parts.map((part, i) => <Fragment key={i}>{part}</Fragment>)}</>;
}

/** Texto com parágrafos separados por linha em branco: um <p> para cada um. */
export function Paragraphs({ text }: { text: string }) {
  return <>{text.split(/\n{2,}/).map((paragraph, i) => <p key={i}><RichText text={paragraph} /></p>)}</>;
}
