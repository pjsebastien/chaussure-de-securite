export interface Product {
  id: string;
  slug: string;
  oldUrl: string;
  name: string;
  brand: string;
  brandCode: string;
  category: string;
  categorySlug: string;
  description: string;
  features: string[];
  norme: string;
  price: number;
  originalPrice?: number;
  image: string;
  inStock: boolean;
  keywords: string[];
  colors?: string[];
  style?: string;
}

export interface Category {
  id: string;
  slug: string;
  oldUrl: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
  parentCategory?: string;
}

export interface LexiqueEntry {
  id: number;
  slug: string;
  oldUrl: string;
  term: string;
  definition: string;
  relatedTerms?: string[];
  category?: string;
}

export interface Brand {
  code: string;
  name: string;
  logo?: string;
  description: string;
  seoTitle?: string;
  seoDescription?: string;
  isInformational?: boolean;
}

export interface Norme {
  id: string;
  slug: string;
  oldUrl: string;
  code: string;
  name: string;
  description: string;
}

export interface SearchFilter {
  fermeture?: string;
  marque?: string;
  norme?: string;
  taille?: string;
  thematique?: string;
  souscategorie?: string;
}
