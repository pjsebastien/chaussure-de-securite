import { Metadata } from 'next';
import Link from 'next/link';
import { brands } from '@/data/brands';

export const metadata: Metadata = {
  title: 'Nos Marques de Chaussures de Sécurité',
  description: 'Découvrez toutes nos marques de chaussures de sécurité : U-Power, Shoes for Crews, Lemaitre, Delta Plus, Parade, Jallatte et plus.',
};

export default function MarquesPage() {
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
              <li className="text-gray-900 font-medium">Marques</li>
            </ol>
          </nav>

          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Nos Marques Partenaires
          </h1>
          <p className="text-gray-600 max-w-3xl">
            Nous travaillons avec les meilleures marques de chaussures de sécurité
            pour vous garantir qualité, confort et protection optimale.
          </p>
        </div>

        {/* Brands grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {brands.map((brand) => (
            <Link
              key={brand.code}
              href={`/marques/${brand.code}`}
              className="block p-8 bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow border border-gray-100 group"
            >
              <div className="w-16 h-16 bg-amber-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-amber-200 transition-colors">
                <span className="text-2xl font-bold text-amber-600 uppercase">
                  {brand.code}
                </span>
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-amber-600 transition-colors">
                {brand.name}
              </h2>
              <p className="text-gray-600 text-sm">{brand.description}</p>
              <span className="inline-flex items-center gap-2 mt-6 text-amber-600 font-medium">
                Voir les produits
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
