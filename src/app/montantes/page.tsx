import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { getImageUrl } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Chaussures de Sécurité Montantes - Hautes S3 pour BTP et Chantier',
  description: 'Chaussures de sécurité montantes et hautes : protection cheville, maintien optimal. Idéales BTP, chantier. Norme S3, imperméables. Livraison gratuite dès 100€.',
  keywords: 'chaussures de sécurité montante, chaussure sécurité haute, chaussure montante travail, boots sécurité',
};

const featuredProducts = products.slice(0, 8);

const benefits = [
  {
    icon: '🦶',
    title: 'Protection Cheville',
    description: 'Maintien et protection contre les entorses et chocs latéraux',
  },
  {
    icon: '🛡️',
    title: 'Stabilité Renforcée',
    description: 'Parfait pour terrains accidentés et chantiers',
  },
  {
    icon: '💧',
    title: 'Imperméabilité',
    description: 'La plupart des modèles montants sont en cuir imperméable',
  },
  {
    icon: '🏗️',
    title: 'Idéales BTP',
    description: 'Le choix de référence pour le bâtiment et travaux publics',
  },
];

export default function ChaussuresMontantes() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Chaussures de Sécurité Montantes</li>
          </ol>
        </nav>

        {/* Hero */}
        <header className="relative rounded-2xl overflow-hidden mb-12">
          <div className="absolute inset-0">
            <Image
              src={getImageUrl('btp-chantier')}
              alt="Chaussures montantes chantier"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-orange-900/90 via-orange-800/70 to-transparent" />
          </div>
          <div className="relative py-16 px-8 md:py-20 md:px-12">
            <div className="inline-flex items-center gap-2 bg-orange-500/30 backdrop-blur px-4 py-2 rounded-full mb-6">
              <span className="text-white font-medium">Protection maximale</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Chaussures de Sécurité<br />
              <span className="text-orange-300">Montantes</span>
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mb-8">
              Maintien de la cheville, protection renforcée. Les chaussures montantes
              sont le choix idéal pour le BTP et les environnements exigeants.
            </p>
            <Link
              href="#produits"
              className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Voir les chaussures montantes
            </Link>
          </div>
        </header>

        {/* Benefits */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-orange-50 rounded-xl p-5 text-center">
              <span className="text-3xl mb-3 block">{benefit.icon}</span>
              <h3 className="font-semibold text-gray-900 mb-1">{benefit.title}</h3>
              <p className="text-gray-600 text-sm">{benefit.description}</p>
            </div>
          ))}
        </section>

        {/* Comparison */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Montantes vs Basses : comment choisir ?
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-orange-50 rounded-xl p-6">
              <h3 className="font-semibold text-orange-900 text-lg mb-4">
                ✓ Choisir des montantes si :
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Vous travaillez sur un chantier BTP</li>
                <li>• Terrains accidentés ou instables</li>
                <li>• Risque de chocs sur les chevilles</li>
                <li>• Travail en extérieur par tous temps</li>
                <li>• Besoin de stabilité renforcée</li>
                <li>• Environnement boueux ou humide</li>
              </ul>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="font-semibold text-gray-700 text-lg mb-4">
                → Préférer des basses si :
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Travail en intérieur (entrepôt, usine)</li>
                <li>• Sol plat et stable</li>
                <li>• Besoin de légèreté et agilité</li>
                <li>• Conduite fréquente de véhicules</li>
                <li>• Climat chaud toute l'année</li>
                <li>• Préférence pour un style discret</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Products */}
        <section id="produits" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Nos chaussures de sécurité montantes
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Guide */}
        <section className="bg-gray-50 rounded-2xl p-8 mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Guide des chaussures montantes
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Hauteur de tige
              </h3>
              <p className="text-gray-600 mb-4">
                Les chaussures montantes ont une tige qui couvre la cheville. On distingue
                les "mid" (mi-hautes) des "high" (hautes). Pour le BTP, préférez les modèles
                hauts offrant un meilleur maintien.
              </p>

              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Norme recommandée
              </h3>
              <p className="text-gray-600">
                Pour le chantier, privilégiez la norme S3 : résistance à l'eau, semelle
                anti-perforation et semelle crantée. La norme SRC garantit une bonne
                adhérence sur tous types de sols.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Matériaux
              </h3>
              <p className="text-gray-600 mb-4">
                Le cuir pleine fleur reste la référence pour sa résistance et son
                imperméabilité. Certains modèles combinent cuir et textile pour
                un meilleur équilibre poids/protection.
              </p>

              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Semelle
              </h3>
              <p className="text-gray-600">
                Semelle PU/PU ou PU/caoutchouc pour une résistance optimale.
                Profil cranté obligatoire (norme S3) pour une accroche maximale
                sur terrains meubles.
              </p>
            </div>
          </div>
        </section>

        {/* SEO Content */}
        <section className="prose prose-gray max-w-none">
          <h2>Chaussures de sécurité montantes : le guide complet</h2>
          <p>
            Les <strong>chaussures de sécurité montantes</strong> (ou hautes) offrent une protection
            supérieure aux modèles basses grâce à leur tige qui englobe la cheville. Elles sont
            particulièrement recommandées pour les métiers du BTP, les travaux en extérieur et
            tous les environnements où le risque de torsion de cheville est élevé.
          </p>
          <h3>Avantages des chaussures montantes</h3>
          <ul>
            <li><strong>Protection de la cheville</strong> : contre les chocs latéraux et les entorses</li>
            <li><strong>Maintien renforcé</strong> : stabilité sur terrains accidentés</li>
            <li><strong>Imperméabilité</strong> : meilleure protection contre l'eau et la boue</li>
            <li><strong>Durabilité</strong> : construction robuste pour environnements exigeants</li>
          </ul>
          <p>
            Les <strong>chaussures de sécurité hautes S3</strong> sont le standard pour les chantiers
            de construction. Elles combinent coque de protection, semelle anti-perforation,
            résistance à l'eau et semelle crantée pour répondre à tous les risques du BTP.
          </p>
        </section>
      </div>
    </div>
  );
}
