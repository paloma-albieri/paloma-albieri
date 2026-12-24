/** Perfis públicos da Paloma. href null = endereço ainda não informado: o objeto aparece, mas sem link. */
export interface Social { id: 'instagram' | 'tiktok' | 'linkedin' | 'youtube'; name: string; color: string; href: string | null; text: string }

export const socials: readonly Social[] = [
  { id: 'youtube', name: 'YouTube', color: '#B49A5F', href: null,
    text: 'Para as histórias que não cabem em trinta segundos. Prepare um café, porque aqui podemos conversar com mais calma.' },
  { id: 'linkedin', name: 'LinkedIn', color: '#B49A5F', href: 'https://www.linkedin.com/in/paloma-albieri/',
    text: 'Meu lado profissional, sem a necessidade de fingir que sou outra pessoa de segunda a sexta.' },
  { id: 'tiktok', name: 'TikTok', color: '#B49A5F', href: 'https://www.tiktok.com/@palomaalbieri',
    text: 'Ideias rápidas, momentos espontâneos e tudo aquilo que merece ser compartilhado antes que eu mude de assunto.' },
  { id: 'instagram', name: 'Instagram', color: '#B49A5F', href: 'https://www.instagram.com/paloma.albieri',
    text: 'Projetos, bastidores e um pouco da vida como ela realmente é. Se quiser me conhecer melhor ou iniciar uma conversa, este é um ótimo lugar.' }
];

/** Na casa, por enquanto: só Instagram, TikTok e LinkedIn. */
export const homeSocials = (['instagram', 'tiktok', 'linkedin'] as const).map((id) => socials.find((social) => social.id === id) as Social);
