import Link from 'next/link';
import { receptionCopy, receptionHref } from '@/lib/content/concierge';
import { serviceHref, services, serviceSummary } from '@/lib/content/services';
import { constructionContent, mapContent, pages, POKERCAT_INSTAGRAM, products } from '@/lib/universe/content';
import { establishments, hrefFor, UNIVERSE_PATH } from '@/lib/universe/establishments';
import type { ContentSection, Establishment, TitledText } from '@/lib/universe/types';
import { ContactButton } from './ContactButton';
import { RichText } from './RichText';
import styles from './universe.module.css';

/** Conteúdo em HTML, renderizado no servidor: funciona sem 3D e é o que os buscadores leem. */
export function MapContent() {
  return (
    <>
      <header className={styles.hero}>
        <h1>{mapContent.title}</h1>
        <p>{mapContent.text}</p>
        <div className={styles.actions}>
          <Link href={receptionHref('pt')} className={styles.button}>Quero contratar</Link>
          <Link href="/pt/portfolio" className={styles.buttonGhost}>Ver o portfólio</Link>
        </div>
      </header>
      <section className={styles.section} id="estabelecimentos">
        <h2>Escolha a sua <em>porta</em></h2>
        <ul className={styles.places}>
          <li>
            <Link href={receptionHref('pt')}>
              <span className={styles.placeHead}><strong>{receptionCopy.pt.name}</strong><span className={styles.tag}>{receptionCopy.pt.tag}</span></span>
              <span>{receptionCopy.pt.description}</span>
            </Link>
          </li>
          {establishments.map((item) => (
            <li key={item.key} style={{ borderColor: item.accent }}>
              <Link href={hrefFor(item.key)}>
                <span className={styles.placeHead}><strong>{item.name}</strong><span className={styles.tag} data-status={item.status}>{item.tag}</span></span>
                <span>{item.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export function EstablishmentContent({ establishment }: { establishment: Establishment }) {
  const { key } = establishment;
  if (key === 'kukki') {
    const content = constructionContent[key];
    return (
      <header className={styles.hero}>
        <p className={styles.tag} data-status="construction">Em construção</p>
        <h1>{content.title}</h1>
        <p>{content.text}</p>
        <div className={styles.actions}>
          <Link href={UNIVERSE_PATH} className={styles.button}>Voltar ao mapa</Link>
          <ContactButton topic="geral" className={styles.buttonGhost}>Falar comigo</ContactButton>
        </div>
      </header>
    );
  }

  const page = pages[key];
  const cta = key === 'ugc' ? 'Trabalhar comigo' : key === 'quem' ? 'Falar comigo' : 'Pedir orçamento';
  // Loja e canal têm destino próprio; os serviços levam ao contato.
  const external = key === 'inzaggi' ? { href: 'https://inzaggistore.com', hero: 'Comprar na loja', end: 'Ir para a INZAGGI Store' }
    : key === 'pokercat' ? { href: POKERCAT_INSTAGRAM, hero: 'Acompanhar no Instagram', end: 'Abrir @all_in_pokercat' } : null;
  return (
    <article style={{ ['--accent' as string]: establishment.accent }}>
      <header className={styles.hero}>
        <p className={styles.script}>{page.hero.kicker}</p>
        <h1><RichText text={page.hero.title} /></h1>
        <p><RichText text={page.hero.text} /></p>
        <div className={styles.actions}>
          {external
            ? <a className={styles.button} href={external.href} target="_blank" rel="noopener noreferrer">{external.hero} ↗</a>
            : <ContactButton topic={establishment.contact} className={styles.button}>{cta}</ContactButton>}
          <Link href={UNIVERSE_PATH} className={styles.buttonGhost}>Voltar ao mapa</Link>
        </div>
      </header>
      {key === 'sites' && <OfficialServices />}
      {page.sections.map((section) => <Section key={section.title} section={section} />)}
      <section className={styles.band}>
        <h2><RichText text={page.cta.title} /></h2>
        <p><RichText text={page.cta.text} /></p>
        {external
          ? <a className={styles.button} href={external.href} target="_blank" rel="noopener noreferrer">{external.end} ↗</a>
          : <ContactButton topic={establishment.contact} className={styles.button}>{cta === 'Falar comigo' ? 'Pedir orçamento' : cta}</ContactButton>}
      </section>
    </article>
  );
}

/** Oferta oficial, lida do catálogo compartilhado com as páginas de serviço. */
function OfficialServices() {
  return (
    <section className={styles.section} id="servicos">
      <h2>Serviços</h2>
      <ul className={styles.items}>
        {services.filter((item) => item.place.establishment === 'sites').map(({ id }) => {
          const { title, summary } = serviceSummary(id, 'pt');
          return (
            <li key={id}>
              <h3>{title}</h3>
              <p>{summary}</p>
              <a href={serviceHref(id, 'pt')} aria-label={`${receptionCopy.pt.service}: ${title}`}>{receptionCopy.pt.service}</a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Section({ section }: { section: ContentSection }) {
  return (
    <section className={styles.section} id={section.products ? 'produtos' : undefined}>
      <h2><RichText text={section.title} /></h2>
      {section.lead && <p className={styles.lead}><RichText text={section.lead} /></p>}
      {section.services && <Items items={section.services} />}
      {section.principles && <Items items={section.principles} />}
      {section.frames && <Items items={section.frames} />}
      {section.chips && <ul className={styles.chips}>{section.chips.map((chip) => <li key={chip}>{chip}</li>)}</ul>}
      {section.steps && (
        <>
          <h3 className={styles.stepsTitle}>{section.stepsTitle?.replace(/:$/, '')}</h3>
          <ol className={styles.steps}>
            {section.steps.map((step) => <li key={step.title}><h4>{step.title}</h4><p>{step.text}</p></li>)}
          </ol>
        </>
      )}
      {section.products && (
        <ul className={styles.items}>
          {products.map((product) => (
            <li key={product.id}>
              <h3>{product.name}</h3>
              <p className={styles.price}>{product.price}</p>
              <a href={product.url} target="_blank" rel="noopener noreferrer" aria-label={`Comprar na loja: ${product.name}`}>Comprar na loja ↗</a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Items({ items }: { items: TitledText[] }) {
  return <ul className={styles.items}>{items.map((item) => <li key={item.title}><h3>{item.title}</h3><p><RichText text={item.text} /></p></li>)}</ul>;
}
