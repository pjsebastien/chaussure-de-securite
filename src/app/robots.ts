import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/recherche?'],
      },
    ],
    sitemap: 'https://www.chaussures-de-securite.fr/sitemap.xml',
  };
}
