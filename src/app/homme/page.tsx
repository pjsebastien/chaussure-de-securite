import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { getImageUrl } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Chaussures de Sécurité Homme - Large Choix S1P, S3 | Livraison Gratuite',
  description: 'Découvrez notre sélection de chaussures de sécurité homme : baskets, montantes, légères. Normes S1P, S3. Grandes marques : U-Power, Puma, Caterpillar. Livraison gratuite dès 100€.',
  keywords: 'chaussure de sécurité homme, chaussures sécurité homme, basket sécurité homme, chaussure travail homme',
};

const featuredProducts = products.slice(0, 8);

const categories = [
  {
    name: 'Baskets de Sécurité Homme',
    description: 'Style sportif et protection optimale',
    href: '/baskets-securite',
    image: 'baskets',
  },
  {
    name: 'Chaussures Montantes Homme',
    description: 'Maintien de la cheville et protection renforcée',
    href: '/chaussures-securite-travail-chantier-c810',
    image: 'chantier',
  },
  {
    name: 'Chaussures Légères Homme',
    description: 'Confort et légèreté pour les longues journées',
    href: '/legeres',
    image: 'baskets',
  },
  {
    name: 'Bottes de Sécurité Homme',
    description: 'Protection maximale pour environnements difficiles',
    href: '/bottes-securite',
    image: 'bottes',
  },
];

const advantages = [
  {
    icon: '🛡️',
    title: 'Protection Certifiée',
    description: 'Toutes nos chaussures sont conformes aux normes EN ISO 20345',
  },
  {
    icon: '🚚',
    title: 'Livraison Gratuite',
    description: 'Dès 100€ d\'achat, livraison offerte en France métropolitaine',
  },
  {
    icon: '↩️',
    title: 'Retours 30 Jours',
    description: 'Essayez vos chaussures, retour gratuit si elles ne conviennent pas',
  },
  {
    icon: '💳',
    title: 'Paiement Sécurisé',
    description: 'CB, PayPal, virement. Paiement 100% sécurisé',
  },
];

export default function ChaussuresHomme() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Chaussures de Sécurité Homme</li>
          </ol>
        </nav>

        {/* Hero Section */}
        <header className="relative rounded-2xl overflow-hidden mb-12">
          <div className="absolute inset-0">
            <Image
              src={getImageUrl('btp-chantier')}
              alt="Chaussures de sécurité homme"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/70 to-transparent" />
          </div>
          <div className="relative py-16 px-8 md:py-24 md:px-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Chaussures de Sécurité<br />
              <span className="text-amber-400">Homme</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mb-8">
              Découvrez notre large sélection de chaussures de sécurité pour homme.
              Baskets, montantes, légères... trouvez le modèle adapté à votre métier.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="#produits"
                className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Voir les produits
              </Link>
              <Link
                href="/normes"
                className="bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-6 rounded-lg transition-colors backdrop-blur"
              >
                Guide des normes
              </Link>
            </div>
          </div>
        </header>

        {/* Avantages */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {advantages.map((advantage, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-4 text-center">
              <span className="text-3xl mb-2 block">{advantage.icon}</span>
              <h3 className="font-semibold text-gray-900 text-sm">{advantage.title}</h3>
              <p className="text-gray-500 text-xs mt-1">{advantage.description}</p>
            </div>
          ))}
        </section>

        {/* Categories */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Nos catégories pour homme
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
                  <h3 className="text-white font-bold group-hover:text-amber-400 transition-colors">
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
              Chaussures de sécurité homme populaires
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

        {/* Guide d'achat */}
        <section className="bg-gray-50 rounded-2xl p-8 mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Comment choisir ses chaussures de sécurité homme ?
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                1. Identifiez vos besoins
              </h3>
              <p className="text-gray-600 mb-4">
                Le choix de vos chaussures de sécurité dépend de votre environnement de travail.
                Pour le BTP, privilégiez les normes S3 avec protection anti-perforation.
                Pour la logistique, des baskets S1P légères seront plus adaptées.
              </p>

              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                2. Choisissez la bonne norme
              </h3>
              <p className="text-gray-600 mb-4">
                <strong>S1P</strong> : Coque de protection + antistatique + absorption des chocs + anti-perforation<br />
                <strong>S3</strong> : S1P + résistance à l'eau + semelle crantée<br />
                <strong>S5</strong> : Pour les milieux humides (bottes)
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                3. Pensez au confort
              </h3>
              <p className="text-gray-600 mb-4">
                Vous portez vos chaussures toute la journée. Optez pour des modèles avec
                semelles ergonomiques, bonne aération et poids optimisé. Les baskets de
                sécurité sont idéales pour le confort quotidien.
              </p>

              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                4. La bonne pointure
              </h3>
              <p className="text-gray-600">
                Prenez votre pointure habituelle ou une demi-pointure au-dessus pour plus
                de confort. Pensez à essayer vos chaussures avec les chaussettes que vous
                portez au travail.
              </p>
            </div>
          </div>
          <div className="mt-6">
            <Link
              href="/guide-tailles"
              className="inline-flex items-center text-amber-600 hover:text-amber-700 font-medium"
            >
              Consulter notre guide des tailles
              <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </section>

        {/* Marques populaires */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Marques de chaussures homme les plus recherchées
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {['U-Power', 'Puma Safety', 'Caterpillar', 'Timberland PRO', 'Cofra', 'Lemaitre'].map((brand) => (
              <Link
                key={brand}
                href={`/marques/${brand.toLowerCase().replace(' ', '-').replace(' ', '-')}`}
                className="bg-white border border-gray-200 rounded-xl p-4 text-center hover:border-amber-500 hover:shadow-md transition-all"
              >
                <span className="font-medium text-gray-900">{brand}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Questions fréquentes
          </h2>
          <div className="space-y-4">
            <details className="bg-white border border-gray-200 rounded-xl p-4 group">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                Quelle est la différence entre S1P et S3 ?
                <span className="text-amber-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-gray-600 mt-3">
                Les chaussures S1P et S3 offrent toutes deux une protection anti-perforation.
                La principale différence est que les S3 sont résistantes à l'eau et possèdent
                une semelle crantée, les rendant idéales pour les chantiers extérieurs.
              </p>
            </details>
            <details className="bg-white border border-gray-200 rounded-xl p-4 group">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                Comment choisir la bonne pointure ?
                <span className="text-amber-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-gray-600 mt-3">
                Prenez votre pointure habituelle. Si vous hésitez entre deux tailles, prenez
                la plus grande. Les chaussures de sécurité peuvent être légèrement plus rigides
                que des chaussures classiques, il faut prévoir un peu de marge.
              </p>
            </details>
            <details className="bg-white border border-gray-200 rounded-xl p-4 group">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                Combien de temps durent des chaussures de sécurité ?
                <span className="text-amber-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-gray-600 mt-3">
                La durée de vie dépend de l'intensité d'utilisation. En moyenne, comptez 6 à 12 mois
                pour une utilisation quotidienne intensive. Les signes d'usure à surveiller : semelle
                lisse, coque déformée, tige abîmée.
              </p>
            </details>
          </div>
        </section>

        {/* SEO Content */}
        <section className="prose prose-gray max-w-none">
          <h2>Chaussures de sécurité homme : le guide complet</h2>
          <p>
            Les <strong>chaussures de sécurité homme</strong> sont un équipement de protection individuelle (EPI)
            indispensable dans de nombreux métiers. Que vous travailliez sur un chantier BTP, dans un entrepôt
            logistique, en industrie ou en restauration, porter des chaussures de sécurité adaptées est essentiel
            pour protéger vos pieds des risques professionnels.
          </p>
          <p>
            Notre sélection de chaussures de sécurité pour homme comprend tous les types de modèles : baskets de
            sécurité au look sportif, chaussures montantes pour le maintien de la cheville, chaussures basses
            légères pour le confort quotidien, et bottes de sécurité pour les environnements les plus exigeants.
          </p>
          <p>
            Toutes nos <strong>chaussures de travail homme</strong> sont conformes à la norme européenne EN ISO 20345
            et disponibles dans de nombreuses déclinaisons : S1, S1P, S3, avec ou sans métal, imperméables,
            antistatiques, ESD... Trouvez le modèle parfait pour votre métier parmi nos grandes marques :
            U-Power, Puma Safety, Caterpillar, Timberland PRO, Lemaitre, et bien d'autres.
          </p>
        </section>
      </div>
    </div>
  );
}
