'use client';

import Script from 'next/script';
import { useEffect, useId, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { getAttribution, getConsent, initializeAnalytics, setConsent, trackCalendarOpen, trackContactClick, trackPageView, type Consent } from '@/lib/tracking';

export function Analytics({ measurementId }: { measurementId: string }) {
  const language = useLocale();
  const t = useTranslations('analytics');
  const pathname = usePathname();
  const [choice, setChoice] = useState<Consent | null>(null);
  const [ready, setReady] = useState(false);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const dialogId = useId();
  const lastPage = useRef('');
  const configured = /^G-[A-Z0-9]+$/.test(measurementId);
  const modalOpen = ready && configured && (preferencesOpen || (choice === null && !dismissed));

  useEffect(() => {
    const element = dialog.current;
    if (!modalOpen || !element) return;
    if (!element.open) element.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      if (element.open) element.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [modalOpen]);

  useEffect(() => {
    getAttribution();
    const stored = getConsent();
    if (stored) setConsent(stored);
    setChoice(stored);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!configured || choice !== 'granted') { lastPage.current = ''; return; }
    initializeAnalytics(measurementId);
    if (lastPage.current !== pathname) {
      trackPageView(language);
      lastPage.current = pathname;
    }
  }, [choice, configured, language, measurementId, pathname]);

  useEffect(() => {
    function click(event: MouseEvent) {
      const anchor = event.target instanceof Element ? event.target.closest('a') : null;
      if (!anchor || event.defaultPrevented) return;
      const href = anchor.getAttribute('href') || '';
      let url: URL;
      try { url = new URL(href, window.location.href); } catch { return; }
      if (url.hostname === 'wa.me' || url.hostname === 'api.whatsapp.com') trackContactClick('whatsapp', language);
      else if (url.protocol === 'mailto:') trackContactClick('email', language);
      else if (url.hostname === 'calendar.google.com' || url.hostname === 'calendar.app.google') trackCalendarOpen(language, 'google');
      else if (url.hash === '#agenda') trackCalendarOpen(language, 'section');
    }
    document.addEventListener('click', click);
    return () => document.removeEventListener('click', click);
  }, [language]);

  function choose(consent: Consent) {
    setConsent(consent);
    setChoice(consent);
    setPreferencesOpen(false);
    setDismissed(true);
  }

  function dismiss() {
    setPreferencesOpen(false);
    setDismissed(true);
  }

  if (!ready || !configured) return null;
  return (
    <>
      {choice === 'granted' && process.env.NODE_ENV === 'production' && (
        <Script id="google-analytics" src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
      )}
      <dialog ref={dialog} aria-labelledby={`${dialogId}-title`} aria-describedby={`${dialogId}-description`}
        onCancel={dismiss}
        className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-sm border border-line bg-paper-light p-6 text-ink-dark shadow-xl backdrop:bg-black/60 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id={`${dialogId}-title`} className="font-serif text-2xl font-semibold leading-tight sm:text-3xl">{t('title')}</h2>
          <button type="button" onClick={dismiss} aria-label={t('close')} title={t('close')}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-line hover:border-shock">
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <p id={`${dialogId}-description`} className="mt-5 text-sm leading-relaxed">{t('description')}</p>
        <a href={`/${language}/privacidade`} onClick={dismiss} className="mt-4 inline-block text-sm underline underline-offset-4">{t('privacy')}</a>
        <div className="mt-6 grid gap-3">
          <button type="button" onClick={() => choose('granted')} className="min-h-12 rounded-sm border border-shock bg-paper-rose px-4 py-3 text-sm font-semibold">{t('accept')}</button>
          <button type="button" onClick={() => choose('denied')} className="min-h-12 rounded-sm border border-line px-4 py-3 text-sm">{t('reject')}</button>
        </div>
      </dialog>
      <div className="border-t border-line bg-paper px-6 py-3 text-center text-ink">
        <button type="button" onClick={() => setPreferencesOpen(true)} className="min-h-11 text-xs underline underline-offset-4">{t('preferences')}</button>
      </div>
    </>
  );
}
