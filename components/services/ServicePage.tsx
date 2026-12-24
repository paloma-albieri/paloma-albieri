import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CTAPill } from '@/components/ui/CTAPill';
import { serviceDetails } from '@/lib/content/service-details';
import { serviceById, triageHref, type ServiceId } from '@/lib/content/services';
import type { Locale } from '@/lib/i18n/config';
import { servicesCopy } from '@/lib/site/services';

const labels = {
  pt: { back: 'Todos os serviços', flow: 'Fluxo do serviço', cases: 'Estudos relacionados', portfolio: 'Ver portfólio', proof: 'Experiência própria' },
  jp: { back: 'すべてのサービス', flow: 'サービスの流れ', cases: '関連する事例', portfolio: '実績を見る', proof: 'これまでの経験' }
} satisfies Record<Locale, unknown>;

const heading = 'font-display text-3xl font-semibold leading-tight sm:text-4xl';
const link = 'mt-5 inline-flex items-center gap-2 text-sm underline underline-offset-4';

/** Página completa de um serviço do catálogo (nível 4 da revelação progressiva). */
export function ServicePage({ id, lang }: { id: ServiceId; lang: Locale }) {
  const text = labels[lang];
  const shared = servicesCopy[lang];
  const service = serviceDetails(id, lang);
  const triage = triageHref(serviceById(id).track, lang);
  return (
    <main id="conteudo-principal" tabIndex={-1} className="bg-paper-light pt-32 text-ink-dark xl:pt-20">
      <section className="container-shell py-12 sm:py-16">
        <a href={`/${lang}/servicos`} className="inline-flex items-center gap-2 text-sm underline underline-offset-4">
          <ArrowLeft size={16} aria-hidden="true" />{text.back}
        </a>
        <h1 className="mt-8 max-w-4xl font-display text-4xl font-semibold leading-tight sm:text-5xl">{service.title}</h1>
        <p className="mt-6 max-w-3xl font-display text-2xl leading-snug">{service.need}</p>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed">{service.summary}</p>
        {service.concept && <p className="mt-4 max-w-3xl text-base leading-relaxed text-secondary">{service.concept}</p>}
        <div className="mt-8 flex flex-wrap gap-3">
          <CTAPill href={triage} variant="filled-shock">{shared.cta}</CTAPill>
          <CTAPill href={`/${lang}/portfolio`} variant="outline-ink">{text.portfolio}</CTAPill>
        </div>
      </section>

      <section className="border-y border-line bg-paper-2 text-ink">
        <div className="container-shell section-pad grid gap-8 lg:grid-cols-2 lg:gap-16">
          <h2 className={heading}>{shared.deliveryLabel}</h2>
          <ul className="list-disc space-y-3 pl-5 text-base leading-relaxed">{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>

      <section className="container-shell section-pad">
        <h2 className={heading}>{shared.processTitle}</h2>
        <ol className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
          {service.method.map((step, index) => (
            <li key={step.title} className="min-w-0 border-t border-line pt-5">
              <h3 className="text-xl font-semibold"><span className="text-accent">{index + 1}.</span> {step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-secondary">{step.text}</p>
            </li>
          ))}
        </ol>
        {service.flow.length > 0 && (
          <div className="mt-12">
            <h3 className="text-xl font-semibold">{text.flow}</h3>
            <ol className="mt-4 flex flex-wrap gap-x-3 gap-y-2 text-base">
              {service.flow.map((step, index) => <li key={step} className="flex items-center gap-3">{index > 0 && <ArrowRight size={16} aria-hidden="true" />}{step}</li>)}
            </ol>
          </div>
        )}
        <p className="mt-12 max-w-3xl text-base leading-relaxed">{shared.diagnosticText}</p>
        <a href={`/${lang}/diagnostico`} className={link}>{shared.diagnosticLink}<ArrowRight size={16} aria-hidden="true" /></a>
      </section>

      {(service.cases.length > 0 || service.proof) && (
        <section className="border-t border-line">
          <div className="container-shell section-pad">
            <h2 className={heading}>{service.cases.length ? text.cases : text.proof}</h2>
            {service.proof && <p className="mt-6 max-w-3xl text-base leading-relaxed">{service.proof}</p>}
            {service.cases.length > 0 && (
              <>
                <ul className="mt-8 grid gap-8 md:grid-cols-2">
                  {service.cases.map((item) => <li key={item.id} className="border-t border-line pt-5"><h3 className="text-xl font-semibold">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-secondary">{item.tagline}</p></li>)}
                </ul>
                <p className="mt-8 max-w-3xl text-sm leading-relaxed text-secondary">{service.casesNote}</p>
                <a href={`/${lang}/portfolio`} className={link}>{text.portfolio}<ArrowRight size={16} aria-hidden="true" /></a>
              </>
            )}
          </div>
        </section>
      )}

      <section className="border-t border-line bg-paper-rose">
        <div className="container-shell section-pad">
          <h2 className={heading}>{shared.closeTitle}</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed">{shared.closeText}</p>
          <div className="mt-6"><CTAPill href={triage} variant="filled-shock">{shared.cta}</CTAPill></div>
        </div>
      </section>
    </main>
  );
}
