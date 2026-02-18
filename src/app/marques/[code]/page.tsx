import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { getBrandByCode, brands } from '@/data/brands';
import { getProductsByBrand } from '@/data/products';

interface PageProps {
  params: Promise<{ code: string }>;
}

export async function generateStaticParams() {
  return brands.map((brand) => ({
    code: brand.code,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { code } = await params;
  const brand = getBrandByCode(code);

  if (!brand) {
    return { title: 'Marque non trouvée' };
  }

  return {
    title: brand.seoTitle || `${brand.name} - Chaussures de Sécurité`,
    description: brand.seoDescription || brand.description,
  };
}

// Marques alternatives pour les marques informationnelles
const brandAlternatives: Record<string, string[]> = {
  'nike': ['puma', 'up', 'diadora', 'reebok'],
  'adidas': ['puma', 'reebok', 'up', 'diadora'],
  'new-balance': ['skechers', 'up', 'base', 'asics'],
};

export default async function BrandPage({ params }: PageProps) {
  const { code } = await params;
  const brand = getBrandByCode(code);

  if (!brand) {
    notFound();
  }

  const products = getProductsByBrand(code);
  const isInformational = brand.isInformational;
  const alternatives = brandAlternatives[code] || [];
  const alternativeBrands = alternatives.map(c => getBrandByCode(c)).filter(Boolean);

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
              <Link href="/marques" className="hover:text-amber-600">
                Marques
              </Link>
            </li>
            <li>/</li>
            <li className="text-gray-900 font-medium">{brand.name}</li>
          </ol>
        </nav>

        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-6 mb-6">
            <div className={`w-20 h-20 rounded-xl flex items-center justify-center ${isInformational ? 'bg-gray-100' : 'bg-amber-100'}`}>
              <span className={`text-3xl font-bold uppercase ${isInformational ? 'text-gray-400' : 'text-amber-600'}`}>
                {brand.code.substring(0, 3)}
              </span>
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">
                {isInformational ? `Chaussures de Sécurité ${brand.name}` : brand.name}
              </h1>
              {!isInformational && (
                <p className="text-gray-500 mt-1">{products.length} produits</p>
              )}
            </div>
          </div>
          <p className="text-gray-600 max-w-3xl text-lg">{brand.description}</p>
        </div>

        {/* Contenu informationnel pour Nike, Adidas, etc. */}
        {isInformational && (
          <div className="mb-12">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h2 className="font-semibold text-amber-900 mb-2">
                    {brand.name} ne fabrique pas de chaussures de sécurité
                  </h2>
                  <p className="text-amber-800">
                    Contrairement à une idée répandue, <strong>{brand.name}</strong> ne propose pas de gamme de chaussures de sécurité normées (EN ISO 20345).
                    Si vous recherchez des baskets de sécurité au style sportif, nous vous recommandons les marques ci-dessous qui proposent des alternatives de qualité.
                  </p>
                </div>
              </div>
            </div>

            {/* Alternatives recommandées */}
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Alternatives recommandées au style {brand.name}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {alternativeBrands.map((altBrand) => altBrand && (
                <Link
                  key={altBrand.code}
                  href={`/marques/${altBrand.code}`}
                  className="block p-6 bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow border border-gray-100 group"
                >
                  <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-amber-200 transition-colors">
                    <span className="text-lg font-bold text-amber-600 uppercase">
                      {altBrand.code.substring(0, 3)}
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors">
                    {altBrand.name}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2">{altBrand.description}</p>
                </Link>
              ))}
            </div>

            {/* Section informative */}
            <div className="bg-gray-50 rounded-xl p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Pourquoi chercher des chaussures de sécurité {brand.name} ?
              </h2>
              <div className="prose prose-gray max-w-none">
                <p>
                  Beaucoup de professionnels recherchent des chaussures de sécurité au style sportif,
                  inspirées de marques comme {brand.name}. C'est tout à fait compréhensible : le confort
                  et le design moderne sont importants pour le bien-être au travail.
                </p>
                <p>
                  La bonne nouvelle, c'est que plusieurs fabricants spécialisés proposent aujourd'hui
                  des <strong>baskets de sécurité</strong> au look sportif, tout en respectant les normes
                  de protection EN ISO 20345 (S1P, S3, etc.).
                </p>
                <h3>Ce qu'il faut savoir</h3>
                <ul>
                  <li><strong>Puma Safety</strong> : la vraie alternative officielle avec le style Puma</li>
                  <li><strong>Reebok Work</strong> : chaussures de sécurité au design athlétique</li>
                  <li><strong>U-Power</strong> : design moderne et technologies de confort avancées</li>
                  <li><strong>Diadora Utility</strong> : style italien sportif avec protection normée</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Products - only for real brands */}
        {!isInformational && (
          <>
            {products.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-gray-50 rounded-xl">
                <p className="text-gray-500 mb-4">
                  Les produits {brand.name} seront bientôt disponibles.
                </p>
                <p className="text-gray-400 text-sm mb-6">
                  En attendant, découvrez nos autres marques de chaussures de sécurité.
                </p>
                <Link href="/categories" className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                  Voir toutes les catégories
                </Link>
              </div>
            )}

            {/* Section SEO additionnelle */}
            <section className="mt-16 bg-gray-50 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                À propos de {brand.name}
              </h2>
              <div className="prose prose-gray max-w-none">
                <p>{brand.description}</p>
                <p>
                  Découvrez notre sélection de chaussures de sécurité {brand.name} adaptées à tous les métiers :
                  BTP, industrie, logistique, agroalimentaire et bien plus. Toutes nos chaussures sont conformes
                  aux normes européennes EN ISO 20345.
                </p>
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
