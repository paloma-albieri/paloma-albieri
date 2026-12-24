import type { Locale } from '@/lib/i18n/config';
import { serviceById, serviceSummary, type ServiceId, type ServiceTrack } from './services';

/** Concierge por regras: parte do sintoma, nunca do nome do serviço. Não usa IA nem envia dados. */
export type NeedId = Exclude<ServiceId, 'diagnostico'> | 'incerto';
export type Scope = 'claro' | 'incerto';
export interface Answers { needs: NeedId[]; scope: Scope | null }

export const needIds: readonly NeedId[] = ['web', 'automacao', 'sistemas', 'direcao', 'incerto'];

/** Textos novos da recepção. A versão em japonês precisa de revisão nativa antes de publicar. */
export const receptionCopy = {
  pt: {
    name: 'Recepção', tag: 'Comece aqui', hint: 'Descobrir por onde começar',
    description: 'Conte o que está acontecendo no seu negócio e veja qual endereço faz sentido.',
    title: 'O que você precisa resolver?',
    lead: 'Você não precisa saber qual serviço pedir. Escolha o que se parece com o seu momento e a recepção mostra o caminho.',
    needsLegend: 'O que está acontecendo hoje?', needsHint: 'Pode marcar mais de uma opção.',
    uncertain: 'Ainda não sei identificar onde está o problema.',
    scopeLegend: 'Você já sabe o que precisa ser feito?',
    scope: { claro: 'Sim, já sei o que precisa ser feito.', incerto: 'Não, ainda preciso entender melhor.' },
    resultTitle: 'Caminho sugerido', service: 'Ver serviço completo', place: 'Visitar', next: 'Próximo passo: triagem gratuita',
    disclaimer: 'Esta é uma sugestão inicial. A triagem confirma o próximo passo com você.',
    paidTitle: 'Quando entra o diagnóstico pago', formTitle: 'Enviar para a triagem gratuita',
    formLead: 'Suas escolhas já entram na mensagem. Ajuste o texto como quiser.', calendar: 'Prefiro agendar uma conversa',
    message: 'O que está acontecendo:', othersTitle: 'Veio por outro motivo?', back: 'Voltar à praça', restart: 'Recomeçar'
  },
  jp: {
    name: '受付', tag: 'はじめての方へ', hint: '最初の一歩を見つける',
    description: '事業の状況に合わせて、合いそうなサービスをご案内します。',
    title: '解決したいことは何ですか？',
    lead: 'サービス名が分からなくても大丈夫です。今の状況に近いものを選ぶと、次に見るべき内容をご案内します。',
    needsLegend: '今の状況に近いものは？', needsHint: '複数選べます。',
    uncertain: '課題がどこにあるのか、まだ分からない。',
    scopeLegend: '何をすべきか、すでに決まっていますか？',
    scope: { claro: 'はい、やるべきことは決まっています。', incerto: 'いいえ、まず整理が必要です。' },
    resultTitle: 'ご提案する進め方', service: 'サービスの詳細を見る', place: '訪れる', next: '次のステップ：無料の初回相談',
    disclaimer: 'これは最初の目安です。次のステップは初回相談で一緒に確認します。',
    paidTitle: '有料診断が必要になる場合', formTitle: '無料の初回相談に送る',
    formLead: '選んだ内容がメッセージに入ります。自由に書き直せます。', calendar: '相談の日時を予約する',
    message: '現在の状況：', othersTitle: '', back: 'トップへ戻る', restart: '最初からやり直す'
  }
} satisfies Record<Locale, unknown>;

export const needLabel = (id: NeedId, lang: Locale) => (id === 'incerto' ? receptionCopy[lang].uncertain : serviceSummary(id, lang).need);

export interface Recommendation { services: ServiceId[]; diagnosis: boolean; track: ServiceTrack }

/** null enquanto faltar resposta. O diagnóstico só é indicado como possibilidade: quem decide é a triagem. */
export function recommend({ needs, scope }: Answers): Recommendation | null {
  if (!needs.length || (!scope && !needs.includes('incerto'))) return null;
  const chosen = needIds.filter((id): id is Exclude<NeedId, 'incerto'> => id !== 'incerto' && needs.includes(id));
  const diagnosis = scope === 'incerto' || needs.includes('incerto');
  const tracks = new Set(chosen.map((id) => serviceById(id).track));
  return { services: chosen.length ? chosen : ['diagnostico'], diagnosis, track: tracks.size === 1 ? [...tracks][0] : 'home' };
}

export function triageMessage({ needs, scope }: Answers, lang: Locale): string {
  if (!needs.length) return '';
  const copy = receptionCopy[lang];
  const lines = needIds.filter((id) => needs.includes(id)).map((id) => `- ${needLabel(id, lang)}`);
  return [copy.message, ...lines, ...(scope ? [copy.scopeLegend, `- ${copy.scope[scope]}`] : [])].join('\n');
}

/** As respostas viajam na URL só como códigos, sem texto do visitante. */
export function parseAnswers(params: { necessidade?: string | string[]; escopo?: string | string[] }): Answers {
  const raw = [params.necessidade ?? []].flat().join(',').split(',');
  const scope = params.escopo === 'claro' || params.escopo === 'incerto' ? params.escopo : null;
  return { needs: needIds.filter((id) => raw.includes(id)), scope };
}

export function receptionHref(lang: Locale, answers?: Answers): string {
  const base = `/${lang}/universo/recepcao`;
  if (!answers?.needs.length) return base;
  return `${base}?necessidade=${answers.needs.join(',')}${answers.scope ? `&escopo=${answers.scope}` : ''}#formulario`;
}
