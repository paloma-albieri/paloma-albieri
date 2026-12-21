/** Perfis públicos da Paloma. href null = endereço ainda não informado: o objeto aparece, mas sem link. */
export interface Social { id: 'instagram' | 'tiktok' | 'linkedin' | 'youtube'; name: string; color: string; href: string | null; text: string }

export const socials: readonly Social[] = [
  { id: 'youtube', name: 'YouTube', color: '#E2856E', href: null,
    text: 'Aqui ficam os vídeos mais longos, para ver com calma e café.' },
  { id: 'linkedin', name: 'LinkedIn', color: '#7A9CC6', href: null,
    text: 'O lado profissional: estratégia, projetos e o que eu aprendo pelo caminho.' },
  { id: 'tiktok', name: 'TikTok', color: '#8FB7A8', href: null,
    text: 'Vídeos curtos, ideias rápidas e um pouco da vida real.' },
  { id: 'instagram', name: 'Instagram', color: '#EE97A8', href: 'https://www.instagram.com/paloma.albieri',
    text: 'É lá que eu mostro os bastidores, os projetos e o dia a dia. Também é um bom lugar para me chamar.' }
];
