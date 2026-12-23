'use client';

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { CalendarDays } from 'lucide-react';
import { socialPage } from '@/lib/universe/socialCopy';
import { appointmentUrl } from '@/lib/site/appointments';
import { getAttribution, trackTriageError, trackTriageStart, trackTriageSubmit, trackTriageSuccess } from '@/lib/tracking';
import { useUniverse } from '../state/store';
import styles from './socialContact.module.css';

const { contact: copy, focus } = socialPage;
const { form: text } = copy;
type Channel = (typeof text.channels)[number]['id'];
const moments = [...focus.options.map((option) => option.title), text.unsure];
const tracking = { language: 'pt', track: 'social', triage_depth: 'quick' } as const;

/** Mensagem pronta: quem chama pelo WhatsApp ou por e-mail não precisa escrever nada. */
const readyMessage = (moment: string | null, name = '') =>
  `Oi, Paloma! ${name ? `Aqui é ${name}. ` : ''}Vim pela página de Social Media.${moment ? ` O que mais parece com o meu momento: "${moment}"` : ''} Quero conversar sobre o meu negócio.`;
const whatsappHref = (message: string) => `https://wa.me/817020122563?text=${encodeURIComponent(message)}`;

/** Convite final de Social Media: agenda, conversa direta ou um pedido de retorno. Usado na página e no pop-up. */
export function SocialContact({ children }: { children?: ReactNode }) {
  const moment = useUniverse((s) => s.socialMoment);
  const message = readyMessage(moment);
  return (
    <div className={styles.contact} data-hide-tracker>
      <div className={styles.direct}>
        {children}
        <a href={appointmentUrl} target="_blank" rel="noopener noreferrer" className={styles.book}>
          <CalendarDays size={20} aria-hidden="true" />{copy.button}
        </a>
        <p className={styles.small}>{copy.buttonHint}</p>
        <p className={styles.or}>{copy.writeTitle}</p>
        <ul className={styles.links}>
          <li><a href={whatsappHref(message)} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
          {copy.line && <li><a href={copy.line} target="_blank" rel="noopener noreferrer">LINE</a></li>}
          <li><a href="https://www.instagram.com/paloma.albieri" target="_blank" rel="noopener noreferrer">Instagram</a></li>
          <li><a href={`mailto:contato@palomaalbieri.com?subject=${encodeURIComponent('Social Media')}&body=${encodeURIComponent(message)}`}>E-mail</a></li>
        </ul>
      </div>
      <CallbackForm />
    </div>
  );
}

function CallbackForm() {
  const id = useId();
  const moment = useUniverse((s) => s.socialMoment);
  const setMoment = useUniverse((s) => s.setSocialMoment);
  const [channelId, setChannelId] = useState<Channel>('whatsapp');
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const [name, setName] = useState('');
  // Só envia depois de a página carregar; antes disso os dados não podem ir parar no endereço (GET).
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const started = useRef(false);
  const feedback = useRef<HTMLDivElement>(null);
  const channel = text.channels.find((item) => item.id === channelId) ?? text.channels[0];
  useEffect(() => { if (status === 'ok' || status === 'error') feedback.current?.focus(); }, [status]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const data = new FormData(event.currentTarget);
    const reply = String(data.get('reply') ?? '').trim();
    // Mesmo formulário da triagem oficial (public/__forms.html): só campos já registrados.
    const body = new URLSearchParams({
      'form-name': 'contact', lang: 'pt', track: 'social', triage_type: 'initial_triage', triage_depth: 'quick',
      source_path: window.location.pathname, website: String(data.get('website') ?? ''),
      name: name.trim(), preferred_contact: channel.label, information_consent: 'yes',
      ...(channel.id === 'email' ? { email: reply } : { other_contact: `${channel.label}: ${reply}` }),
      message: `Social Media. Momento: ${moment} Responder por: ${channel.label}, ${reply}`,
      ...getAttribution()
    });
    setStatus('sending');
    trackTriageSubmit(tracking);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch('/__forms.html', {
        method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: body.toString(), signal: controller.signal
      });
      if (!response.ok) { trackTriageError(tracking, 'http'); setStatus('error'); return; }
      trackTriageSuccess(tracking);
      setStatus('ok');
    } catch {
      trackTriageError(tracking, controller.signal.aborted ? 'timeout' : 'network');
      setStatus('error');
    } finally {
      window.clearTimeout(timeout);
    }
  }

  if (status === 'ok') {
    return (
      <div ref={feedback} tabIndex={-1} role="status" className={styles.card}>
        <h3>{text.success.title}</h3>
        <p>{channel.success}</p>
        <a href={appointmentUrl} target="_blank" rel="noopener noreferrer" className={styles.book}><CalendarDays size={20} aria-hidden="true" />{copy.button}</a>
      </div>
    );
  }

  return (
    <form className={styles.card} method="POST" action="/__forms.html" onSubmit={submit} aria-labelledby={`${id}-titulo`} aria-busy={status === 'sending'}
      onChange={() => { if (!started.current) { started.current = true; trackTriageStart(tracking); } }}>
      <h3 id={`${id}-titulo`}>{text.title}</h3>
      <p>{text.text}</p>
      <div hidden aria-hidden="true"><input type="text" name="website" tabIndex={-1} autoComplete="off" /></div>
      <fieldset>
        <legend>{text.moment}</legend>
        <div className={styles.chips}>
          {moments.map((item) => (
            <label key={item}><input type="radio" name="moment" value={item} required checked={moment === item} onChange={() => setMoment(item)} /><span>{item}</span></label>
          ))}
        </div>
      </fieldset>
      <label className={styles.field}><span>{text.name}</span>
        <input name="name" required minLength={2} autoComplete="given-name" value={name} onChange={(event) => setName(event.target.value)} />
      </label>
      <fieldset>
        <legend>{text.reply}</legend>
        <div className={styles.chips}>
          {text.channels.map((item) => (
            <label key={item.id}><input type="radio" name="channel" value={item.id} checked={channelId === item.id} onChange={() => setChannelId(item.id)} /><span>{item.label}</span></label>
          ))}
        </div>
      </fieldset>
      <label key={channel.id} className={styles.field}><span>{channel.field}</span>
        <input name="reply" required minLength={3} type={channel.type} autoComplete={channel.complete} />
      </label>
      <label className={styles.consent}>
        <input type="checkbox" name="information_consent" value="yes" required /><span>{text.consent}</span>
      </label>
      <button type="submit" className={styles.send} disabled={!ready || status === 'sending'}>{status === 'sending' ? text.sending : channel.submit}</button>
      <p className={styles.small}>{text.promise} <a href="/pt/privacidade">{text.privacy}</a></p>
      {status === 'error' && (
        <div ref={feedback} tabIndex={-1} role="alert" className={styles.error}>
          <p>{text.error.text}</p>
          <a href={whatsappHref(readyMessage(moment, name.trim()))} target="_blank" rel="noopener noreferrer">{text.error.button}</a>
        </div>
      )}
    </form>
  );
}
