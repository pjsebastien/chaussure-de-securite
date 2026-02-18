import { Metadata } from 'next';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export const metadata: Metadata = {
  title: 'Meilleure Chaussure de Sécurité 2024 - Comparatif et Avis',
  description: 'Comparatif des meilleures chaussures de sécurité 2024. Test, avis et classement. U-Power, Puma, Lemaitre... Trouvez le modèle idéal pour votre métier.',
  keywords: 'meilleur chaussure de sécurité, comparatif chaussure sécurité, test chaussure travail, avis chaussure sécurité',
};

const topProducts = products.slice(0, 8);

const rankings = [
  {
    category: 'Meilleure basket S1P légère',
    winner: 'U-Power Red Lion',
    why: 'Technologie Infinergy, ultra-légère (450g), design moderne',
    score: '9.2/10',
  },
  {
    category: 'Meilleure chaussure S3 BTP',
    winner: 'Caterpillar Holton',
    why: 'Robustesse légendaire, cuir pleine fleur, semelle Vibram',
    score: '9.0/10',
  },
  {
    category: 'Meilleur rapport qualité/prix',
    winner: 'Safety Jogger Bestrun',
    why: 'Prix imbattable, confort correct, fiabilité prouvée',
    score: '8.5/10',
  },
  {
    category: 'Meilleure pour femmes',
    winner: 'Lemaitre Liberty',
    why: 'Chaussant féminin, légère, design soigné',
    score: '9.1/10',
  },
];

export default function MeilleurePage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Meilleures Chaussures</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-400/30 backdrop-blur px-4 py-2 rounded-full mb-6">
            <span className="text-white font-medium">🏆 Comparatif 2024</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Meilleures Chaussures<br />
            <span className="text-amber-100">de Sécurité</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            Notre sélection des meilleures chaussures de sécurité du marché,
            testées et comparées pour vous aider à faire le bon choix.
          </p>
        </header>

        {/* Top picks */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Notre top par catégorie</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {rankings.map((item, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="text-sm text-amber-600 font-medium">{item.category}</span>
                    <h3 className="text-lg font-bold text-gray-900">{item.winner}</h3>
                  </div>
                  <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-bold">
                    {item.score}
                  </span>
                </div>
                <p className="text-gray-600 text-sm">{item.why}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Critères */}
        <section className="bg-gray-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Nos critères de sélection</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <span className="text-3xl mb-2 block">🛡️</span>
              <h3 className="font-semibold text-gray-900">Protection</h3>
              <p className="text-gray-500 text-sm">Normes, qualité de la coque</p>
            </div>
            <div className="text-center">
              <span className="text-3xl mb-2 block">☁️</span>
              <h3 className="font-semibold text-gray-900">Confort</h3>
              <p className="text-gray-500 text-sm">Amorti, respirabilité, poids</p>
            </div>
            <div className="text-center">
              <span className="text-3xl mb-2 block">⏱️</span>
              <h3 className="font-semibold text-gray-900">Durabilité</h3>
              <p className="text-gray-500 text-sm">Qualité des matériaux</p>
            </div>
            <div className="text-center">
              <span className="text-3xl mb-2 block">💰</span>
              <h3 className="font-semibold text-gray-900">Prix</h3>
              <p className="text-gray-500 text-sm">Rapport qualité/prix</p>
            </div>
          </div>
        </section>

        {/* Produits */}
        <section id="produits" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Notre sélection</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {topProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Guide */}
        <section className="bg-amber-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Comment choisir la meilleure chaussure ?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Selon votre métier</h3>
              <ul className="text-gray-600 space-y-2">
                <li><strong>BTP/Chantier :</strong> S3 montantes, robustes</li>
                <li><strong>Logistique :</strong> S1P légères, confortables</li>
                <li><strong>Cuisine :</strong> SRC antidérapantes</li>
                <li><strong>Électricité :</strong> ESD ou isolantes</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Selon votre priorité</h3>
              <ul className="text-gray-600 space-y-2">
                <li><strong>Confort max :</strong> U-Power (Infinergy)</li>
                <li><strong>Petit budget :</strong> Safety Jogger, S24</li>
                <li><strong>Style :</strong> Puma, Diadora</li>
                <li><strong>Made in France :</strong> Lemaitre, Jallatte</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Comparatif des meilleures chaussures de sécurité</h2>
          <p>
            Trouver la <strong>meilleure chaussure de sécurité</strong> dépend de vos besoins
            spécifiques : métier, environnement de travail, morphologie du pied et budget.
            Notre comparatif analyse les modèles les plus populaires selon des critères objectifs.
          </p>
          <p>
            Les marques qui ressortent régulièrement en tête sont U-Power (pour le confort et
            l'innovation), Puma Safety (pour le style), Caterpillar (pour la robustesse) et
            Safety Jogger (pour le rapport qualité/prix).
          </p>
        </section>
      </div>
    </div>
  );
}
