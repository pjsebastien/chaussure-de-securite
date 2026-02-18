import { Category } from '@/types';

export const categories: Category[] = [
  {
    id: 'c810',
    slug: 'chaussures-securite-travail-chantier-c810',
    oldUrl: '/chaussures-securite-travail-chantier-c810',
    name: 'Chaussures de Sécurité Chantier',
    description: 'Découvrez notre sélection de chaussures de sécurité pour le BTP et les chantiers. Protection S3, semelles anti-perforation, coque de protection. Confort et sécurité pour tous les professionnels du bâtiment.',
    image: '/images/categories/chantier.jpg',
    productCount: 156,
  },
  {
    id: 'c818',
    slug: 'sabots-securite-sabot-travail-c818',
    oldUrl: '/sabots-securite-sabot-travail-c818',
    name: 'Sabots de Sécurité',
    description: 'Sabots de sécurité professionnels pour la cuisine, le médical et l\'industrie agroalimentaire. Antidérapants, faciles à nettoyer et conformes aux normes en vigueur.',
    image: '/images/categories/sabots.jpg',
    productCount: 48,
  },
  {
    id: 'c500',
    slug: 'bottes-rangers-pompier-incendie',
    oldUrl: '/bottes_et_rangers_pompier_et_incendie-500.htm',
    name: 'Bottes et Rangers Pompier',
    description: 'Bottes et rangers spécialement conçues pour les sapeurs-pompiers et les services d\'incendie. Résistantes au feu, imperméables et conformes aux normes de sécurité.',
    image: '/images/categories/pompier.jpg',
    productCount: 32,
  },
  {
    id: 'c820',
    slug: 'baskets-securite',
    oldUrl: '/baskets-securite-c820',
    name: 'Baskets de Sécurité',
    description: 'Baskets de sécurité légères et confortables. Design moderne, protection optimale. Idéales pour la logistique, l\'industrie et les métiers actifs.',
    image: '/images/categories/baskets.jpg',
    productCount: 89,
  },
  {
    id: 'c830',
    slug: 'chaussures-cuisine-restauration',
    oldUrl: '/chaussures-cuisine-restauration-c830',
    name: 'Chaussures Cuisine & Restauration',
    description: 'Chaussures professionnelles antidérapantes pour les métiers de la restauration. Confort longue durée, résistantes aux graisses et faciles d\'entretien.',
    image: '/images/categories/cuisine.jpg',
    productCount: 67,
  },
  {
    id: 'c840',
    slug: 'bottes-securite',
    oldUrl: '/bottes-securite-c840',
    name: 'Bottes de Sécurité',
    description: 'Bottes de sécurité pour tous les environnements. Protection contre l\'eau, le froid et les risques mécaniques. Large choix de modèles S3, S4 et S5.',
    image: '/images/categories/bottes.jpg',
    productCount: 54,
  },
  {
    id: 'c850',
    slug: 'rangers-securite',
    oldUrl: '/rangers-securite-c850',
    name: 'Rangers de Sécurité',
    description: 'Rangers de sécurité pour les professionnels de la sécurité, forces de l\'ordre et agents. Robustes, confortables et conformes aux exigences du terrain.',
    image: '/images/categories/rangers.jpg',
    productCount: 41,
  },
  {
    id: 'c860',
    slug: 'chaussures-medicales',
    oldUrl: '/chaussures-medicales-c860',
    name: 'Chaussures Médicales',
    description: 'Chaussures et sabots pour le personnel médical et paramédical. Confort optimal pour les longues journées, antidérapantes et faciles à désinfecter.',
    image: '/images/categories/medical.jpg',
    productCount: 38,
  },
  {
    id: 'c870',
    slug: 'chaussures-elagage-bucheron',
    oldUrl: '/chaussures-elagage-bucheron-c870',
    name: 'Chaussures Élagage & Bûcheron',
    description: 'Chaussures et bottes anti-coupures pour les professionnels de l\'élagage et du travail forestier. Protection classe 1, 2 ou 3 selon vos besoins.',
    image: 'https://images.unsplash.com/photo-1598970434795-0c54fe7c0642?w=800&q=80',
    productCount: 28,
  },
  {
    id: 'c880',
    slug: 'sandales-securite',
    oldUrl: '/sandales-securite-c880',
    name: 'Sandales de Sécurité',
    description: 'Sandales de sécurité aérées pour les environnements chauds. Protection S1P avec coque et semelle anti-perforation, tout en gardant le pied au frais.',
    image: '/images/categories/sandales.jpg',
    productCount: 22,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find(c => c.slug === slug || c.oldUrl === `/${slug}`);
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find(c => c.id === id);
}

export function getAllCategories(): Category[] {
  return categories;
}
