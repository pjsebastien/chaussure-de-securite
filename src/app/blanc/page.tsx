import { Metadata } from 'next';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export const metadata: Metadata = {
  title: 'Chaussures de Sécurité Blanches - Cuisine, Médical, Agroalimentaire',
  description: 'Chaussures de sécurité blanches pour cuisine, agroalimentaire et milieu médical. Sabots, baskets et mocassins blancs conformes aux normes d\'hygiène.',
  keywords: 'chaussure de sécurité blanche, chaussure cuisine blanche, sabot sécurité blanc, chaussure agroalimentaire blanche',
};

// Filtrer les produits blancs
const whiteProducts = products.filter(p =>
  p.colors?.includes('Blanc') ||
  p.name.toLowerCase().includes('blanc') ||
  p.name.toLowerCase().includes('white') ||
  p.category === 'Cuisine'
).slice(0, 12);

// Fallback si pas assez de produits
const displayProducts = whiteProducts.length >= 6 ? whiteProducts : products.slice(0, 12);

export default function BlancPage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Chaussures Blanches</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-sky-100 to-blue-50 border border-sky-200 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <div className="inline-flex items-center gap-2 bg-sky-500 text-white px-4 py-2 rounded-full mb-6">
            <span className="font-medium">Hygiène & Propreté</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Chaussures de Sécurité<br />
            <span className="text-sky-600">Blanches</span>
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl mb-8">
            Indispensables en cuisine, agroalimentaire et milieu médical.
            Les chaussures blanches respectent les normes d'hygiène les plus strictes.
          </p>
        </header>

        <section className="bg-sky-50 border border-sky-200 rounded-xl p-6 mb-12">
          <h2 className="text-xl font-bold text-sky-900 mb-4">Pourquoi des chaussures blanches ?</h2>
          <p className="text-gray-700 mb-4">
            Dans les secteurs alimentaires et médicaux, le <strong>blanc est souvent obligatoire</strong> :
            il permet de visualiser immédiatement les salissures et garantit ainsi le respect
            des protocoles d'hygiène.
          </p>
          <p className="text-gray-700">
            Les chaussures de sécurité blanches sont conçues pour être <strong>faciles à nettoyer</strong>
            et résister aux agents de nettoyage utilisés dans ces environnements.
          </p>
        </section>

        <section className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
            <span className="text-3xl mb-3 block">🧼</span>
            <h3 className="font-bold text-gray-900 mb-2">Hygiène maximale</h3>
            <p className="text-gray-600 text-sm">
              Les taches sont visibles : nettoyage facilité
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
            <span className="text-3xl mb-3 block">💧</span>
            <h3 className="font-bold text-gray-900 mb-2">Lavables</h3>
            <p className="text-gray-600 text-sm">
              Matériaux résistants aux désinfectants
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
            <span className="text-3xl mb-3 block">✅</span>
            <h3 className="font-bold text-gray-900 mb-2">Conformité</h3>
            <p className="text-gray-600 text-sm">
              Respect des normes HACCP et sanitaires
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Secteurs concernés</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <h3 className="font-bold text-gray-900 mb-2">Cuisine</h3>
              <p className="text-gray-600 text-sm mb-3">
                Restauration collective, restaurants, cantines.
                Chaussures antidérapantes et résistantes aux huiles.
              </p>
              <Link href="/cuisine" className="text-sky-600 hover:underline text-sm">
                Voir la gamme cuisine →
              </Link>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <h3 className="font-bold text-gray-900 mb-2">Agroalimentaire</h3>
              <p className="text-gray-600 text-sm mb-3">
                Industrie alimentaire, abattoirs, boulangeries.
                Modèles lavables et désinfectables.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <h3 className="font-bold text-gray-900 mb-2">Médical</h3>
              <p className="text-gray-600 text-sm mb-3">
                Hôpitaux, laboratoires, cliniques.
                Sabots et chaussures fermées pour bloc opératoire.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <h3 className="font-bold text-gray-900 mb-2">Pharmacie</h3>
              <p className="text-gray-600 text-sm mb-3">
                Officines, laboratoires pharmaceutiques.
                Look professionnel et confortable.
              </p>
            </div>
          </div>
        </section>

        <section id="produits" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Notre sélection blanche</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {displayProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="bg-gray-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Types de chaussures blanches</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-5">
              <h3 className="font-bold text-gray-900 mb-2">Sabots</h3>
              <p className="text-gray-600 text-sm mb-3">
                Faciles à enfiler, aérés, parfaits pour les longues journées.
                Avec ou sans bride arrière.
              </p>
              <ul className="text-gray-500 text-xs space-y-1">
                <li>• Enfilage rapide</li>
                <li>• Nettoyage facile</li>
                <li>• Bonne ventilation</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-5">
              <h3 className="font-bold text-gray-900 mb-2">Mocassins</h3>
              <p className="text-gray-600 text-sm mb-3">
                Sans lacets, fermés, protection complète du pied.
                Idéaux en cuisine et laboratoire.
              </p>
              <ul className="text-gray-500 text-xs space-y-1">
                <li>• Protection complète</li>
                <li>• Style professionnel</li>
                <li>• Sans lacets</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-5">
              <h3 className="font-bold text-gray-900 mb-2">Baskets blanches</h3>
              <p className="text-gray-600 text-sm mb-3">
                Style moderne, légèreté et confort.
                Pour les environnements moins stricts.
              </p>
              <ul className="text-gray-500 text-xs space-y-1">
                <li>• Look moderne</li>
                <li>• Légèreté</li>
                <li>• Confort sport</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-12">
          <h3 className="font-semibold text-amber-900 mb-3">Conseils d'entretien</h3>
          <ul className="text-gray-700 space-y-2">
            <li>• <strong>Nettoyage quotidien</strong> : essuyez avec un chiffon humide après chaque service</li>
            <li>• <strong>Désinfection</strong> : utilisez des produits compatibles avec le matériau</li>
            <li>• <strong>Séchage</strong> : laissez sécher à l'air libre, jamais sur radiateur</li>
            <li>• <strong>Blancheur</strong> : utilisez du bicarbonate pour raviver le blanc</li>
          </ul>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Chaussures de sécurité blanches : le guide complet</h2>
          <p>
            Les <strong>chaussures de sécurité blanches</strong> sont incontournables dans
            les métiers de bouche et les environnements médicaux. Le blanc n'est pas qu'une
            question d'esthétique : c'est une exigence d'hygiène qui permet de contrôler
            visuellement la propreté des chaussures.
          </p>
          <p>
            Dans les cuisines professionnelles, les <strong>chaussures blanches antidérapantes</strong>
            sont souvent obligatoires pour répondre aux normes HACCP. Elles doivent résister
            aux projections d'huile et d'eau, être faciles à nettoyer et offrir une excellente
            adhérence sur sols gras.
          </p>
          <p>
            En milieu médical, les <strong>sabots blancs de sécurité</strong> sont privilégiés
            pour leur facilité d'enfilage et leur capacité à être désinfectés régulièrement
            sans se dégrader.
          </p>
        </section>
      </div>
    </div>
  );
}
