'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { searchProducts, getAllProducts } from '@/data/products';

export default function RecherchePage() {
  const [query, setQuery] = useState('');
  const allProducts = getAllProducts();

  const results = useMemo(() => {
    if (!query.trim()) {
      return allProducts;
    }
    return searchProducts(query);
  }, [query, allProducts]);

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
              <li className="text-gray-900 font-medium">Recherche</li>
            </ol>
          </nav>

          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Rechercher un produit
          </h1>

          {/* Search input */}
          <div className="max-w-2xl">
            <div className="relative">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher une chaussure, marque, norme..."
                className="w-full px-6 py-4 pr-14 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-lg"
              />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-amber-500">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Results count */}
        <div className="mb-6">
          <p className="text-gray-600">
            {query ? (
              <>
                <span className="font-semibold">{results.length}</span> résultat(s) pour &quot;{query}&quot;
              </>
            ) : (
              <>
                <span className="font-semibold">{results.length}</span> produits disponibles
              </>
            )}
          </p>
        </div>

        {/* Results */}
        {results.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-gray-50 rounded-xl">
            <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <p className="text-gray-500 mb-4">
              Aucun produit trouvé pour &quot;{query}&quot;
            </p>
            <button
              onClick={() => setQuery('')}
              className="text-amber-600 hover:text-amber-700 font-medium"
            >
              Effacer la recherche
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
