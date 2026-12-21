import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import { CTAPill } from '@/components/ui/CTAPill';
import { isLocale, type Locale } from '@/lib/i18n/config';
import { buildMetadata } from '@/lib/seo/metadata';
import { webServiceCopy } from '@/lib/site/web-service';

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  return buildMetadata(isLocale(params.lang) ? params.lang : 'pt', 'servicos/sites-experiencias-web');
}

export default function WebServicePage({ params }: { params: { lang: Locale } }) {
  const { lang } = params;
  const copy = webServiceCopy[lang];
  return (
    <main id="conteudo-principal" tabIndex={-1} className="pt-32 xl:pt-20">
      <section className="border-b border-line bg-paper-light text-ink-dark">
        <div className="container-shell py-12 sm:py-16">
          <a href={`/${lang}/servicos`} className="inline-flex items-center gap-2 text-sm underline underline-offset-4">
            <ArrowLeft size={16} aria-hidden="true" />{copy.back}
          </a>
          <p className="label-mono mb-5 mt-8 text-accent">PALOMA ALBIERI</p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            {lang === 'jp' ? copy.title.split('・').map((part, index) => (
              <span key={part} className="inline-block">{part}{index === 0 ? '・' : ''}</span>
            )) : copy.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed">{copy.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CTAPill href={`/${lang}/triagem?track=presenca`} variant="filled-shock">{copy.cta}</CTAPill>
            <CTAPill href={`/${lang}/portfolio`} variant="outline-ink">{copy.portfolio}</CTAPill>
          </div>
        </div>
      </section>

      <section className="bg-paper text-ink">
        <div className="container-shell section-pad grid gap-8 lg:grid-cols-2 lg:gap-16">
          <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">{copy.audienceTitle}</h2>
          <ul className="space-y-4">{copy.audience.map((item) => <li key={item} className="border-b border-line pb-4 text-base leading-relaxed">{item}</li>)}</ul>
        </div>
      </section>

      <section className="bg-paper-light text-ink-dark">
        <div className="container-shell section-pad">
          <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">{copy.typesTitle}</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed">{copy.typesIntro}</p>
          <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {copy.types.map((item) => <article key={item.title} className="min-w-0 border-t border-line pt-5"><h3 className="text-xl font-semibold leading-snug">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-secondary">{item.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-2 text-ink">
        <div className="container-shell section-pad grid gap-8 lg:grid-cols-2 lg:gap-16">
          <div><h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">{copy.deliveriesTitle}</h2><p className="mt-4 text-base leading-relaxed text-ink-3">{copy.deliveriesIntro}</p></div>
          <ul className="list-disc space-y-3 pl-5 text-base leading-relaxed">{copy.deliveries.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>

      <section className="bg-paper-light text-ink-dark">
        <div className="container-shell section-pad">
          <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">{copy.processTitle}</h2>
          <p className="mt-5 max-w-3xl text-base leading-relaxed">{copy.entry}</p>
          <a href={`/${lang}/diagnostico`} className="mt-5 inline-flex items-center gap-2 text-sm underline underline-offset-4">{copy.diagnosticLink}<ArrowRight size={16} aria-hidden="true" /></a>
          <ol className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {copy.steps.map((step, index) => <li key={step.title} className="min-w-0 border-t border-line pt-5"><p className="label-mono text-accent">0{index + 1}</p><h3 className="mt-3 text-xl font-semibold">{step.title}</h3><p className="mt-3 text-sm leading-relaxed text-secondary">{step.text}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="bg-paper text-ink">
        <div className="container-shell section-pad grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div><h2 className="font-display text-3xl font-semibold leading-tight">{copy.responsibilitiesTitle}</h2><ul className="mt-6 list-disc space-y-3 pl-5 text-sm leading-relaxed">{copy.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul></div>
          <div><h2 className="font-display text-3xl font-semibold leading-tight">{copy.exclusionsTitle}</h2><ul className="mt-6 list-disc space-y-3 pl-5 text-sm leading-relaxed">{copy.exclusions.map((item) => <li key={item}>{item}</li>)}</ul><p className="mt-6 text-sm leading-relaxed text-ink-3">{copy.systemsNote}</p><a href={`/${lang}/estrutura`} className="mt-4 inline-flex items-center gap-2 text-sm underline underline-offset-4">{copy.systemsLink}<ArrowRight size={16} aria-hidden="true" /></a></div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-rose text-ink-dark">
        <div className="container-shell section-pad grid gap-8 lg:grid-cols-2 lg:gap-16">
          <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">{copy.investmentTitle}</h2>
          <div><p className="text-base leading-relaxed">{copy.investment}</p><p className="mt-5 text-sm leading-relaxed">{copy.conclusion}</p></div>
        </div>
      </section>

      <section className="bg-paper-light text-ink-dark">
        <div className="container-shell section-pad">
          <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-16">
            <Image src="/assets/site-paloma-preview.jpg" alt={copy.exampleAlt} width={1440} height={540} sizes="(min-width: 1024px) 50vw, 100vw" className="h-auto w-full rounded-sm border border-line" />
            <div><h2 className="font-display text-3xl font-semibold leading-tight">{copy.exampleTitle}</h2><p className="mt-4 text-base leading-relaxed">{copy.exampleText}</p><a href={`/${lang}/portfolio/paloma-albieri`} className="mt-5 inline-flex items-center gap-2 text-sm underline underline-offset-4">{copy.exampleLink}<ArrowRight size={16} aria-hidden="true" /></a></div>
          </div>
          <div className="mt-12 border-t border-line pt-8"><h2 className="font-display text-3xl font-semibold leading-tight">{copy.closeTitle}</h2><p className="mt-4 max-w-2xl text-base leading-relaxed">{copy.closeText}</p><div className="mt-6"><CTAPill href={`/${lang}/triagem?track=presenca`} variant="filled-shock">{copy.cta}</CTAPill></div></div>
        </div>
      </section>
    </main>
  );
}
