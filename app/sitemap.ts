import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://palomaalbieri.com';
  const paths = [
    '/pt',
    '/jp',
    '/pt/privacidade',
    '/jp/privacidade',
    '/pt/servicos',
    '/jp/servicos',
    '/pt/servicos/sites-experiencias-web',
    '/jp/servicos/sites-experiencias-web',
    '/pt/presenca',
    '/jp/presenca',
    '/pt/estrutura',
    '/jp/estrutura',
    '/pt/triagem',
    '/jp/triagem',
    '/pt/diagnostico',
    '/jp/diagnostico',
    '/pt/portfolio',
    '/jp/portfolio',
    '/pt/portfolio/paloma-albieri',
    '/jp/portfolio/paloma-albieri'
  ];

  return paths.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date()
  }));
}
