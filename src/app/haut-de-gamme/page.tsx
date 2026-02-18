import { Metadata } from 'next';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export const metadata: Metadata = {
  title: 'Chaussures de Sécurité Haut de Gamme - Premium et Luxe',
  description: 'Chaussures de sécurité haut de gamme et premium : confort exceptionnel, matériaux nobles, technologies avancées. Jallatte, Lemaitre, U-Power Red Lion.',
  keywords: 'chaussure de sécurité haut de gamme, chaussure sécurité premium, chaussure travail luxe',
};

// Simuler des produits premium (prix élevé)
const premiumProducts = [...products].sort((a, b) => b.price - a.price).slice(0, 8);

export default function HautDeGammePage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Haut de Gamme</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-500/30 backdrop-blur px-4 py-2 rounded-full mb-6">
            <span className="text-white font-medium">⭐ Premium</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Chaussures de Sécurité<br />
            <span className="text-amber-400">Haut de Gamme</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            L'excellence en matière de protection et de confort. Pour ceux qui ne
            font aucun compromis sur la qualité de leur équipement.
          </p>
        </header>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-amber-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">🇫🇷</span>
            <h3 className="font-semibold text-gray-900">Made in France</h3>
            <p className="text-gray-600 text-sm">Fabrication française</p>
          </div>
          <div className="bg-amber-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">🧪</span>
            <h3 className="font-semibold text-gray-900">Technologies</h3>
            <p className="text-gray-600 text-sm">Innovations exclusives</p>
          </div>
          <div className="bg-amber-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">👞</span>
            <h3 className="font-semibold text-gray-900">Matériaux nobles</h3>
            <p className="text-gray-600 text-sm">Cuir pleine fleur</p>
          </div>
          <div className="bg-amber-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">☁️</span>
            <h3 className="font-semibold text-gray-900">Confort premium</h3>
            <p className="text-gray-600 text-sm">Amorti exceptionnel</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Marques premium</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-bold text-gray-900 mb-2">Jallatte (France)</h3>
              <p className="text-gray-600 text-sm mb-3">
                Fabricant français historique, Jallatte propose des chaussures de sécurité
                haut de gamme avec un savoir-faire reconnu depuis plus de 70 ans.
              </p>
              <p className="text-amber-600 font-medium text-sm">À partir de 120€</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-bold text-gray-900 mb-2">Lemaitre (France)</h3>
              <p className="text-gray-600 text-sm mb-3">
                Marque française innovante, Lemaitre se distingue par ses technologies
                de confort et ses finitions soignées.
              </p>
              <p className="text-amber-600 font-medium text-sm">À partir de 100€</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-bold text-gray-900 mb-2">U-Power Red Lion</h3>
              <p className="text-gray-600 text-sm mb-3">
                La gamme premium d'U-Power avec technologie Infinergy de BASF pour
                un confort et un retour d'énergie exceptionnels.
              </p>
              <p className="text-amber-600 font-medium text-sm">À partir de 110€</p>
            </div>
          </div>
        </section>

        <section id="produits" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Notre sélection premium</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {premiumProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="bg-slate-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Pourquoi investir dans du haut de gamme ?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Durabilité</h3>
              <p className="text-gray-600 mb-4">
                Une chaussure premium dure 2 à 3 fois plus longtemps qu'un modèle
                entrée de gamme. Sur le long terme, c'est souvent plus économique.
              </p>
              <h3 className="font-semibold text-gray-900 mb-3">Confort quotidien</h3>
              <p className="text-gray-600">
                Les technologies de confort avancées (Infinergy, Gore-Tex...) font
                une vraie différence sur les longues journées de travail.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Santé du pied</h3>
              <p className="text-gray-600 mb-4">
                De meilleures semelles et un meilleur maintien réduisent la fatigue
                et les problèmes de dos liés à une mauvaise posture.
              </p>
              <h3 className="font-semibold text-gray-900 mb-3">Image professionnelle</h3>
              <p className="text-gray-600">
                Des chaussures de qualité reflètent votre professionnalisme et
                votre souci du travail bien fait.
              </p>
            </div>
          </div>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Chaussures de sécurité haut de gamme : guide d'achat</h2>
          <p>
            Les <strong>chaussures de sécurité haut de gamme</strong> représentent un investissement
            judicieux pour les professionnels exigeants. Au-delà du prix, elles offrent un niveau
            de confort, de durabilité et de finition incomparable.
          </p>
          <p>
            Les marques françaises comme Jallatte et Lemaitre sont particulièrement reconnues
            pour leur qualité de fabrication et leur innovation. Pour ceux qui privilégient
            la technologie, la gamme U-Power Red Lion avec semelle Infinergy est une référence.
          </p>
        </section>
      </div>
    </div>
  );
}
