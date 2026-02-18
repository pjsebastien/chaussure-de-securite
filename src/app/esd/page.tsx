import { Metadata } from 'next';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export const metadata: Metadata = {
  title: 'Chaussures de Sécurité ESD - Antistatiques Électronique',
  description: 'Chaussures de sécurité ESD antistatiques pour l\'électronique et salles blanches. Protection contre les décharges électrostatiques. Normes EN 61340.',
  keywords: 'chaussure de sécurité esd, chaussure antistatique, chaussure salle blanche, esd safety shoes',
};

const featuredProducts = products.slice(0, 8);

export default function ChaussuresESD() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Chaussures ESD</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-blue-700 to-indigo-600 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-500/30 backdrop-blur px-4 py-2 rounded-full mb-6">
            <span className="text-white font-medium">⚡ Protection ESD</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Chaussures de Sécurité<br />
            <span className="text-blue-200">ESD Antistatiques</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            Protection contre les décharges électrostatiques pour l'industrie
            électronique, les salles blanches et les environnements sensibles.
          </p>
        </header>

        <section className="bg-blue-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Qu'est-ce que l'ESD ?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-600 mb-4">
                <strong>ESD</strong> (ElectroStatic Discharge) désigne la décharge électrostatique.
                Les chaussures ESD permettent de dissiper l'électricité statique accumulée par
                le corps humain, évitant ainsi d'endommager les composants électroniques sensibles.
              </p>
              <p className="text-gray-600">
                La norme <strong>EN 61340-5-1</strong> définit les exigences pour les chaussures
                ESD avec une résistance électrique comprise entre 10⁵ et 10⁸ ohms.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Différence ESD vs Antistatique</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• <strong>Antistatique (A)</strong> : résistance 10⁵ à 10⁹ ohms - protection basique</li>
                <li>• <strong>ESD</strong> : résistance 10⁵ à 10⁸ ohms - protection renforcée</li>
                <li>• <strong>Conducteur (C)</strong> : résistance &lt; 10⁵ ohms - milieux ATEX</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Secteurs concernés</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
              <span className="text-2xl mb-2 block">🔌</span>
              <h3 className="font-semibold text-gray-900">Électronique</h3>
              <p className="text-gray-500 text-sm">Assemblage composants</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
              <span className="text-2xl mb-2 block">💊</span>
              <h3 className="font-semibold text-gray-900">Pharmaceutique</h3>
              <p className="text-gray-500 text-sm">Salles blanches</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
              <span className="text-2xl mb-2 block">🖥️</span>
              <h3 className="font-semibold text-gray-900">Data Centers</h3>
              <p className="text-gray-500 text-sm">Serveurs sensibles</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
              <span className="text-2xl mb-2 block">✈️</span>
              <h3 className="font-semibold text-gray-900">Aéronautique</h3>
              <p className="text-gray-500 text-sm">Composants critiques</p>
            </div>
          </div>
        </section>

        <section id="produits" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Nos chaussures ESD</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Chaussures de sécurité ESD : guide complet</h2>
          <p>
            Les <strong>chaussures de sécurité ESD</strong> sont indispensables dans les environnements
            où les décharges électrostatiques peuvent endommager des équipements sensibles ou provoquer
            des accidents. Elles permettent d'évacuer les charges statiques de manière contrôlée.
          </p>
          <p>
            Pour fonctionner correctement, les chaussures ESD doivent être portées sur des sols
            conducteurs ou dissipatifs. L'ensemble chaussure + sol forme un système de protection
            complet contre les décharges électrostatiques.
          </p>
        </section>
      </div>
    </div>
  );
}
