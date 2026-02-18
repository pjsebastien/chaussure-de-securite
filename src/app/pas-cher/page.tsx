import { Metadata } from 'next';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export const metadata: Metadata = {
  title: 'Chaussures de Sécurité Pas Cher - Prix Bas Qualité Pro',
  description: 'Chaussures de sécurité pas cher : trouvez des modèles de qualité à petit prix. Baskets S1P dès 35€, S3 dès 45€. Promotions et bons plans.',
  keywords: 'chaussures de sécurité pas cher, chaussure sécurité prix bas, basket sécurité pas cher, chaussure travail économique',
};

// Simuler des produits triés par prix
const budgetProducts = [...products].sort((a, b) => a.price - b.price).slice(0, 8);

export default function PasCherPage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Pas Cher</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-green-600 to-emerald-500 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <div className="inline-flex items-center gap-2 bg-green-500/30 backdrop-blur px-4 py-2 rounded-full mb-6">
            <span className="text-white font-medium">💰 Meilleurs prix</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Chaussures de Sécurité<br />
            <span className="text-green-100">Pas Cher</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            Protection professionnelle à petit prix. Trouvez des chaussures de sécurité
            de qualité sans exploser votre budget.
          </p>
        </header>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-green-50 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-green-600">Dès 35€</p>
            <p className="text-gray-600 text-sm">Baskets S1P</p>
          </div>
          <div className="bg-green-50 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-green-600">Dès 45€</p>
            <p className="text-gray-600 text-sm">Chaussures S3</p>
          </div>
          <div className="bg-green-50 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-green-600">Dès 55€</p>
            <p className="text-gray-600 text-sm">Bottes S5</p>
          </div>
          <div className="bg-green-50 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-green-600">-20%</p>
            <p className="text-gray-600 text-sm">Promotions régulières</p>
          </div>
        </section>

        <section id="produits" className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Nos meilleurs prix</h2>
            <span className="text-green-600 font-medium">Triés par prix croissant</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {budgetProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="bg-amber-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Conseils pour acheter malin</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Marques rapport qualité/prix</h3>
              <ul className="text-gray-600 space-y-2">
                <li><strong>S24</strong> : Marque française, excellent rapport qualité/prix</li>
                <li><strong>Safety Jogger</strong> : Belge, fiable et abordable</li>
                <li><strong>Delta Plus</strong> : Large gamme, prix accessibles</li>
                <li><strong>Coverguard</strong> : Solide et économique</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Astuces économies</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• <strong>Fin de série</strong> : jusqu'à -50% sur anciens modèles</li>
                <li>• <strong>Lots multi-paires</strong> : remises sur les quantités</li>
                <li>• <strong>Livraison gratuite</strong> : dès 100€ d'achat chez nous</li>
                <li>• <strong>Newsletter</strong> : codes promo exclusifs</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-red-50 border border-red-200 rounded-xl p-6 mb-12">
          <h3 className="font-semibold text-red-900 mb-3">⚠️ Attention aux faux bons plans</h3>
          <p className="text-gray-700 mb-4">
            Méfiez-vous des prix trop bas sur des sites inconnus. Des chaussures à moins
            de 25€ sont souvent des contrefaçons non conformes aux normes de sécurité.
          </p>
          <ul className="text-gray-600 text-sm space-y-1">
            <li>• Vérifiez le marquage CE et la norme EN ISO 20345</li>
            <li>• Privilégiez les revendeurs officiels</li>
            <li>• Lisez les avis clients</li>
          </ul>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Chaussures de sécurité pas cher : notre sélection</h2>
          <p>
            Trouver des <strong>chaussures de sécurité pas cher</strong> de qualité est possible !
            Certaines marques proposent d'excellents produits à prix abordables, sans compromis
            sur la protection ou la conformité aux normes.
          </p>
          <p>
            Notre sélection privilégie les modèles offrant le meilleur rapport qualité/prix :
            protection normée, confort correct et durabilité honorable. Pour un usage quotidien
            intensif, envisagez toutefois d'investir dans un modèle milieu de gamme qui durera
            plus longtemps.
          </p>
        </section>
      </div>
    </div>
  );
}
