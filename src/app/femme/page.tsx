import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { getImageUrl } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Chaussures de Sécurité Femme - Confort & Style | Livraison Gratuite',
  description: 'Chaussures de sécurité femme : baskets légères, modèles féminins S1P et S3. Design moderne, confort optimal. U-Power, Lemaitre, Parade. Livraison gratuite dès 100€.',
  keywords: 'chaussures de sécurité femme, chaussure sécurité femme, basket sécurité femme, chaussure travail femme',
};

const featuredProducts = products.slice(0, 8);

const categories = [
  {
    name: 'Baskets de Sécurité Femme',
    description: 'Style sportif et légèreté',
    href: '/baskets-securite',
    image: 'baskets',
  },
  {
    name: 'Chaussures Basses Femme',
    description: 'Confort et discrétion au quotidien',
    href: '/basses',
    image: 'shoe',
  },
  {
    name: 'Chaussures Élégantes Femme',
    description: 'Style habillé avec protection',
    href: '/elegantes',
    image: 'shoe',
  },
  {
    name: 'Sabots Médicaux Femme',
    description: 'Idéal santé et restauration',
    href: '/sabots-securite-sabot-travail-c818',
    image: 'medical',
  },
];

const advantages = [
  {
    icon: '👠',
    title: 'Design Féminin',
    description: 'Modèles pensés pour les femmes, pas des versions réduites',
  },
  {
    icon: '🪶',
    title: 'Ultra-Légères',
    description: 'Sélection de modèles légers pour le confort quotidien',
  },
  {
    icon: '↩️',
    title: 'Retours 30 Jours',
    description: 'Essayez vos chaussures, retour gratuit si elles ne conviennent pas',
  },
  {
    icon: '📏',
    title: 'Du 35 au 42',
    description: 'Large gamme de pointures féminines disponibles',
  },
];

export default function ChaussuresFemme() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Chaussures de Sécurité Femme</li>
          </ol>
        </nav>

        {/* Hero Section */}
        <header className="relative rounded-2xl overflow-hidden mb-12">
          <div className="absolute inset-0 bg-gradient-to-r from-rose-600 to-amber-500" />
          <div className="relative py-16 px-8 md:py-24 md:px-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Chaussures de Sécurité<br />
              <span className="text-rose-100">Femme</span>
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mb-8">
              Des chaussures de sécurité conçues pour les femmes : design féminin,
              pointures adaptées et confort optimal sans compromis sur la protection.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="#produits"
                className="bg-white text-rose-600 hover:bg-rose-50 font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Voir les produits
              </Link>
              <Link
                href="/guide-tailles"
                className="bg-white/20 hover:bg-white/30 text-white font-semibold py-3 px-6 rounded-lg transition-colors backdrop-blur"
              >
                Guide des tailles
              </Link>
            </div>
          </div>
        </header>

        {/* Avantages */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {advantages.map((advantage, index) => (
            <div key={index} className="bg-rose-50 rounded-xl p-4 text-center">
              <span className="text-3xl mb-2 block">{advantage.icon}</span>
              <h3 className="font-semibold text-gray-900 text-sm">{advantage.title}</h3>
              <p className="text-gray-500 text-xs mt-1">{advantage.description}</p>
            </div>
          ))}
        </section>

        {/* Categories */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Nos catégories pour femme
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="group relative rounded-xl overflow-hidden aspect-[4/3]"
              >
                <Image
                  src={getImageUrl(category.image)}
                  alt={category.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-bold group-hover:text-rose-300 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-gray-300 text-sm">{category.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Products */}
        <section id="produits" className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Chaussures de sécurité femme populaires
            </h2>
            <Link href="/categories" className="text-amber-600 hover:text-amber-700 font-medium">
              Voir tout →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Guide spécial femme */}
        <section className="bg-gradient-to-br from-rose-50 to-amber-50 rounded-2xl p-8 mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Chaussures de sécurité femme : nos conseils
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Choisir la bonne pointure
              </h3>
              <p className="text-gray-600 mb-4">
                Les chaussures de sécurité femme sont disponibles du 35 au 42.
                Contrairement aux anciens modèles "unisexes", nos chaussures sont
                conçues avec une forme adaptée au pied féminin (chaussant plus étroit,
                voûte plantaire différente).
              </p>

              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Légèreté et confort
              </h3>
              <p className="text-gray-600 mb-4">
                Les femmes recherchent souvent des modèles plus légers. Bonne nouvelle :
                les nouvelles technologies (coques composites, semelles en EVA) permettent
                d'avoir des chaussures de sécurité pesant moins de 500g !
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Style et protection
              </h3>
              <p className="text-gray-600 mb-4">
                Fini les chaussures de sécurité "masculines" ! De nombreuses marques
                proposent désormais des modèles féminins avec des couleurs variées
                et des designs modernes, tout en respectant les normes de protection.
              </p>

              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Métiers concernés
              </h3>
              <p className="text-gray-600">
                Industrie, logistique, BTP, santé, restauration, laboratoires...
                Quel que soit votre secteur, vous trouverez des chaussures de
                sécurité femme adaptées à votre activité.
              </p>
            </div>
          </div>
        </section>

        {/* Marques */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Marques avec gamme femme
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {['U-Power', 'Lemaitre', 'Parade', 'S24', 'Shoes for Crews', 'Safety Jogger'].map((brand) => (
              <Link
                key={brand}
                href={`/marques/${brand.toLowerCase().replace(' ', '-').replace(' ', '-')}`}
                className="bg-white border border-gray-200 rounded-xl p-4 text-center hover:border-rose-400 hover:shadow-md transition-all"
              >
                <span className="font-medium text-gray-900">{brand}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Questions fréquentes - Chaussures femme
          </h2>
          <div className="space-y-4">
            <details className="bg-white border border-gray-200 rounded-xl p-4 group">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                Les chaussures de sécurité femme sont-elles différentes des hommes ?
                <span className="text-rose-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-gray-600 mt-3">
                Oui ! Les modèles femme ont une forme adaptée au pied féminin : chaussant
                plus étroit, talon mieux ajusté, voûte plantaire différente. Ce ne sont
                pas de simples versions "petite taille" des modèles homme.
              </p>
            </details>
            <details className="bg-white border border-gray-200 rounded-xl p-4 group">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                Existe-t-il des chaussures de sécurité élégantes pour femme ?
                <span className="text-rose-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-gray-600 mt-3">
                Absolument ! De nombreuses marques proposent des modèles au design soigné,
                parfois proches de chaussures de ville. Idéal pour les métiers avec contact
                client tout en nécessitant une protection.
              </p>
            </details>
            <details className="bg-white border border-gray-200 rounded-xl p-4 group">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                Quel poids pour une chaussure de sécurité femme légère ?
                <span className="text-rose-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-gray-600 mt-3">
                Les modèles les plus légers pèsent entre 350g et 500g par chaussure.
                Privilégiez les coques composites (non métalliques) et les semelles
                en EVA pour un maximum de légèreté.
              </p>
            </details>
            <details className="bg-white border border-gray-200 rounded-xl p-4 group">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                Quelles pointures sont disponibles ?
                <span className="text-rose-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-gray-600 mt-3">
                La plupart des modèles femme sont disponibles du 35 au 42. Certaines
                marques proposent également des pointures plus petites (34) ou plus
                grandes (43-44) pour répondre à tous les besoins.
              </p>
            </details>
          </div>
        </section>

        {/* SEO Content */}
        <section className="prose prose-gray max-w-none">
          <h2>Chaussures de sécurité femme : le guide complet</h2>
          <p>
            Les <strong>chaussures de sécurité femme</strong> ont considérablement évolué ces dernières années.
            Fini le temps où les femmes devaient se contenter de modèles masculins en petite taille !
            Aujourd'hui, les fabricants proposent des gammes spécifiquement conçues pour les pieds
            féminins, avec une morphologie et un design adaptés.
          </p>
          <p>
            Notre sélection de <strong>chaussures de travail femme</strong> comprend des modèles pour tous
            les métiers : baskets de sécurité légères pour l'industrie et la logistique, sabots pour
            la santé et la restauration, chaussures élégantes pour les métiers avec contact client,
            et modèles techniques pour le BTP.
          </p>
          <h3>Les avantages des chaussures de sécurité femme</h3>
          <ul>
            <li><strong>Chaussant adapté</strong> : forme du pied féminin respectée</li>
            <li><strong>Légèreté</strong> : modèles optimisés pour réduire la fatigue</li>
            <li><strong>Design moderne</strong> : couleurs et styles variés</li>
            <li><strong>Confort optimal</strong> : semelles ergonomiques et amorti</li>
          </ul>
          <p>
            Toutes nos chaussures sont conformes à la norme EN ISO 20345. Vous trouverez des modèles
            S1, S1P, S2 et S3 selon vos besoins de protection. N'hésitez pas à consulter notre
            guide des normes pour choisir la protection adaptée à votre métier.
          </p>
        </section>
      </div>
    </div>
  );
}
