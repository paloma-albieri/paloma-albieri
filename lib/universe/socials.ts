/** Perfis públicos da Paloma. href null = endereço ainda não informado: o objeto aparece, mas sem link. */
export interface Social { id: 'instagram' | 'tiktok' | 'linkedin' | 'youtube'; name: string; color: string; href: string | null; text: string }

export const socials: readonly Social[] = [
  { id: 'youtube', name: 'YouTube', color: '#B49A5F', href: null,
    text: 'Aqui ficam os vídeos mais longos, para ver com calma e café.' },
  { id: 'linkedin', name: 'LinkedIn', color: '#B49A5F', href: null,
    text: 'O lado profissional: estratégia, projetos e o que eu aprendo pelo caminho.' },
  { id: 'tiktok', name: 'TikTok', color: '#B49A5F', href: null,
    text: 'Vídeos curtos, ideias rápidas e um pouco da vida real.' },
  { id: 'instagram', name: 'Instagram', color: '#B49A5F', href: 'https://www.instagram.com/paloma.albieri',
    text: 'É lá que eu mostro os bastidores, os projetos e o dia a dia. Também é um bom lugar para me chamar.' }
];

/** Na casa, por enquanto: só Instagram, TikTok e LinkedIn. */
export const homeSocials = (['instagram', 'tiktok', 'linkedin'] as const).map((id) => socials.find((social) => social.id === id) as Social);
