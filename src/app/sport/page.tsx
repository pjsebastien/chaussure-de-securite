import { Metadata } from 'next';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export const metadata: Metadata = {
  title: 'Chaussures de Sécurité Sport - Style Basket Running',
  description: 'Chaussures de sécurité style sport et running. Look basket, légèreté et confort. Les meilleures baskets de sécurité sportives pour le travail.',
  keywords: 'chaussures de sécurité sport, basket de sécurité sport, chaussure travail running, chaussure sécurité sportive',
};

// Filtrer les produits style sport/running
const sportProducts = products.filter(p =>
  p.style === 'Sport' ||
  p.style === 'Running' ||
  p.name.toLowerCase().includes('run') ||
  p.name.toLowerCase().includes('sport')
).slice(0, 8);

// Fallback si pas assez de produits
const displayProducts = sportProducts.length >= 4 ? sportProducts : products.slice(0, 8);

export default function SportPage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Sport</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-full mb-6">
            <span className="text-white font-medium">Style Running</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Chaussures de Sécurité<br />
            <span className="text-yellow-200">Sport</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            Le look et le confort d'une basket de running, avec la protection
            d'une chaussure de sécurité certifiée. Performance et sécurité réunies.
          </p>
        </header>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-orange-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">🏃</span>
            <h3 className="font-semibold text-gray-900">Style running</h3>
            <p className="text-gray-600 text-sm">Look basket moderne</p>
          </div>
          <div className="bg-orange-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">🪶</span>
            <h3 className="font-semibold text-gray-900">Ultra-légères</h3>
            <p className="text-gray-600 text-sm">400-600g par chaussure</p>
          </div>
          <div className="bg-orange-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">💨</span>
            <h3 className="font-semibold text-gray-900">Respirantes</h3>
            <p className="text-gray-600 text-sm">Tige mesh aérée</p>
          </div>
          <div className="bg-orange-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">🔋</span>
            <h3 className="font-semibold text-gray-900">Dynamiques</h3>
            <p className="text-gray-600 text-sm">Retour d'énergie</p>
          </div>
        </section>

        <section className="bg-orange-50 border border-orange-200 rounded-xl p-6 mb-12">
          <h2 className="text-xl font-bold text-orange-900 mb-4">Qu'est-ce qu'une chaussure de sécurité sport ?</h2>
          <p className="text-gray-700 mb-4">
            Les <strong>chaussures de sécurité sport</strong> reprennent les codes esthétiques et
            technologiques des baskets de running tout en intégrant les éléments de protection
            normés : coque de protection, semelle anti-perforation, semelle antidérapante.
          </p>
          <p className="text-gray-700">
            Résultat : des chaussures qui ressemblent à des sneakers mais qui protègent
            comme de vraies chaussures de sécurité. Idéales pour ceux qui veulent allier
            confort, style et protection.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Technologies sportives</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-bold text-gray-900 mb-3">Semelles performance</h3>
              <ul className="text-gray-600 space-y-2">
                <li><strong>Infinergy (BASF)</strong> : retour d'énergie exceptionnel</li>
                <li><strong>EVA haute densité</strong> : amorti et légèreté</li>
                <li><strong>PU moussé</strong> : confort longue durée</li>
                <li><strong>Technologie gel</strong> : absorption des chocs</li>
              </ul>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-bold text-gray-900 mb-3">Tiges respirantes</h3>
              <ul className="text-gray-600 space-y-2">
                <li><strong>Mesh technique</strong> : ventilation optimale</li>
                <li><strong>Knit tricoté</strong> : souplesse et légèreté</li>
                <li><strong>Fly Knit</strong> : ajustement parfait</li>
                <li><strong>Membranes respirantes</strong> : évacuation humidité</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="produits" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Baskets de sécurité sportives</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {displayProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="bg-gradient-to-r from-gray-100 to-gray-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Marques références</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-5">
              <h3 className="font-bold text-gray-900 mb-2">U-Power</h3>
              <p className="text-gray-600 text-sm mb-3">
                Leader du style sportif avec les gammes Red Lion et Red Pro.
                Technologie Infinergy de BASF pour un confort exceptionnel.
              </p>
              <Link href="/marques/u-power" className="text-orange-600 hover:underline text-sm">
                Voir les modèles →
              </Link>
            </div>
            <div className="bg-white rounded-xl p-5">
              <h3 className="font-bold text-gray-900 mb-2">Puma Safety</h3>
              <p className="text-gray-600 text-sm mb-3">
                L'expertise sportive de Puma au service de la sécurité.
                Design moderne et technologies issues du sport.
              </p>
              <Link href="/marques/puma" className="text-orange-600 hover:underline text-sm">
                Voir les modèles →
              </Link>
            </div>
            <div className="bg-white rounded-xl p-5">
              <h3 className="font-bold text-gray-900 mb-2">Sparco</h3>
              <p className="text-gray-600 text-sm mb-3">
                Du monde de la compétition automobile, des chaussures
                au look racing et à l'ergonomie sportive.
              </p>
              <Link href="/marques/sparco" className="text-orange-600 hover:underline text-sm">
                Voir les modèles →
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-green-50 border border-green-200 rounded-xl p-6 mb-12">
          <h3 className="font-semibold text-green-900 mb-3">Pourquoi choisir un style sport ?</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <ul className="text-gray-700 space-y-2">
              <li>✓ <strong>Confort supérieur</strong> : technologies issues du running</li>
              <li>✓ <strong>Légèreté</strong> : moins de fatigue en fin de journée</li>
              <li>✓ <strong>Style moderne</strong> : look casual apprécié</li>
            </ul>
            <ul className="text-gray-700 space-y-2">
              <li>✓ <strong>Polyvalence</strong> : travail et trajets</li>
              <li>✓ <strong>Respirabilité</strong> : idéal en intérieur</li>
              <li>✓ <strong>Flexibilité</strong> : liberté de mouvement</li>
            </ul>
          </div>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Chaussures de sécurité sport : le guide</h2>
          <p>
            Les <strong>chaussures de sécurité sport</strong> sont devenues les best-sellers
            du marché de la chaussure de travail. Leur succès s'explique par leur capacité
            à offrir le confort et le look d'une basket de running tout en garantissant
            une protection certifiée.
          </p>
          <p>
            Les marques comme U-Power ont révolutionné le secteur en intégrant des
            technologies de pointe comme la semelle Infinergy (utilisée dans les Adidas Boost)
            dans des chaussures de sécurité, offrant un retour d'énergie inégalé.
          </p>
          <p>
            Pour les travailleurs qui passent leurs journées debout ou en déplacement,
            les <strong>baskets de sécurité sportives</strong> représentent le meilleur
            compromis entre confort, légèreté et protection.
          </p>
        </section>
      </div>
    </div>
  );
}
