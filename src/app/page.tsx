import Image from 'next/image';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import CategoryCard from '@/components/CategoryCard';
import { getFeaturedProducts } from '@/data/products';
import { getAllCategories } from '@/data/categories';
import { getImageUrl } from '@/lib/utils';

const caracteristiquesLinks = [
  { name: 'Légères', href: '/legeres', icon: '🪶', description: 'Moins de 500g' },
  { name: 'Confortables', href: '/confortables', icon: '☁️', description: 'Amorti premium' },
  { name: 'Montantes', href: '/montantes', icon: '🥾', description: 'Maintien cheville' },
  { name: 'Basses', href: '/basses', icon: '👟', description: 'Style basket' },
  { name: 'Respirantes', href: '/respirantes', icon: '💨', description: 'Mesh aéré' },
  { name: 'Imperméables', href: '/impermeables', icon: '💧', description: 'Gore-Tex' },
  { name: 'Sans lacets', href: '/sans-lacets', icon: '🔄', description: 'Enfilage rapide' },
  { name: 'ESD', href: '/esd', icon: '⚡', description: 'Anti-statique' },
];

const metiersLinks = [
  { name: 'Cuisine', href: '/cuisine', icon: '👨‍🍳', description: 'Antidérapantes SRC' },
  { name: 'Soudeur', href: '/soudeur', icon: '🔥', description: 'Résistantes chaleur' },
  { name: 'Agent sécurité', href: '/agent-securite', icon: '🛡️', description: 'Look professionnel' },
  { name: 'Bûcheron', href: '/bucheron', icon: '🪓', description: 'Anti-coupures' },
  { name: 'Montagne', href: '/montagne', icon: '⛰️', description: 'Isolation thermique' },
];

const guidesLinks = [
  { name: 'Chaussures obligatoires ?', href: '/obligatoire', description: 'Réglementation et obligations légales' },
  { name: 'Remboursement', href: '/remboursement', description: 'Prise en charge employeur ou CPAM' },
  { name: 'Entretien & lavage', href: '/entretien', description: 'Prolonger la durée de vie' },
  { name: 'Mal aux pieds', href: '/mal-aux-pieds', description: 'Solutions et conseils confort' },
  { name: 'Pictogrammes', href: '/pictogramme', description: 'Comprendre les symboles' },
  { name: 'Guide des tailles', href: '/guide-tailles', description: 'Bien choisir sa pointure' },
];

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();
  const categories = getAllCategories().slice(0, 6);

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[500px] md:h-[600px] bg-gray-900">
        <Image
          src={getImageUrl('hero')}
          alt="Chaussures de sécurité professionnelles"
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-transparent" />
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Votre sécurité,{' '}
              <span className="text-amber-500">notre priorité</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8">
              Découvrez notre sélection de chaussures de sécurité pour tous les
              métiers. Qualité, confort et protection au meilleur prix.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/categories"
                className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
              >
                Voir les produits
              </Link>
              <Link
                href="/normes"
                className="bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-8 rounded-lg transition-colors backdrop-blur"
              >
                Guide des normes
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="bg-white py-8 border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-3 justify-center">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-gray-900">Normes CE</p>
                <p className="text-sm text-gray-500">Produits certifiés</p>
              </div>
            </div>
            <div className="flex items-center gap-3 justify-center">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-gray-900">Livraison rapide</p>
                <p className="text-sm text-gray-500">48h en France</p>
              </div>
            </div>
            <div className="flex items-center gap-3 justify-center">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-gray-900">Satisfait ou remboursé</p>
                <p className="text-sm text-gray-500">30 jours</p>
              </div>
            </div>
            <div className="flex items-center gap-3 justify-center">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-gray-900">Conseil expert</p>
                <p className="text-sm text-gray-500">Service client dédié</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Par Genre - Quick access */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6">
            <Link href="/homme" className="group relative h-48 rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-500 group-hover:from-blue-700 group-hover:to-blue-600 transition-colors" />
              <div className="relative h-full flex items-center justify-between px-8">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">Homme</h3>
                  <p className="text-blue-100">Collection complète</p>
                </div>
                <span className="text-6xl opacity-30">👞</span>
              </div>
            </Link>
            <Link href="/femme" className="group relative h-48 rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-rose-500 group-hover:from-pink-700 group-hover:to-rose-600 transition-colors" />
              <div className="relative h-full flex items-center justify-between px-8">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">Femme</h3>
                  <p className="text-pink-100">Modèles adaptés</p>
                </div>
                <span className="text-6xl opacity-30">👠</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Nos catégories
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Trouvez la chaussure de sécurité adaptée à votre métier parmi notre
              large sélection de produits certifiés aux normes européennes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/categories"
              className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-semibold"
            >
              Voir toutes les catégories
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Par Caractéristique */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Par caractéristique
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Filtrez selon vos besoins : légèreté, confort, étanchéité...
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {caracteristiquesLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="bg-gray-50 hover:bg-amber-50 border border-gray-200 hover:border-amber-200 rounded-xl p-4 transition-colors group"
              >
                <span className="text-2xl mb-2 block">{link.icon}</span>
                <h3 className="font-semibold text-gray-900 group-hover:text-amber-600">{link.name}</h3>
                <p className="text-gray-500 text-sm">{link.description}</p>
              </Link>
            ))}
          </div>

          <div className="flex justify-center gap-4 mt-8">
            <Link href="/hiver" className="text-amber-600 hover:underline text-sm">Hiver</Link>
            <span className="text-gray-300">|</span>
            <Link href="/orthopediques" className="text-amber-600 hover:underline text-sm">Orthopédiques</Link>
            <span className="text-gray-300">|</span>
            <Link href="/sans-metal" className="text-amber-600 hover:underline text-sm">Sans métal</Link>
            <span className="text-gray-300">|</span>
            <Link href="/sport" className="text-amber-600 hover:underline text-sm">Sport</Link>
            <span className="text-gray-300">|</span>
            <Link href="/elegantes" className="text-amber-600 hover:underline text-sm">Élégantes</Link>
          </div>
        </div>
      </section>

      {/* Par Métier */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Par métier
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Des chaussures conçues pour les exigences spécifiques de chaque profession.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {metiersLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-xl p-5 text-center transition-colors group"
              >
                <span className="text-3xl mb-3 block">{link.icon}</span>
                <h3 className="font-semibold text-white group-hover:text-amber-400">{link.name}</h3>
                <p className="text-gray-500 text-xs mt-1">{link.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Nos meilleures ventes
              </h2>
              <p className="text-gray-600">
                Les chaussures de sécurité préférées de nos clients professionnels.
              </p>
            </div>
            <Link
              href="/meilleure"
              className="hidden md:inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-semibold"
            >
              Voir le top ventes
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Quick links achat */}
          <div className="flex flex-wrap justify-center gap-4 mt-10 pt-8 border-t border-gray-100">
            <Link href="/pas-cher" className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm hover:bg-green-100">Pas cher</Link>
            <Link href="/haut-de-gamme" className="px-4 py-2 bg-amber-50 text-amber-700 rounded-full text-sm hover:bg-amber-100">Haut de gamme</Link>
            <Link href="/ou-acheter" className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm hover:bg-blue-100">Où acheter ?</Link>
            <Link href="/magasin" className="px-4 py-2 bg-purple-50 text-purple-700 rounded-full text-sm hover:bg-purple-100">Magasins</Link>
          </div>
        </div>
      </section>

      {/* Guides & Conseils */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Guides & Conseils
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Tout ce que vous devez savoir sur les chaussures de sécurité.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {guidesLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow group"
              >
                <h3 className="font-semibold text-gray-900 group-hover:text-amber-600 mb-2">{link.name}</h3>
                <p className="text-gray-500 text-sm">{link.description}</p>
                <span className="inline-block mt-4 text-amber-600 text-sm font-medium">
                  Lire le guide →
                </span>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/normes" className="text-amber-600 hover:underline font-medium">
              Voir toutes les normes de sécurité →
            </Link>
          </div>
        </div>
      </section>

      {/* Accessoires */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Accessoires</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <Link href="/semelles" className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl hover:border-amber-300 transition-colors">
              <span className="text-3xl">🦶</span>
              <div>
                <h3 className="font-semibold text-gray-900">Semelles</h3>
                <p className="text-gray-500 text-sm">Confort & orthopédiques</p>
              </div>
            </Link>
            <Link href="/chaussettes" className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl hover:border-amber-300 transition-colors">
              <span className="text-3xl">🧦</span>
              <div>
                <h3 className="font-semibold text-gray-900">Chaussettes</h3>
                <p className="text-gray-500 text-sm">Techniques & confort</p>
              </div>
            </Link>
            <Link href="/coques-securite" className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl hover:border-amber-300 transition-colors">
              <span className="text-3xl">🛡️</span>
              <div>
                <h3 className="font-semibold text-gray-900">Coques</h3>
                <p className="text-gray-500 text-sm">Protection supplémentaire</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Couleurs */}
      <section className="py-12 border-t border-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">Par couleur</h2>
          <div className="flex justify-center gap-6">
            <Link href="/noir" className="flex items-center gap-2 text-gray-700 hover:text-amber-600">
              <span className="w-6 h-6 bg-gray-900 rounded-full border-2 border-gray-300"></span>
              Noires
            </Link>
            <Link href="/blanc" className="flex items-center gap-2 text-gray-700 hover:text-amber-600">
              <span className="w-6 h-6 bg-white rounded-full border-2 border-gray-300"></span>
              Blanches
            </Link>
          </div>
        </div>
      </section>

      {/* SEO Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Chaussures de Sécurité : Guide d'achat complet
            </h2>

            <div className="prose max-w-none text-gray-600">
              <p>
                Les <strong>chaussures de sécurité</strong> sont des équipements de
                protection individuelle (EPI) indispensables pour de nombreux métiers.
                Que vous travailliez sur un chantier, en cuisine, dans l'industrie ou
                dans le secteur médical, le choix d'une chaussure de sécurité adaptée
                est crucial pour votre protection quotidienne.
              </p>

              <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-4">
                Comment choisir sa chaussure de sécurité ?
              </h3>
              <p>
                Le choix d'une chaussure de sécurité dépend de plusieurs critères :
                l'environnement de travail, les risques identifiés, et le niveau de
                confort souhaité. Les normes <strong>S1, S1P, S2 et S3</strong> définissent
                les niveaux de protection requis selon les situations.
              </p>

              <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-4">
                Les différentes normes de sécurité
              </h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Norme S1</strong> : Embout de protection, propriétés
                  antistatiques, absorption d'énergie au talon
                </li>
                <li>
                  <Link href="/normes/s1p" className="text-amber-600 hover:underline">
                    <strong>Norme S1P</strong>
                  </Link> : S1 + semelle anti-perforation
                </li>
                <li>
                  <strong>Norme S2</strong> : S1 + résistance à la pénétration d'eau
                </li>
                <li>
                  <strong>Norme S3</strong> : S2 + semelle anti-perforation + semelle
                  à crampons
                </li>
                <li>
                  <Link href="/normes/s5" className="text-amber-600 hover:underline">
                    <strong>Norme S5</strong>
                  </Link> : Pour les bottes de sécurité imperméables
                </li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-4">
                Nos marques partenaires
              </h3>
              <p>
                Nous travaillons avec les meilleures marques du marché :
                <Link href="/marques/u-power" className="text-amber-600 hover:underline"> U-Power</Link>,
                <Link href="/marques/puma" className="text-amber-600 hover:underline"> Puma Safety</Link>,
                <Link href="/marques/caterpillar" className="text-amber-600 hover:underline"> Caterpillar</Link>,
                <Link href="/marques/timberland" className="text-amber-600 hover:underline"> Timberland Pro</Link>,
                <Link href="/marques/lemaitre" className="text-amber-600 hover:underline"> Lemaitre</Link>,
                <Link href="/marques/jallatte" className="text-amber-600 hover:underline"> Jallatte</Link>
                {' '}et bien d'autres. Toutes nos chaussures sont certifiées aux normes
                européennes et garantissent une protection optimale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-amber-500 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Besoin de conseils ?
          </h2>
          <p className="text-amber-100 mb-8 max-w-2xl mx-auto">
            Notre équipe d'experts est à votre disposition pour vous aider à
            choisir les chaussures de sécurité adaptées à votre métier.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-amber-600 font-semibold py-3 px-8 rounded-lg hover:bg-amber-50 transition-colors"
          >
            Contactez-nous
          </Link>
        </div>
      </section>
    </>
  );
}
