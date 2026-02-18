import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { getProductBySlug, getProductsByCategory, getAllProducts } from '@/data/products';
import { getCategoryBySlug, getAllCategories } from '@/data/categories';
import { getNormeBySlug, getAllNormes } from '@/data/normes';
import { formatPrice, getImageUrl } from '@/lib/utils';

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Génération des pages statiques
export async function generateStaticParams() {
  const products = getAllProducts();
  const categories = getAllCategories();
  const normes = getAllNormes();

  const params = [
    // URLs produits avec .htm
    ...products.map((p) => ({ slug: `${p.slug}.htm` })),
    // URLs catégories
    ...categories.map((c) => ({ slug: c.slug })),
    // URLs normes avec .htm
    ...normes.map((n) => ({ slug: `${n.slug}.htm` })),
  ];

  return params;
}

// Génération des métadonnées
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const cleanSlug = slug.replace(/\.htm$/, '');

  const product = getProductBySlug(cleanSlug);
  if (product) {
    return {
      title: `${product.name} ${product.brand} - ${product.norme}`,
      description: product.description,
      openGraph: {
        title: `${product.name} - Chaussures de Sécurité`,
        description: product.description,
        images: [getImageUrl(product.image)],
      },
    };
  }

  const category = getCategoryBySlug(cleanSlug);
  if (category) {
    return {
      title: category.name,
      description: category.description,
    };
  }

  const norme = getNormeBySlug(cleanSlug);
  if (norme) {
    return {
      title: `${norme.code} - ${norme.name}`,
      description: norme.description.slice(0, 160),
    };
  }

  return {
    title: 'Page non trouvée',
  };
}

export default async function DynamicPage({ params }: PageProps) {
  const { slug } = await params;
  const cleanSlug = slug.replace(/\.htm$/, '');

  // Vérifier si c'est un produit
  const product = getProductBySlug(cleanSlug);
  if (product) {
    return <ProductPage product={product} />;
  }

  // Vérifier si c'est une catégorie
  const category = getCategoryBySlug(cleanSlug);
  if (category) {
    const products = getProductsByCategory(category.slug);
    return <CategoryPage category={category} products={products} />;
  }

  // Vérifier si c'est une norme
  const norme = getNormeBySlug(cleanSlug);
  if (norme) {
    return <NormePage norme={norme} />;
  }

  notFound();
}

// Composant page produit
function ProductPage({ product }: { product: ReturnType<typeof getProductBySlug> }) {
  if (!product) return null;

  const relatedProducts = getProductsByCategory(product.categorySlug)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li>
              <Link href="/" className="hover:text-amber-600">
                Accueil
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href={`/${product.categorySlug}`} className="hover:text-amber-600">
                {product.category}
              </Link>
            </li>
            <li>/</li>
            <li className="text-gray-900 font-medium">{product.name}</li>
          </ol>
        </nav>

        {/* Product details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Image */}
          <div className="relative aspect-square bg-white rounded-2xl overflow-hidden shadow-sm">
            <Image
              src={getImageUrl(product.image)}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
            {discount > 0 && (
              <span className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                -{discount}%
              </span>
            )}
          </div>

          {/* Info */}
          <div>
            <p className="text-amber-600 font-medium mb-2">{product.brand}</p>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>

            {/* Rating placeholder */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex text-amber-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm text-gray-500">(47 avis)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-4xl font-bold text-gray-900">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-xl text-gray-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            {/* Norme */}
            <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-800 px-4 py-2 rounded-lg mb-6">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span className="font-medium">Norme {product.norme}</span>
            </div>

            {/* Description */}
            <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>

            {/* Features */}
            <div className="mb-8">
              <h3 className="font-semibold text-gray-900 mb-3">Caractéristiques :</h3>
              <ul className="grid grid-cols-2 gap-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                    <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Stock status */}
            <div className="flex items-center gap-2 mb-6">
              {product.inStock ? (
                <>
                  <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                  <span className="text-green-600 font-medium">En stock</span>
                </>
              ) : (
                <>
                  <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                  <span className="text-red-600 font-medium">Rupture de stock</span>
                </>
              )}
            </div>

            {/* Size selector placeholder */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pointure
              </label>
              <select className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-amber-500 focus:border-amber-500">
                <option>Sélectionnez votre pointure</option>
                {[36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47].map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>

            {/* Add to cart */}
            <div className="flex gap-4">
              <button className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-semibold py-4 px-8 rounded-lg transition-colors">
                Ajouter au panier
              </button>
              <button className="p-4 border border-gray-300 rounded-lg hover:border-amber-500 hover:text-amber-500 transition-colors">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>

            {/* Trust badges */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <div className="grid grid-cols-3 gap-4 text-center text-sm text-gray-500">
                <div>
                  <svg className="w-8 h-8 mx-auto mb-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                  <span>Livraison 48h</span>
                </div>
                <div>
                  <svg className="w-8 h-8 mx-auto mb-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Satisfait ou remboursé</span>
                </div>
                <div>
                  <svg className="w-8 h-8 mx-auto mb-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <span>Paiement sécurisé</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              Produits similaires
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

// Composant page catégorie
function CategoryPage({
  category,
  products,
}: {
  category: ReturnType<typeof getCategoryBySlug>;
  products: ReturnType<typeof getProductsByCategory>;
}) {
  if (!category) return null;

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li>
              <Link href="/" className="hover:text-amber-600">
                Accueil
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/categories" className="hover:text-amber-600">
                Catégories
              </Link>
            </li>
            <li>/</li>
            <li className="text-gray-900 font-medium">{category.name}</li>
          </ol>
        </nav>

        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{category.name}</h1>
          <p className="text-gray-600 max-w-3xl">{category.description}</p>
        </div>

        {/* Filters placeholder */}
        <div className="flex flex-wrap gap-4 mb-8">
          <select className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-amber-500">
            <option>Toutes les marques</option>
            <option>U-Power</option>
            <option>Shoes for Crews</option>
            <option>Lemaitre</option>
            <option>Delta Plus</option>
          </select>
          <select className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-amber-500">
            <option>Toutes les normes</option>
            <option>S1</option>
            <option>S1P</option>
            <option>S2</option>
            <option>S3</option>
          </select>
          <select className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-amber-500">
            <option>Trier par</option>
            <option>Prix croissant</option>
            <option>Prix décroissant</option>
            <option>Nouveautés</option>
          </select>
        </div>

        {/* Products grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-500">Aucun produit trouvé dans cette catégorie.</p>
          </div>
        )}
      </div>
    </div>
  );
}

// Composant page norme
function NormePage({ norme }: { norme: ReturnType<typeof getNormeBySlug> }) {
  if (!norme) return null;

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li>
              <Link href="/" className="hover:text-amber-600">
                Accueil
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/normes" className="hover:text-amber-600">
                Normes
              </Link>
            </li>
            <li>/</li>
            <li className="text-gray-900 font-medium">{norme.code}</li>
          </ol>
        </nav>

        {/* Content */}
        <article className="max-w-4xl">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{norme.name}</h1>
          <p className="text-xl text-amber-600 font-medium mb-8">{norme.code}</p>

          <div className="prose max-w-none">
            {norme.description.split('\n').map((paragraph, index) => {
              if (paragraph.startsWith('##')) {
                return (
                  <h2 key={index} className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                    {paragraph.replace('## ', '')}
                  </h2>
                );
              }
              if (paragraph.startsWith('###')) {
                return (
                  <h3 key={index} className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                    {paragraph.replace('### ', '')}
                  </h3>
                );
              }
              if (paragraph.startsWith('- ')) {
                return (
                  <li key={index} className="text-gray-600 ml-4">
                    {paragraph.replace('- ', '')}
                  </li>
                );
              }
              if (paragraph.trim()) {
                return (
                  <p key={index} className="text-gray-600 mb-4">
                    {paragraph}
                  </p>
                );
              }
              return null;
            })}
          </div>
        </article>
      </div>
    </div>
  );
}
