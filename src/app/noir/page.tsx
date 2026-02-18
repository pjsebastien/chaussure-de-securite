import { Metadata } from 'next';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export const metadata: Metadata = {
  title: 'Chaussures de Sécurité Noires - Modèles Noir et Discrets',
  description: 'Chaussures de sécurité noires : large choix de modèles noirs, discrets et professionnels. Baskets, montantes, basses en coloris noir.',
  keywords: 'chaussure de sécurité noire, basket sécurité noir, chaussure travail noire, chaussure sécurité noir homme femme',
};

// Filtrer les produits noirs
const blackProducts = products.filter(p =>
  p.colors?.includes('Noir') ||
  p.name.toLowerCase().includes('noir') ||
  p.name.toLowerCase().includes('black')
).slice(0, 12);

// Fallback si pas assez de produits
const displayProducts = blackProducts.length >= 6 ? blackProducts : products.slice(0, 12);

export default function NoirPage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Chaussures Noires</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Chaussures de Sécurité<br />
            <span className="text-gray-300">Noires</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            Le classique indémodable. Les chaussures noires s'adaptent à tous les
            environnements et toutes les tenues professionnelles.
          </p>
        </header>

        <section className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gray-50 rounded-xl p-6 text-center">
            <span className="text-3xl mb-3 block">👔</span>
            <h3 className="font-bold text-gray-900 mb-2">Polyvalence</h3>
            <p className="text-gray-600 text-sm">
              S'accorde avec toutes les tenues de travail
            </p>
          </div>
          <div className="bg-gray-50 rounded-xl p-6 text-center">
            <span className="text-3xl mb-3 block">✨</span>
            <h3 className="font-bold text-gray-900 mb-2">Discrétion</h3>
            <p className="text-gray-600 text-sm">
              Look professionnel et sobre
            </p>
          </div>
          <div className="bg-gray-50 rounded-xl p-6 text-center">
            <span className="text-3xl mb-3 block">🧹</span>
            <h3 className="font-bold text-gray-900 mb-2">Entretien facile</h3>
            <p className="text-gray-600 text-sm">
              Les salissures se voient moins
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Types de chaussures noires</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <h3 className="font-bold text-gray-900 mb-2">Baskets noires</h3>
              <p className="text-gray-600 text-sm mb-3">
                Style sportif, confort optimal pour les journées actives.
              </p>
              <Link href="/basses" className="text-amber-600 hover:underline text-sm">
                Voir les baskets →
              </Link>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <h3 className="font-bold text-gray-900 mb-2">Montantes noires</h3>
              <p className="text-gray-600 text-sm mb-3">
                Maintien cheville, protection renforcée pour le BTP.
              </p>
              <Link href="/montantes" className="text-amber-600 hover:underline text-sm">
                Voir les montantes →
              </Link>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <h3 className="font-bold text-gray-900 mb-2">Mocassins noirs</h3>
              <p className="text-gray-600 text-sm mb-3">
                Élégance et praticité sans lacets.
              </p>
              <Link href="/sans-lacets" className="text-amber-600 hover:underline text-sm">
                Voir les mocassins →
              </Link>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <h3 className="font-bold text-gray-900 mb-2">Cuisine noires</h3>
              <p className="text-gray-600 text-sm mb-3">
                Modèles spécifiques pour la restauration.
              </p>
              <Link href="/cuisine" className="text-amber-600 hover:underline text-sm">
                Voir la cuisine →
              </Link>
            </div>
          </div>
        </section>

        <section id="produits" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Notre sélection noire</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {displayProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="bg-gray-100 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Secteurs où le noir est privilégié</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Restauration</h3>
              <p className="text-gray-600 text-sm">
                Le noir est souvent exigé en cuisine et en salle pour une tenue uniforme
                et professionnelle. Il cache les taches et s'accorde avec les tabliers.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Sécurité privée</h3>
              <p className="text-gray-600 text-sm">
                Les agents de sécurité portent généralement des chaussures noires pour
                un look sobre et autoritaire, assorti à l'uniforme.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Industrie</h3>
              <p className="text-gray-600 text-sm">
                Le noir reste le classique en milieu industriel : discret, professionnel,
                et ne montre pas les traces de graisse ou d'huile.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-12">
          <h3 className="font-semibold text-amber-900 mb-3">Le noir : un choix pratique</h3>
          <ul className="text-gray-700 space-y-2">
            <li>✓ <strong>Universel</strong> : va avec toutes les couleurs de vêtements</li>
            <li>✓ <strong>Professionnel</strong> : look sobre et sérieux</li>
            <li>✓ <strong>Pratique</strong> : masque mieux les salissures que les couleurs claires</li>
            <li>✓ <strong>Intemporel</strong> : ne se démode jamais</li>
          </ul>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Chaussures de sécurité noires : le guide</h2>
          <p>
            Les <strong>chaussures de sécurité noires</strong> restent le choix numéro un
            des professionnels. Ce coloris classique présente de nombreux avantages :
            polyvalence, discrétion, facilité d'entretien et look professionnel.
          </p>
          <p>
            Que vous cherchiez des <strong>baskets de sécurité noires</strong> pour un
            style décontracté ou des <strong>chaussures de sécurité noires habillées</strong>
            pour un environnement plus formel, vous trouverez un large choix de modèles.
          </p>
          <p>
            Pour certains secteurs comme la restauration ou la sécurité, le noir est
            souvent imposé par le dress code de l'entreprise, ce qui en fait un
            incontournable de la garde-robe professionnelle.
          </p>
        </section>
      </div>
    </div>
  );
}
