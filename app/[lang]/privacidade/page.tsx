import type { Metadata } from 'next';
import { isLocale, type Locale } from '@/lib/i18n/config';
import { buildMetadata } from '@/lib/seo/metadata';
import { privacyContent } from '@/lib/site/privacy';

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  return buildMetadata(isLocale(params.lang) ? params.lang : 'pt', 'privacidade');
}

export default function PrivacyPage({ params }: { params: { lang: Locale } }) {
  const content = privacyContent[params.lang];
  return (
    <main id="conteudo-principal" tabIndex={-1} className="bg-paper-light pb-16 pt-40 text-ink-dark sm:pb-24 xl:pt-32">
      <div className="container-shell max-w-3xl">
        <h1 className="font-serif text-3xl font-semibold leading-tight sm:text-4xl">{content.title}</h1>
        <p className="mt-6 leading-relaxed text-secondary">{content.intro}</p>
        <div className="mt-12 space-y-10">
          {content.sections.map(([title, text]) => (
            <section key={title} className="border-t border-line pt-6">
              <h2 className="font-serif text-xl font-semibold">{title}</h2>
              <p className="mt-4 leading-relaxed text-secondary">{text}</p>
            </section>
          ))}
        </div>
        <div className="mt-10 border-t border-line pt-6">
          <p className="text-sm text-secondary">{content.contact}</p>
          <a href="mailto:contato@palomaalbieri.com" className="mt-3 inline-block break-all underline underline-offset-4">contato@palomaalbieri.com</a>
        </div>
      </div>
    </main>
  );
}
