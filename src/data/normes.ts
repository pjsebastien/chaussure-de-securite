import { Norme } from '@/types';

export const normes: Norme[] = [
  {
    id: 'esd-61340',
    slug: 'norme-en-iso-61340-4-3~320',
    oldUrl: '/norme-en-iso-61340-4-3~320.htm',
    code: 'EN 61340-4-3',
    name: 'Norme ESD',
    description: `La norme EN 61340-4-3 définit les exigences pour les chaussures de protection contre les décharges électrostatiques (ESD).

## Résistance électrique requise

Les chaussures ESD doivent présenter une résistance électrique comprise entre **10⁵ Ω et 10⁸ Ω** (100 kΩ à 100 MΩ).

## Applications

- Industrie électronique
- Salles blanches
- Assemblage de composants sensibles
- Zones ATEX

## Symbole

Les chaussures conformes portent le pictogramme ESD jaune et noir.`,
  },
  {
    id: 's1',
    slug: 'norme-s1',
    oldUrl: '/norme-s1.htm',
    code: 'EN ISO 20345 S1',
    name: 'Norme S1',
    description: `La norme S1 définit les exigences de base pour les chaussures de sécurité à usage professionnel.

## Exigences S1

- Embout de protection 200J
- Résistance aux hydrocarbures
- Propriétés antistatiques
- Absorption d'énergie au talon
- Tige fermée

## Environnements adaptés

- Intérieur sec
- Industrie légère
- Logistique
- Artisanat`,
  },
  {
    id: 's1p',
    slug: 'norme-s1p',
    oldUrl: '/norme-s1p.htm',
    code: 'EN ISO 20345 S1P',
    name: 'Norme S1P',
    description: `La norme S1P ajoute une protection anti-perforation aux exigences S1.

## Exigences S1P

- Toutes les exigences S1
- Semelle anti-perforation (≥1100N)

## Applications

- BTP (intérieur)
- Maintenance
- Industrie métallurgique
- Environnements avec risque de perforation`,
  },
  {
    id: 's2',
    slug: 'norme-s2',
    oldUrl: '/norme-s2.htm',
    code: 'EN ISO 20345 S2',
    name: 'Norme S2',
    description: `La norme S2 ajoute une résistance à la pénétration d'eau aux exigences S1.

## Exigences S2

- Toutes les exigences S1
- Résistance à la pénétration d'eau (60 min)

## Applications

- Agroalimentaire
- Environnements humides
- Extérieur occasionnel`,
  },
  {
    id: 's3',
    slug: 'norme-s3',
    oldUrl: '/norme-s3.htm',
    code: 'EN ISO 20345 S3',
    name: 'Norme S3',
    description: `La norme S3 est la plus complète pour les chaussures de sécurité classiques.

## Exigences S3

- Toutes les exigences S2
- Semelle anti-perforation
- Semelle à crampons

## Applications

- BTP
- Chantiers
- Industrie lourde
- Travaux en extérieur`,
  },
  {
    id: 'src',
    slug: 'norme-src',
    oldUrl: '/norme-src.htm',
    code: 'EN ISO 20345 SRC',
    name: 'Norme SRC (Antidérapant)',
    description: `La norme SRC certifie la résistance au glissement maximale.

## Tests SRC

- **SRA** : Sol céramique + eau savonneuse
- **SRB** : Sol acier + glycérine
- **SRC** : SRA + SRB combinés

## Coefficient de friction

La semelle doit atteindre un coefficient de friction minimum selon les conditions de test normalisées.`,
  },
];

export function getNormeBySlug(slug: string): Norme | undefined {
  const cleanSlug = slug.replace(/\.htm$/, '');
  return normes.find(n =>
    n.slug === cleanSlug ||
    n.slug === slug ||
    n.oldUrl === `/${cleanSlug}.htm` ||
    n.oldUrl === `/${slug}`
  );
}

export function getAllNormes(): Norme[] {
  return normes;
}
