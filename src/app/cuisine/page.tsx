import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { getImageUrl } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Chaussures de Sécurité Cuisine - Antidérapantes Restauration',
  description: 'Chaussures de sécurité pour cuisine et restauration : antidérapantes SRC, résistantes aux graisses. Sabots, mocassins. Shoes for Crews, Nordways.',
  keywords: 'chaussures de sécurité cuisine, chaussure restauration, sabot cuisine, chaussure antidérapante cuisine',
};

const featuredProducts = products.filter(p =>
  p.categorySlug.includes('cuisine') || p.categorySlug.includes('sabots')
).slice(0, 8);

export default function ChaussuresCuisine() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Chaussures Cuisine</li>
          </ol>
        </nav>

        <header className="relative rounded-2xl overflow-hidden mb-12">
          <div className="absolute inset-0">
            <Image
              src={getImageUrl('cuisine')}
              alt="Chaussures de cuisine"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-800/70" />
          </div>
          <div className="relative py-16 px-8 md:px-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Chaussures de Sécurité<br />
              <span className="text-amber-400">Cuisine & Restauration</span>
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mb-8">
              Antidérapantes, confortables et faciles à nettoyer. Les chaussures
              indispensables pour les professionnels de la restauration.
            </p>
          </div>
        </header>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-amber-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">🚫</span>
            <h3 className="font-semibold text-gray-900">Antidérapant SRC</h3>
            <p className="text-gray-600 text-sm">Adhérence maximale sols mouillés</p>
          </div>
          <div className="bg-amber-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">🧼</span>
            <h3 className="font-semibold text-gray-900">Facile à nettoyer</h3>
            <p className="text-gray-600 text-sm">Matériaux lavables</p>
          </div>
          <div className="bg-amber-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">💧</span>
            <h3 className="font-semibold text-gray-900">Résistant graisses</h3>
            <p className="text-gray-600 text-sm">Huiles et produits cuisine</p>
          </div>
          <div className="bg-amber-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">☁️</span>
            <h3 className="font-semibold text-gray-900">Ultra confort</h3>
            <p className="text-gray-600 text-sm">Pour longues heures debout</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Types de chaussures cuisine</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Sabots</h3>
              <p className="text-gray-600 text-sm mb-3">Enfilage rapide, idéal vestiaires. Talon fermé ou ouvert selon les modèles.</p>
              <Link href="/sabots-securite-sabot-travail-c818" className="text-amber-600 hover:text-amber-700 text-sm font-medium">
                Voir les sabots →
              </Link>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Mocassins</h3>
              <p className="text-gray-600 text-sm mb-3">Style classique, maintien confortable. Parfait pour salle et accueil.</p>
              <Link href="/chaussures-cuisine-restauration-c830" className="text-amber-600 hover:text-amber-700 text-sm font-medium">
                Voir les mocassins →
              </Link>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Baskets cuisine</h3>
              <p className="text-gray-600 text-sm mb-3">Look moderne, performance antidérapante. Pour équipes jeunes et dynamiques.</p>
              <Link href="/baskets-securite" className="text-amber-600 hover:text-amber-700 text-sm font-medium">
                Voir les baskets →
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-amber-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">La norme SRC expliquée</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-600 mb-4">
                La norme <strong>SRC</strong> est la référence pour les chaussures antidérapantes.
                Elle combine les tests sur carrelage mouillé (SRA) et sol acier huilé (SRB).
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>• <strong>SRA</strong> : sols carrelés mouillés avec détergent</li>
                <li>• <strong>SRB</strong> : sols acier avec glycérine (simule l'huile)</li>
                <li>• <strong>SRC</strong> : SRA + SRB = adhérence maximale</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Nos recommandations</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• <strong>Cuisine chaude</strong> : sabots avec semelle SRC</li>
                <li>• <strong>Service en salle</strong> : mocassins noirs élégants</li>
                <li>• <strong>Plonge</strong> : sabots fermés imperméables</li>
                <li>• <strong>Boulangerie</strong> : chaussures légères respirantes</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="produits" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Nos chaussures cuisine</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.length > 0 ? (
              featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              products.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </div>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Guide des chaussures de sécurité cuisine</h2>
          <p>
            Les <strong>chaussures de sécurité cuisine</strong> doivent répondre à des exigences spécifiques :
            antidérapance sur sols mouillés et gras, résistance aux produits alimentaires, facilité de
            nettoyage et confort pour les longues heures de service.
          </p>
          <p>
            En restauration, la norme SRC (antidérapante) est plus importante que la coque de protection.
            De nombreuses chaussures cuisine sont classées O2 SRC (sans coque) ou S2 SRC (avec coque)
            selon les besoins de l'établissement.
          </p>
        </section>
      </div>
    </div>
  );
}
