import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
  }).format(price);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function getImageUrl(path: string, fallback: string = 'shoe'): string {
  // Utiliser des images Unsplash libres de droit
  const unsplashImages: Record<string, string> = {
    // Images catégories
    'chantier': 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    'sabots': 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800&q=80',
    'pompier': 'https://images.unsplash.com/photo-1582139329536-e7284fece509?w=800&q=80',
    'baskets': 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
    'cuisine': 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
    'bottes': 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800&q=80',
    'rangers': 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=800&q=80',
    'medical': 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=800&q=80',
    'bucheron': 'https://images.unsplash.com/photo-1516733968668-dbdce39c0651?w=800&q=80',
    'sandales': 'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=800&q=80',
    'shoe': 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80',
    'hero': 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80',

    // Images blog BTP / Travaux
    'btp-chantier': 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80', // Gros chantier de construction
    'ouvrier-btp': 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80', // Ouvrier sur chantier
    'construction': 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80', // Construction bâtiment
    'electricien': 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80', // Travaux électriques
    'entretien': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80', // Nettoyage/entretien
    'industrie': 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=800&q=80', // Usine/industrie
    'logistique': 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80', // Entrepôt logistique
    'normes-securite': 'https://images.unsplash.com/photo-1590959651373-a3db0f38a961?w=800&q=80', // EPI sécurité
    'travaux': 'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?w=800&q=80', // Travaux publics
    'mecanicien': 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&q=80', // Atelier mécanique
  };

  // Chercher une correspondance dans le path
  for (const [key, url] of Object.entries(unsplashImages)) {
    if (path.toLowerCase().includes(key)) {
      return url;
    }
  }

  return unsplashImages[fallback] || unsplashImages['shoe'];
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trim() + '...';
}
