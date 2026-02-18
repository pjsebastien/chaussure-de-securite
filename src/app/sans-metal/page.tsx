import { Metadata } from 'next';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export const metadata: Metadata = {
  title: 'Chaussures de Sécurité Sans Métal - Composite pour Aéroport',
  description: 'Chaussures de sécurité sans métal : coque composite, semelle textile. Idéales aéroports et détecteurs de métaux. Même protection que l\'acier.',
  keywords: 'chaussure de sécurité sans métal, chaussure composite, chaussure sécurité aéroport, safety shoes metal free',
};

const featuredProducts = products.slice(0, 8);

export default function ChaussuresSansMetal() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Chaussures Sans Métal</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-gray-700 to-slate-600 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-full mb-6">
            <span className="text-white font-medium">🚫 100% Sans métal</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Chaussures de Sécurité<br />
            <span className="text-slate-300">Sans Métal</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            Passez les détecteurs de métaux sans problème. Coque composite et semelle
            textile pour une protection identique à l'acier, mais 100% non-métallique.
          </p>
        </header>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-gray-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">✈️</span>
            <h3 className="font-semibold text-gray-900">Aéroports</h3>
            <p className="text-gray-600 text-sm">Passe les détecteurs</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">🪶</span>
            <h3 className="font-semibold text-gray-900">Plus légères</h3>
            <p className="text-gray-600 text-sm">40% moins lourd que l'acier</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">🌡️</span>
            <h3 className="font-semibold text-gray-900">Isolation thermique</h3>
            <p className="text-gray-600 text-sm">Ni chaud ni froid</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">🛡️</span>
            <h3 className="font-semibold text-gray-900">Protection 200J</h3>
            <p className="text-gray-600 text-sm">Même norme que l'acier</p>
          </div>
        </section>

        <section className="bg-gray-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Composite vs Acier</h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl border border-gray-200">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-4 text-left font-semibold text-gray-900">Critère</th>
                  <th className="px-6 py-4 text-center font-semibold text-gray-900">Acier</th>
                  <th className="px-6 py-4 text-center font-semibold text-slate-600">Composite</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="px-6 py-4 text-gray-600">Protection chocs</td>
                  <td className="px-6 py-4 text-center">200 Joules</td>
                  <td className="px-6 py-4 text-center text-slate-600 font-medium">200 Joules ✓</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-gray-600">Poids coque</td>
                  <td className="px-6 py-4 text-center">~80g</td>
                  <td className="px-6 py-4 text-center text-slate-600 font-medium">~50g</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-gray-600">Détecteur métaux</td>
                  <td className="px-6 py-4 text-center text-red-500">Déclenche</td>
                  <td className="px-6 py-4 text-center text-green-600 font-medium">Passe ✓</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-gray-600">Isolation thermique</td>
                  <td className="px-6 py-4 text-center text-red-500">Conducteur</td>
                  <td className="px-6 py-4 text-center text-green-600 font-medium">Isolant ✓</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-gray-600">Flexibilité</td>
                  <td className="px-6 py-4 text-center">Rigide</td>
                  <td className="px-6 py-4 text-center text-slate-600 font-medium">Plus souple</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Pour quels métiers ?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Personnel aéroportuaire</h3>
              <p className="text-gray-600 text-sm">Passage quotidien des portiques de sécurité sans retirer les chaussures.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Sites sensibles</h3>
              <p className="text-gray-600 text-sm">Centrales, ambassades, tribunaux et autres sites avec contrôle d'accès.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Électriciens</h3>
              <p className="text-gray-600 text-sm">Isolation électrique renforcée grâce à l'absence totale de métal.</p>
            </div>
          </div>
        </section>

        <section id="produits" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Nos chaussures sans métal</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Chaussures de sécurité sans métal : le guide</h2>
          <p>
            Les <strong>chaussures de sécurité sans métal</strong> (ou "metal free") utilisent des
            matériaux composites pour remplacer l'acier traditionnel. La coque de protection est
            en fibre de verre ou carbone, et la semelle anti-perforation en kevlar ou textile technique.
          </p>
          <p>
            Ces chaussures offrent la même protection que les modèles traditionnels (200 Joules, 1100N)
            tout en permettant de passer les détecteurs de métaux. Elles sont également plus légères
            et offrent une meilleure isolation thermique.
          </p>
        </section>
      </div>
    </div>
  );
}
