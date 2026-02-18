import { Metadata } from 'next';
import Link from 'next/link';
import CategoryCard from '@/components/CategoryCard';
import { getAllCategories } from '@/data/categories';

export const metadata: Metadata = {
  title: 'Toutes nos Catégories de Chaussures de Sécurité',
  description: 'Découvrez toutes nos catégories de chaussures de sécurité : baskets, bottes, sabots, rangers, chaussures de cuisine. Livraison rapide, meilleurs prix.',
};

export default function CategoriesPage() {
  const categories = getAllCategories();

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <nav className="mb-4 text-sm">
            <ol className="flex items-center gap-2 text-gray-500">
              <li>
                <Link href="/" className="hover:text-amber-600">
                  Accueil
                </Link>
              </li>
              <li>/</li>
              <li className="text-gray-900 font-medium">Catégories</li>
            </ol>
          </nav>

          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Nos Catégories de Chaussures de Sécurité
          </h1>
          <p className="text-gray-600 max-w-3xl">
            Trouvez la chaussure de sécurité adaptée à votre métier. Notre catalogue
            couvre tous les secteurs d'activité avec des produits certifiés aux normes
            européennes.
          </p>
        </div>

        {/* Categories grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>

        {/* SEO content */}
        <section className="mt-16 max-w-4xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Comment choisir sa catégorie de chaussures de sécurité ?
          </h2>
          <div className="prose text-gray-600">
            <p>
              Le choix de la bonne catégorie de chaussures de sécurité dépend de votre
              environnement de travail et des risques auxquels vous êtes exposé.
            </p>
            <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
              Pour le BTP et les chantiers
            </h3>
            <p>
              Optez pour des <strong>chaussures de sécurité S3</strong> qui offrent une
              protection complète : embout de protection, semelle anti-perforation,
              résistance à l'eau et semelle crantée.
            </p>
            <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
              Pour la restauration et la cuisine
            </h3>
            <p>
              Les <strong>sabots et chaussures antidérapantes</strong> sont essentiels.
              Privilégiez les modèles avec certification SRC pour une adhérence maximale
              sur sols gras et humides.
            </p>
            <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
              Pour l'industrie et la logistique
            </h3>
            <p>
              Les <strong>baskets de sécurité S1P</strong> allient confort et protection
              pour les métiers actifs nécessitant de nombreux déplacements.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
