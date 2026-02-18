import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { getImageUrl } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Chaussures de Sécurité Bûcheron - Anti-Coupure Tronçonneuse',
  description: 'Chaussures et bottes de sécurité bûcheron anti-coupure : classe 1, 2, 3. Protection tronçonneuse EN ISO 17249. Élagage et travaux forestiers.',
  keywords: 'chaussure de sécurité bûcheron, chaussure bucheronnage, botte anti coupure, chaussure tronçonneuse',
};

const featuredProducts = products.filter(p =>
  p.categorySlug.includes('bucheron') || p.categorySlug.includes('elagage')
).slice(0, 8);

export default function ChaussuresBucheron() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Chaussures Bûcheron</li>
          </ol>
        </nav>

        <header className="relative rounded-2xl overflow-hidden mb-12">
          <div className="absolute inset-0">
            <Image
              src={getImageUrl('bucheron')}
              alt="Chaussures bûcheron"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-green-900/90 to-green-800/70" />
          </div>
          <div className="relative py-16 px-8 md:px-12">
            <div className="inline-flex items-center gap-2 bg-green-500/30 backdrop-blur px-4 py-2 rounded-full mb-6">
              <span className="text-white font-medium">🪓 Protection anti-coupure</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Chaussures de Sécurité<br />
              <span className="text-green-300">Bûcheron & Élagage</span>
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mb-8">
              Protection anti-coupure certifiée pour le travail avec tronçonneuse.
              Classes 1, 2 ou 3 selon la vitesse de chaîne.
            </p>
          </div>
        </header>

        <section className="bg-green-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Classes de protection anti-coupure</h2>
          <p className="text-gray-600 mb-6">
            La norme EN ISO 17249 définit les classes de protection selon la vitesse de chaîne
            de la tronçonneuse. Plus la classe est élevée, plus la protection est importante.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6">
              <h3 className="font-bold text-green-700 text-lg mb-2">Classe 1</h3>
              <p className="text-gray-600 text-sm mb-3">Vitesse de chaîne : 20 m/s</p>
              <p className="text-gray-500 text-sm">Usage occasionnel, tronçonneuses légères</p>
            </div>
            <div className="bg-white rounded-xl p-6 border-2 border-green-200">
              <h3 className="font-bold text-green-700 text-lg mb-2">Classe 2 <span className="text-sm font-normal">(standard)</span></h3>
              <p className="text-gray-600 text-sm mb-3">Vitesse de chaîne : 24 m/s</p>
              <p className="text-gray-500 text-sm">Usage professionnel courant</p>
            </div>
            <div className="bg-white rounded-xl p-6">
              <h3 className="font-bold text-green-700 text-lg mb-2">Classe 3</h3>
              <p className="text-gray-600 text-sm mb-3">Vitesse de chaîne : 28 m/s</p>
              <p className="text-gray-500 text-sm">Tronçonneuses puissantes, usage intensif</p>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-green-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">🪚</span>
            <h3 className="font-semibold text-gray-900">Anti-coupure</h3>
            <p className="text-gray-600 text-sm">Fibres qui bloquent la chaîne</p>
          </div>
          <div className="bg-green-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">🦶</span>
            <h3 className="font-semibold text-gray-900">Coque protection</h3>
            <p className="text-gray-600 text-sm">Chutes de branches</p>
          </div>
          <div className="bg-green-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">🏔️</span>
            <h3 className="font-semibold text-gray-900">Adhérence</h3>
            <p className="text-gray-600 text-sm">Terrains accidentés</p>
          </div>
          <div className="bg-green-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">💧</span>
            <h3 className="font-semibold text-gray-900">Imperméabilité</h3>
            <p className="text-gray-600 text-sm">Travail par tous temps</p>
          </div>
        </section>

        <section id="produits" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Nos chaussures bûcheron</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.length > 0 ? (
              featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              products.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </div>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Guide des chaussures de sécurité bûcheron</h2>
          <p>
            Les <strong>chaussures de sécurité bûcheron</strong> sont équipées de couches de protection
            anti-coupure conformes à la norme EN ISO 17249. Ces couches de fibres spéciales bloquent
            la chaîne de la tronçonneuse en cas de contact accidentel.
          </p>
          <h3>Comment choisir sa classe de protection ?</h3>
          <ul>
            <li><strong>Classe 1 (20 m/s)</strong> : tronçonneuses d'élagage légères, usage occasionnel</li>
            <li><strong>Classe 2 (24 m/s)</strong> : usage professionnel standard, recommandé pour la plupart des bûcherons</li>
            <li><strong>Classe 3 (28 m/s)</strong> : tronçonneuses puissantes type abattage</li>
          </ul>
          <p>
            Vérifiez toujours que la classe de vos chaussures correspond à la vitesse de chaîne
            de votre tronçonneuse. En cas de doute, choisissez la classe supérieure.
          </p>
        </section>
      </div>
    </div>
  );
}
