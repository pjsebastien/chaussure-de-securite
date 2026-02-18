import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  // Redirections pour les anciennes URLs
  async redirects() {
    return [
      // Redirections des anciennes URLs de recherche
      {
        source: '/recherche.php',
        destination: '/recherche',
        permanent: true,
      },
      // Redirections des anciennes catégories avec underscore
      {
        source: '/bottes_et_rangers_pompier_et_incendie-500.htm',
        destination: '/bottes-rangers-pompier-incendie',
        permanent: true,
      },
    ];
  },
  // Rewrites pour gérer les anciennes URLs .htm
  async rewrites() {
    return [
      // Pages lexique avec l'ancien format
      {
        source: '/lexique.php',
        destination: '/lexique',
      },
      // Redirections pour les définitions
      {
        source: '/definition-:term-:id.htm',
        destination: '/lexique/:term',
      },
    ];
  },
};

export default nextConfig;
