'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { receptionCopy, receptionHref, type Answers } from '@/lib/content/concierge';
import { serviceById, serviceHref, serviceSummary, triageHref, type ServiceId } from '@/lib/content/services';
import { servicesCopy } from '@/lib/site/services';
import { trackContactClick } from '@/lib/tracking';
import { contactTopics, product } from '@/lib/universe/content';
import { socialPage } from '@/lib/universe/socialCopy';
import { establishments, hrefFor } from '@/lib/universe/establishments';
import { hairCopy, hairStyles } from '@/lib/universe/hair';
import { gameScene } from '@/lib/universe/gameScenes';
import { directoryCopy } from '@/lib/universe/homeCopy';
import { sceneObjects } from '@/lib/universe/objects';
import type { SceneId } from '@/lib/universe/types';
import { useUniverse } from '../state/store';
import { Concierge } from './Concierge';
import { HairPreview } from './HairPreview';
import { Photo } from './Photo';
import { Paragraphs, RichText } from './RichText';
import { SocialContact } from './SocialContact';
import styles from './universe.module.css';

/** <dialog> nativo: prende o foco, fecha com Esc e devolve o foco ao fechar. */
function Dialog({ open, onClose, label, className, game = null, children }: {
  open: boolean; onClose: () => void; label: string; className: string; game?: SceneId | null; children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return (
    <dialog ref={ref} className={className} aria-label={label} data-theme={game ? 'jogo' : undefined} data-tone={game ?? undefined}
      // `cancel` (Esc) é síncrono; `close` pode chegar depois de o painel seguinte já ter aberto.
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClose={() => { if (!ref.current?.open) onClose(); }}
      onClick={(event) => { if (event.target === ref.current) onClose(); }}>
      {open && (
        <div className={styles.dialogBody}>
          <button type="button" className={styles.close} onClick={onClose} aria-label="Fechar"><X size={20} aria-hidden="true" /></button>
          {children}
        </div>
      )}
    </dialog>
  );
}

/** Nas salas com jogo (gameScenes), os pop-ups usam a moldura de jogo e mostram o placar de descobertas. */
export function Dialogs({ scene = null }: { scene?: SceneId | null }) {
  const game = gameScene(scene) ? scene : null;
  return <><PanelDialog game={game} /><ContactDialog game={game} /></>;
}

/** Placar da sala: quantos objetos já foram descobertos. */
function Discoveries({ scene }: { scene: SceneId }) {
  const found = useUniverse((s) => s.found);
  const ids = sceneObjects[scene].map((item) => item.id);
  const label = gameScene(scene)?.found;
  const count = ids.filter((id) => found.includes(id)).length;
  return (
    <div className={styles.discoveries}>
      <span>{label}</span>
      <span className={styles.foundBar} role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={ids.length} aria-valuenow={count}
        style={{ '--n': ids.length } as CSSProperties}>
        <span style={{ width: `${(count / ids.length) * 100}%` }} />
      </span>
      <strong>{count}/{ids.length}</strong>
    </div>
  );
}

/** Título sem marcação nem ponto final: para não repetir no item o título do pop-up. */
const bare = (title: string) => title.replaceAll('*', '').replace(/[.]$/, '');

function PanelDialog({ game }: { game: SceneId | null }) {
  const panel = useUniverse((s) => s.panel);
  const closePanel = useUniverse((s) => s.closePanel);
  const openContact = useUniverse((s) => s.openContact);
  const title = !panel ? '' : panel === 'directory' ? directoryCopy.title.replaceAll('*', '') : panel === 'concierge' ? receptionCopy.pt.name : panel === 'hair' ? hairCopy.title
    : 'service' in panel ? serviceSummary(panel.service, 'pt').title : 'product' in panel ? product(panel.product).name : panel.title.replaceAll('*', '');
  return (
    <Dialog open={panel !== null} onClose={closePanel} label={title} className={styles.sheet} game={game}>
      {panel === 'directory' ? (
        <>
          <h2 className={styles.dialogTitle}><RichText text={directoryCopy.title} /></h2>
          <p className={styles.lead}>{directoryCopy.text}</p>
          <ul className={styles.directory}>
            <li>
              <Link href={receptionHref('pt')} onClick={closePanel}>
                <strong>{receptionCopy.pt.name}</strong><span className={styles.tag}>{receptionCopy.pt.tag}</span>
                <span>{receptionCopy.pt.description}</span>
              </Link>
            </li>
            {establishments.map((item) => (
              <li key={item.key}>
                <Link href={hrefFor(item.key)} onClick={closePanel}>
                  <strong>{item.name}</strong>
                  <span className={styles.tag} data-status={item.status}>{item.tag}</span>
                  <span>{item.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      ) : panel === 'concierge' ? <ConciergePanel onNavigate={closePanel} /> : panel === 'hair' ? <HairPanel />
        : panel && 'service' in panel ? <ServicePanel id={panel.service} quote={panel.quote} />
        : panel && 'product' in panel ? <ProductPanel id={panel.product} />
        : panel && (
        <>
          {panel.quote && <p className={styles.quote}>{panel.quote}</p>}
          {panel.eyebrow && <p className={styles.eyebrow}>{panel.kicker}</p>}
          <h2 className={styles.dialogTitle}><RichText text={panel.title} /></h2>
          {panel.items.map((item) => (
            <section key={item.title} className={styles.panelItem}>
              {item.photo && <Photo id={item.photo} />}
              {(panel.items.length > 1 || bare(item.title) !== bare(panel.title)) && <h3><RichText text={item.title} /></h3>}
              <Paragraphs text={item.text} />
            </section>
          ))}
          {panel.link && (panel.link.href.startsWith('http')
            ? <a className={styles.button} href={panel.link.href} target="_blank" rel="noopener noreferrer">{panel.link.label} ↗</a>
            : <a className={styles.button} href={panel.link.href} onClick={closePanel}>{panel.link.label}</a>)}
          {panel.contact && <button type="button" className={styles.button} onClick={() => openContact(panel.contact ?? 'geral')}>Pedir orçamento</button>}
        </>
      )}
      {game && panel !== null && <Discoveries scene={game} />}
    </Dialog>
  );
}

/** Escolher uma fase muda na hora o cabelo da Paloma na cena. */
function HairPanel() {
  const current = useUniverse((s) => s.hair);
  const setHair = useUniverse((s) => s.setHair);
  return (
    <>
      <p className={styles.eyebrow}>{hairCopy.kicker}</p>
      <h2 className={styles.dialogTitle}>{hairCopy.title}</h2>
      <div className={styles.lead}><Paragraphs text={hairCopy.lead} /></div>
      <HairPreview />
      <div className={styles.hairs} role="group" aria-label="Fases do cabelo">
        {hairStyles.map(({ id, name, hair, streak, tips }) => (
          <button key={id} type="button" aria-pressed={current === id} onClick={() => setHair(id)}>
            <span aria-hidden="true" style={{ background: `linear-gradient(100deg, ${streak} 0 26%, ${hair} 26% 62%, ${tips} 62%)` }} />{name}
          </button>
        ))}
      </div>
    </>
  );
}

function ConciergePanel({ onNavigate }: { onNavigate: () => void }) {
  const [answers, setAnswers] = useState<Answers>({ needs: [], scope: null });
  return (
    <>
      <h2 className={styles.dialogTitle}>{receptionCopy.pt.title}</h2>
      <p>{receptionCopy.pt.lead}</p>
      <Concierge lang="pt" answers={answers} onChange={setAnswers} triageHref={receptionHref('pt', answers)} onNavigate={onNavigate} />
    </>
  );
}

/** Preço e link vêm do catálogo central. A compra acontece sempre na loja. */
function ProductPanel({ id }: { id: string }) {
  const { name, price, url } = product(id);
  return (
    <>
      <p className={styles.tag}>INZAGGI Store</p>
      <h2 className={styles.dialogTitle}>{name}</h2>
      <p className={styles.price}>{price}</p>
      <p>Opções, disponibilidade e valor final aparecem na página do produto.</p>
      <div className={styles.actions}>
        <a className={styles.button} href={url} target="_blank" rel="noopener noreferrer">Comprar na loja ↗</a>
        <a className={styles.buttonGhost} href="#produtos" onClick={useUniverse.getState().closePanel}>Ver todos os produtos</a>
      </div>
    </>
  );
}

/** Resumo do serviço. O conteúdo completo e a triagem ficam a um clique. */
function ServicePanel({ id, quote }: { id: ServiceId; quote?: string }) {
  const { title, need, summary, deliverables } = serviceSummary(id, 'pt');
  const copy = servicesCopy.pt;
  return (
    <>
      {quote && <p className={styles.quote}>{quote}</p>}
      <h2 className={styles.dialogTitle}>{title}</h2>
      <p className={styles.need}>{need}</p>
      <p>{summary}</p>
      {deliverables.length > 0 && (
        <details className={styles.details}>
          <summary>{copy.deliveryLabel}</summary>
          <ul>{deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
        </details>
      )}
      <div className={styles.actions}>
        <a className={styles.button} href={triageHref(serviceById(id).track, 'pt')}>{copy.cta}</a>
        <a className={styles.buttonGhost} href={serviceHref(id, 'pt')}>{receptionCopy.pt.service}</a>
      </div>
    </>
  );
}

function ContactDialog({ game }: { game: SceneId | null }) {
  const contact = useUniverse((s) => s.contact);
  const openContact = useUniverse((s) => s.openContact);
  const closeContact = useUniverse((s) => s.closeContact);
  const [note, setNote] = useState('');
  const message = useRef<HTMLParagraphElement>(null);
  const topic = contactTopics.find((item) => item.id === contact) ?? contactTopics[contactTopics.length - 1];
  useEffect(() => { setNote(''); }, [contact]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(topic.message);
      setNote('Copiado — é só colar na conversa.');
    } catch {
      const selection = window.getSelection();
      if (message.current && selection) selection.selectAllChildren(message.current);
      setNote('Selecione o texto acima e copie.');
    }
  }

  return (
    <Dialog open={contact !== null} onClose={closeContact} label="Pedir orçamento" className={styles.sheet} game={game}>
      <h2 className={styles.dialogTitle}>Pedir orçamento</h2>
      <p>{topic.id === 'social' ? socialPage.contact.dialog : <>Escolha a frente, copie a mensagem e me envie no Instagram <strong>@paloma.albieri</strong>. Eu respondo com os próximos passos.</>}</p>
      <div className={styles.topics} role="group" aria-label="Assunto">
        {contactTopics.map((item) => (
          <button key={item.id} type="button" aria-pressed={item.id === topic.id} onClick={() => openContact(item.id)}>{item.label}</button>
        ))}
      </div>
      {topic.id === 'social' && contact !== null ? <SocialContact /> : (
        <>
          <p ref={message} className={styles.message}>{topic.message}</p>
          <div className={styles.actions}>
            <button type="button" className={styles.button} onClick={copy}>Copiar mensagem</button>
            <a className={styles.buttonGhost} href="https://www.instagram.com/paloma.albieri" target="_blank" rel="noopener noreferrer">Abrir Instagram</a>
          </div>
          <p role="status" className={styles.note}>{note}</p>
          <p className={styles.alternatives}>
            Prefere outro caminho?{' '}
            <a href={`https://wa.me/817020122563?text=${encodeURIComponent(topic.message)}`} target="_blank" rel="noopener noreferrer"
              onClick={() => trackContactClick('whatsapp', 'pt')}>WhatsApp</a>{' '}ou{' '}
            <Link href="/pt/triagem" onClick={closeContact}>formulário de triagem</Link>.
          </p>
        </>
      )}
    </Dialog>
  );
}
