import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { getImageUrl } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Chaussures de Sécurité Légères - Ultra-Légères Homme & Femme',
  description: 'Chaussures de sécurité légères et ultra-légères : moins de 500g ! Baskets S1P et S3 confortables pour longues journées. U-Power, Puma, Diadora. Livraison gratuite.',
  keywords: 'chaussure de sécurité légère, chaussure sécurité ultra légère, basket sécurité légère homme, chaussure travail légère',
};

const featuredProducts = products.slice(0, 8);

const lightweightBenefits = [
  {
    icon: '🪶',
    title: 'Moins de 500g',
    description: 'Nos modèles les plus légers pèsent entre 350g et 500g par chaussure',
  },
  {
    icon: '🦶',
    title: 'Moins de fatigue',
    description: 'Réduction significative de la fatigue en fin de journée',
  },
  {
    icon: '⚡',
    title: 'Plus d\'agilité',
    description: 'Mouvements plus naturels et réactivité accrue',
  },
  {
    icon: '🛡️',
    title: 'Protection intacte',
    description: 'Légèreté ne rime pas avec compromis sur la sécurité',
  },
];

const technologies = [
  {
    name: 'Coque composite',
    description: 'Alternative à l\'acier, 40% plus légère tout en offrant la même protection contre les chocs (200J)',
  },
  {
    name: 'Semelle anti-perforation textile',
    description: 'Remplace la semelle acier traditionnelle, plus légère et plus flexible',
  },
  {
    name: 'Tige en mesh respirant',
    description: 'Matériaux techniques légers qui réduisent le poids tout en assurant la respirabilité',
  },
  {
    name: 'Semelle EVA/PU',
    description: 'Mousses techniques ultra-légères avec excellent amorti',
  },
];

export default function ChaussuresLegeres() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Chaussures de Sécurité Légères</li>
          </ol>
        </nav>

        {/* Hero */}
        <header className="relative rounded-2xl overflow-hidden mb-12 bg-gradient-to-r from-sky-600 to-cyan-500">
          <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-20">
            <Image
              src={getImageUrl('baskets')}
              alt="Chaussures légères"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative py-16 px-8 md:py-20 md:px-12">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-full mb-6">
              <span className="text-2xl">🪶</span>
              <span className="text-white font-medium">Ultra-légères</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Chaussures de Sécurité<br />
              <span className="text-cyan-100">Légères</span>
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mb-8">
              Travaillez toute la journée sans fatigue avec nos chaussures de sécurité
              ultra-légères. Moins de 500g sans compromis sur la protection.
            </p>
            <Link
              href="#produits"
              className="inline-block bg-white text-sky-600 hover:bg-sky-50 font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Découvrir nos modèles légers
            </Link>
          </div>
        </header>

        {/* Benefits */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {lightweightBenefits.map((benefit, index) => (
            <div key={index} className="bg-sky-50 rounded-xl p-5 text-center">
              <span className="text-3xl mb-3 block">{benefit.icon}</span>
              <h3 className="font-semibold text-gray-900 mb-1">{benefit.title}</h3>
              <p className="text-gray-600 text-sm">{benefit.description}</p>
            </div>
          ))}
        </section>

        {/* Technologies */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Technologies pour chaussures légères
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {technologies.map((tech, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-2">{tech.name}</h3>
                <p className="text-gray-600">{tech.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Products */}
        <section id="produits" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Nos chaussures de sécurité légères
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Comparison table */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Comparaison : Chaussure légère vs traditionnelle
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl border border-gray-200">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-4 text-left font-semibold text-gray-900">Caractéristique</th>
                  <th className="px-6 py-4 text-center font-semibold text-gray-900">Traditionnelle</th>
                  <th className="px-6 py-4 text-center font-semibold text-sky-600">Légère composite</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="px-6 py-4 text-gray-600">Poids moyen</td>
                  <td className="px-6 py-4 text-center">700-900g</td>
                  <td className="px-6 py-4 text-center text-sky-600 font-medium">350-500g</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-gray-600">Protection chocs (coque)</td>
                  <td className="px-6 py-4 text-center">200J (acier)</td>
                  <td className="px-6 py-4 text-center">200J (composite)</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-gray-600">Anti-perforation</td>
                  <td className="px-6 py-4 text-center">Acier</td>
                  <td className="px-6 py-4 text-center text-sky-600 font-medium">Textile (plus flexible)</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-gray-600">Détection métaux</td>
                  <td className="px-6 py-4 text-center">Non compatible</td>
                  <td className="px-6 py-4 text-center text-sky-600 font-medium">Compatible</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-gray-600">Confort thermique</td>
                  <td className="px-6 py-4 text-center">Moyen</td>
                  <td className="px-6 py-4 text-center text-sky-600 font-medium">Excellent</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Questions fréquentes</h2>
          <div className="space-y-4">
            <details className="bg-white border border-gray-200 rounded-xl p-4 group">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                Une chaussure légère protège-t-elle aussi bien qu'une chaussure traditionnelle ?
                <span className="text-sky-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-gray-600 mt-3">
                Oui ! Les coques composites offrent une protection équivalente aux coques acier (200 Joules
                selon la norme EN ISO 20345). La seule différence est le matériau utilisé, pas le niveau
                de protection.
              </p>
            </details>
            <details className="bg-white border border-gray-200 rounded-xl p-4 group">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                Quel est le poids idéal pour une chaussure de sécurité ?
                <span className="text-sky-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-gray-600 mt-3">
                Les modèles "ultra-légers" pèsent entre 350g et 450g. Les modèles "légers" entre 450g et
                550g. Au-delà de 600g, on parle de chaussures standard. Pour comparaison, une basket de
                sport pèse environ 300g.
              </p>
            </details>
            <details className="bg-white border border-gray-200 rounded-xl p-4 group">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                Les chaussures légères sont-elles moins durables ?
                <span className="text-sky-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-gray-600 mt-3">
                Pas nécessairement. La durabilité dépend davantage de la qualité des matériaux et de
                l'intensité d'utilisation que du poids. Les grandes marques comme U-Power ou Puma
                offrent des garanties similaires sur leurs modèles légers.
              </p>
            </details>
          </div>
        </section>

        {/* SEO Content */}
        <section className="prose prose-gray max-w-none">
          <h2>Chaussures de sécurité légères : guide complet</h2>
          <p>
            Les <strong>chaussures de sécurité légères</strong> représentent une véritable révolution
            dans le monde des EPI. Grâce aux nouvelles technologies comme les coques composites et les
            semelles anti-perforation textiles, il est désormais possible d'avoir des chaussures de
            protection pesant moins de 500g tout en respectant la norme EN ISO 20345.
          </p>
          <h3>Pourquoi choisir des chaussures de sécurité ultra-légères ?</h3>
          <p>
            Le poids de vos chaussures a un impact direct sur votre fatigue en fin de journée.
            Des études montrent qu'un kilogramme supplémentaire aux pieds augmente la dépense
            énergétique de 5 à 10%. En passant de chaussures de 900g à 450g, vous réduisez
            significativement cette charge.
          </p>
          <p>
            Les <strong>chaussures de sécurité légères homme</strong> et <strong>femme</strong> sont
            particulièrement recommandées pour les métiers nécessitant de longues heures debout ou
            de nombreux déplacements : logistique, industrie, commerce, services...
          </p>
          <h3>Les meilleures marques de chaussures légères</h3>
          <ul>
            <li><strong>U-Power</strong> : gamme Red Lion avec technologie Infinergy</li>
            <li><strong>Puma Safety</strong> : modèles ultra-légers au design sportif</li>
            <li><strong>Diadora Utility</strong> : légèreté et style italien</li>
            <li><strong>Base Protection</strong> : semelles Fresh'n Flex légères</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
