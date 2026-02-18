import { MetadataRoute } from 'next';
import { getAllCategories } from '@/data/categories';
import { brands } from '@/data/brands';
import { lexiqueEntries } from '@/data/lexique';

const baseUrl = 'https://www.chaussures-de-securite.fr';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Pages statiques principales (haute priorité)
  const mainPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/categories`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/marques`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/normes`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
  ];

  // Pages catégories existantes (indexées par Google)
  const categories = getAllCategories();
  const categoryPages: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: `${baseUrl}/${cat.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // Pages marques
  const brandPages: MetadataRoute.Sitemap = brands.map((brand) => ({
    url: `${baseUrl}/marques/${brand.code}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  // Pages normes
  const normesPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/normes/tableau-s1-s2-s3`, priority: 0.8 },
    { url: `${baseUrl}/normes/s3`, priority: 0.8 },
    { url: `${baseUrl}/normes/s1p`, priority: 0.8 },
    { url: `${baseUrl}/normes/s5`, priority: 0.7 },
    { url: `${baseUrl}/normes/iso-20345`, priority: 0.7 },
    { url: `${baseUrl}/normes/electricien`, priority: 0.7 },
    { url: `${baseUrl}/normes/btp`, priority: 0.7 },
    { url: `${baseUrl}/normes/mecanicien`, priority: 0.7 },
  ].map((page) => ({
    ...page,
    lastModified: now,
    changeFrequency: 'monthly' as const,
  }));

  // Pages par genre
  const genderPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/homme`, priority: 0.8 },
    { url: `${baseUrl}/femme`, priority: 0.8 },
  ].map((page) => ({
    ...page,
    lastModified: now,
    changeFrequency: 'weekly' as const,
  }));

  // Pages par caractéristique
  const characteristicPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/legeres`, priority: 0.7 },
    { url: `${baseUrl}/confortables`, priority: 0.7 },
    { url: `${baseUrl}/montantes`, priority: 0.7 },
    { url: `${baseUrl}/basses`, priority: 0.7 },
    { url: `${baseUrl}/sans-lacets`, priority: 0.7 },
    { url: `${baseUrl}/orthopediques`, priority: 0.7 },
    { url: `${baseUrl}/esd`, priority: 0.7 },
    { url: `${baseUrl}/impermeables`, priority: 0.7 },
    { url: `${baseUrl}/respirantes`, priority: 0.7 },
    { url: `${baseUrl}/hiver`, priority: 0.7 },
    { url: `${baseUrl}/sans-metal`, priority: 0.7 },
  ].map((page) => ({
    ...page,
    lastModified: now,
    changeFrequency: 'monthly' as const,
  }));

  // Pages par métier
  const jobPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/cuisine`, priority: 0.7 },
    { url: `${baseUrl}/soudeur`, priority: 0.7 },
    { url: `${baseUrl}/agent-securite`, priority: 0.7 },
    { url: `${baseUrl}/bucheron`, priority: 0.7 },
    { url: `${baseUrl}/montagne`, priority: 0.7 },
  ].map((page) => ({
    ...page,
    lastModified: now,
    changeFrequency: 'monthly' as const,
  }));

  // Pages par style
  const stylePages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/elegantes`, priority: 0.7 },
    { url: `${baseUrl}/sport`, priority: 0.7 },
    { url: `${baseUrl}/noir`, priority: 0.7 },
    { url: `${baseUrl}/blanc`, priority: 0.7 },
  ].map((page) => ({
    ...page,
    lastModified: now,
    changeFrequency: 'monthly' as const,
  }));

  // Pages accessoires
  const accessoryPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/semelles`, priority: 0.6 },
    { url: `${baseUrl}/chaussettes`, priority: 0.6 },
    { url: `${baseUrl}/coques-securite`, priority: 0.6 },
  ].map((page) => ({
    ...page,
    lastModified: now,
    changeFrequency: 'monthly' as const,
  }));

  // Pages guides informationnels
  const guidePages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/obligatoire`, priority: 0.7 },
    { url: `${baseUrl}/remboursement`, priority: 0.7 },
    { url: `${baseUrl}/pictogramme`, priority: 0.6 },
    { url: `${baseUrl}/mal-aux-pieds`, priority: 0.6 },
    { url: `${baseUrl}/entretien`, priority: 0.6 },
    { url: `${baseUrl}/scholl`, priority: 0.5 },
    { url: `${baseUrl}/guide-tailles`, priority: 0.7 },
    { url: `${baseUrl}/faq`, priority: 0.6 },
  ].map((page) => ({
    ...page,
    lastModified: now,
    changeFrequency: 'monthly' as const,
  }));

  // Pages transactionnelles / achat
  const shoppingPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/magasin`, priority: 0.6 },
    { url: `${baseUrl}/pas-cher`, priority: 0.7 },
    { url: `${baseUrl}/meilleure`, priority: 0.7 },
    { url: `${baseUrl}/ou-acheter`, priority: 0.6 },
    { url: `${baseUrl}/haut-de-gamme`, priority: 0.6 },
  ].map((page) => ({
    ...page,
    lastModified: now,
    changeFrequency: 'weekly' as const,
  }));

  // Pages lexique
  const lexiquePages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/lexique`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
    ...lexiqueEntries.map((entry) => ({
      url: `${baseUrl}/lexique/${entry.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    })),
  ];

  // Pages légales et autres
  const legalPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/contact`, priority: 0.5 },
    { url: `${baseUrl}/mentions-legales`, priority: 0.3 },
    { url: `${baseUrl}/cgv`, priority: 0.3 },
    { url: `${baseUrl}/confidentialite`, priority: 0.3 },
    { url: `${baseUrl}/cookies`, priority: 0.3 },
    { url: `${baseUrl}/blog`, priority: 0.5 },
    { url: `${baseUrl}/recherche`, priority: 0.4 },
  ].map((page) => ({
    ...page,
    lastModified: now,
    changeFrequency: 'monthly' as const,
  }));

  return [
    ...mainPages,
    ...categoryPages,
    ...brandPages,
    ...normesPages,
    ...genderPages,
    ...characteristicPages,
    ...jobPages,
    ...stylePages,
    ...accessoryPages,
    ...guidePages,
    ...shoppingPages,
    ...lexiquePages,
    ...legalPages,
  ];
}
