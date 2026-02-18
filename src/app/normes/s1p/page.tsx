import { Metadata } from 'next';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export const metadata: Metadata = {
  title: 'Norme S1P Chaussures de Sécurité - Définition et Différence S1',
  description: 'Tout savoir sur la norme S1P : protection, caractéristiques, différence avec S1. Guide complet pour choisir vos chaussures de sécurité S1P.',
  keywords: 'chaussure de sécurité s1p, norme s1p, différence s1 s1p, basket sécurité s1p',
};

const featuredProducts = products.filter(p => p.norme.includes('S1')).slice(0, 8);

export default function NormeS1PPage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li><Link href="/normes" className="hover:text-amber-600">Normes</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">S1 / S1P</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-full mb-6">
            <span className="text-white font-medium">📋 Norme EN ISO 20345</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Norme S1 et S1P
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            Comprendre les chaussures de sécurité S1 et S1P : caractéristiques,
            différences et pour quels environnements de travail.
          </p>
        </header>

        {/* Définitions */}
        <section className="mb-12">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-amber-50 rounded-xl p-6">
              <h2 className="text-xl font-bold text-amber-900 mb-4">Norme S1</h2>
              <p className="text-gray-700 mb-4">La norme S1 correspond aux exigences de base :</p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-amber-500">✓</span> Coque de protection 200 Joules
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-amber-500">✓</span> Antistatique (A)
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-amber-500">✓</span> Absorption énergie talon (E)
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-amber-500">✓</span> Arrière fermé
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-red-400">✗</span> <span className="text-gray-400">Pas d'anti-perforation</span>
                </li>
              </ul>
            </div>
            <div className="bg-orange-50 rounded-xl p-6 border-2 border-orange-200">
              <h2 className="text-xl font-bold text-orange-900 mb-4">Norme S1P <span className="text-sm font-normal">(la plus courante)</span></h2>
              <p className="text-gray-700 mb-4">S1P = S1 + protection anti-perforation :</p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-orange-500">✓</span> Tout ce qu'inclut S1
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-orange-500">✓</span> <strong>Semelle anti-perforation (P)</strong>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-orange-500">✓</span> Protection contre objets pointus
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-orange-500">✓</span> Résistance 1100 Newtons
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Tableau récapitulatif */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Tableau comparatif S1 / S1P / S2 / S3</h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl border border-gray-200">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-3 text-left font-semibold text-gray-900">Caractéristique</th>
                  <th className="px-4 py-3 text-center font-semibold">S1</th>
                  <th className="px-4 py-3 text-center font-semibold text-orange-600">S1P</th>
                  <th className="px-4 py-3 text-center font-semibold">S2</th>
                  <th className="px-4 py-3 text-center font-semibold">S3</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="px-4 py-3 text-gray-600">Coque protection 200J</td>
                  <td className="px-4 py-3 text-center text-green-600">✓</td>
                  <td className="px-4 py-3 text-center text-green-600">✓</td>
                  <td className="px-4 py-3 text-center text-green-600">✓</td>
                  <td className="px-4 py-3 text-center text-green-600">✓</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-gray-600">Antistatique</td>
                  <td className="px-4 py-3 text-center text-green-600">✓</td>
                  <td className="px-4 py-3 text-center text-green-600">✓</td>
                  <td className="px-4 py-3 text-center text-green-600">✓</td>
                  <td className="px-4 py-3 text-center text-green-600">✓</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-gray-600">Absorption chocs talon</td>
                  <td className="px-4 py-3 text-center text-green-600">✓</td>
                  <td className="px-4 py-3 text-center text-green-600">✓</td>
                  <td className="px-4 py-3 text-center text-green-600">✓</td>
                  <td className="px-4 py-3 text-center text-green-600">✓</td>
                </tr>
                <tr className="bg-orange-50">
                  <td className="px-4 py-3 text-gray-600 font-medium">Anti-perforation</td>
                  <td className="px-4 py-3 text-center text-red-400">✗</td>
                  <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                  <td className="px-4 py-3 text-center text-red-400">✗</td>
                  <td className="px-4 py-3 text-center text-green-600">✓</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-gray-600">Résistance eau</td>
                  <td className="px-4 py-3 text-center text-red-400">✗</td>
                  <td className="px-4 py-3 text-center text-red-400">✗</td>
                  <td className="px-4 py-3 text-center text-green-600">✓</td>
                  <td className="px-4 py-3 text-center text-green-600">✓</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-gray-600">Semelle crantée</td>
                  <td className="px-4 py-3 text-center text-red-400">✗</td>
                  <td className="px-4 py-3 text-center text-red-400">✗</td>
                  <td className="px-4 py-3 text-center text-red-400">✗</td>
                  <td className="px-4 py-3 text-center text-green-600">✓</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Quand choisir S1P */}
        <section className="bg-gray-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quand choisir des chaussures S1P ?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-green-700 mb-3">✓ S1P recommandé pour :</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Logistique et entrepôts</li>
                <li>• Industrie légère et assemblage</li>
                <li>• Maintenance et services techniques</li>
                <li>• Travail en intérieur avec risques mécaniques</li>
                <li>• Environnements secs ou climatisés</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-amber-700 mb-3">→ Préférer S3 si :</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Travail en extérieur</li>
                <li>• Chantiers BTP</li>
                <li>• Environnements humides ou boueux</li>
                <li>• Sols glissants ou meubles</li>
                <li>• Exposition à l'eau régulière</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="produits" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Nos chaussures S1P</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Guide complet norme S1P chaussures de sécurité</h2>
          <p>
            La <strong>norme S1P</strong> est l'une des plus répandues pour les chaussures de sécurité.
            Elle combine la protection de base S1 avec une semelle anti-perforation (P), offrant une
            protection complète contre les chutes d'objets ET les objets pointus au sol.
          </p>
          <h3>Différence entre S1 et S1P</h3>
          <p>
            La seule différence entre <strong>S1 et S1P</strong> est la présence de la semelle
            anti-perforation. Cette protection supplémentaire est essentielle dès qu'il existe
            un risque de marcher sur des clous, vis ou autres objets pointus.
          </p>
          <p>
            Les <strong>chaussures de sécurité S1P</strong> sont idéales pour les environnements
            intérieurs secs : entrepôts logistiques, usines, ateliers de montage... Pour le travail
            en extérieur ou en milieu humide, préférez la norme S3.
          </p>
        </section>
      </div>
    </div>
  );
}
