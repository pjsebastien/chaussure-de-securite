import { Metadata } from 'next';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export const metadata: Metadata = {
  title: 'Chaussures de Sécurité Soudeur - HRO Résistantes à la Chaleur',
  description: 'Chaussures de sécurité pour soudeur : résistantes à la chaleur HRO, cuir ignifugé. Protection contre projections métalliques. Guide et sélection.',
  keywords: 'chaussures de sécurité soudeur, chaussure soudure, chaussure hro, chaussure résistante chaleur',
};

const featuredProducts = products.slice(0, 8);

export default function ChaussuresSoudeur() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Chaussures Soudeur</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <div className="inline-flex items-center gap-2 bg-orange-500/30 backdrop-blur px-4 py-2 rounded-full mb-6">
            <span className="text-white font-medium">🔥 Résistance chaleur HRO</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Chaussures de Sécurité<br />
            <span className="text-orange-200">Soudeur</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            Protection contre la chaleur, les projections métalliques et les étincelles.
            Des chaussures conçues pour le métier exigeant de soudeur.
          </p>
        </header>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-orange-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">🔥</span>
            <h3 className="font-semibold text-gray-900">HRO 300°C</h3>
            <p className="text-gray-600 text-sm">Semelle résistante chaleur</p>
          </div>
          <div className="bg-orange-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">✨</span>
            <h3 className="font-semibold text-gray-900">Anti-projection</h3>
            <p className="text-gray-600 text-sm">Cuir ignifugé</p>
          </div>
          <div className="bg-orange-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">👢</span>
            <h3 className="font-semibold text-gray-900">Montantes</h3>
            <p className="text-gray-600 text-sm">Protection cheville</p>
          </div>
          <div className="bg-orange-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">🧵</span>
            <h3 className="font-semibold text-gray-900">Coutures Kevlar</h3>
            <p className="text-gray-600 text-sm">Résistantes au feu</p>
          </div>
        </section>

        <section className="bg-orange-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">La norme HRO expliquée</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-600 mb-4">
                La norme <strong>HRO</strong> (Heat Resistant Outsole) garantit une semelle
                résistante à la chaleur par contact. Le test consiste à poser la semelle
                sur une surface à 300°C pendant 60 secondes.
              </p>
              <p className="text-gray-600">
                Pour le soudage, recherchez des chaussures combinant HRO avec un cuir
                traité contre les projections et des coutures en fil résistant au feu.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Caractéristiques recommandées</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• <strong>S3 HRO SRC</strong> : la combinaison idéale</li>
                <li>• <strong>Cuir pleine fleur</strong> : résiste aux étincelles</li>
                <li>• <strong>Coutures protégées</strong> : fil Kevlar ou cachées</li>
                <li>• <strong>Languette haute</strong> : empêche intrusion étincelles</li>
                <li>• <strong>Fermeture rapide</strong> : retrait d'urgence facile</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="produits" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Nos chaussures soudeur</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Guide des chaussures de sécurité soudeur</h2>
          <p>
            Les <strong>chaussures de sécurité pour soudeur</strong> doivent offrir une protection
            spécifique contre les risques thermiques : chaleur du sol, projections métalliques
            en fusion et étincelles. La norme HRO est indispensable pour garantir cette protection.
          </p>
          <p>
            Privilégiez les modèles montants avec languette haute pour éviter que les étincelles
            ne pénètrent dans la chaussure. Le cuir pleine fleur traité ignifugé est le meilleur
            matériau pour résister aux projections de soudure.
          </p>
        </section>
      </div>
    </div>
  );
}
