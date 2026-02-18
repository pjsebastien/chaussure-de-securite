import { Metadata } from 'next';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { getAllProducts } from '@/data/products';

export const metadata: Metadata = {
  title: 'Norme Chaussure de Sécurité BTP : Obligations & Guide [2024]',
  description: 'Quelle norme de chaussure de sécurité pour le BTP ? Découvrez les obligations légales sur chantier, la norme S3 et nos conseils pour bien choisir.',
  keywords: ['norme chaussure de sécurité btp', 'chaussure sécurité chantier norme', 'epi chantier obligatoire', 'norme s3 btp'],
};

export default function NormeBTPPage() {
  const btpProducts = getAllProducts().filter(p =>
    p.categorySlug === 'chaussures-securite-travail-chantier-c810' ||
    p.norme.includes('S3')
  ).slice(0, 4);

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li><Link href="/normes" className="hover:text-amber-600">Normes</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">BTP</li>
          </ol>
        </nav>

        <div className="max-w-4xl">
          {/* Header */}
          <header className="mb-10">
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <span className="text-xl">🏗️</span>
              Chantier & Construction
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Norme Chaussure de Sécurité BTP : Le Guide Complet
            </h1>
            <p className="text-xl text-gray-600">
              Sur les chantiers du BTP, le port de chaussures de sécurité est <strong>obligatoire</strong>. Découvrez les normes à respecter et comment choisir la bonne protection.
            </p>
          </header>

          {/* Legal obligation */}
          <section className="bg-orange-50 border border-orange-200 p-6 rounded-xl mb-10">
            <div className="flex items-start gap-4">
              <div className="text-orange-500 text-2xl">⚖️</div>
              <div>
                <h3 className="font-semibold text-orange-800 mb-2">Obligation Légale</h3>
                <p className="text-orange-700 text-sm">
                  Le <strong>Code du travail</strong> (articles R4323-91 à R4323-106) impose à l'employeur de fournir des équipements de protection individuelle (EPI) adaptés aux risques. Sur les chantiers du BTP, les chaussures de sécurité conformes à la <strong>norme EN ISO 20345</strong> sont obligatoires.
                </p>
              </div>
            </div>
          </section>

          {/* S3 requirement */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              La Norme S3 : Le Standard du BTP
            </h2>

            <div className="bg-amber-50 p-6 rounded-xl mb-6">
              <h3 className="font-semibold text-amber-900 mb-4">Pourquoi la S3 est-elle recommandée pour le BTP ?</h3>
              <p className="text-amber-800 mb-4">
                La <strong>norme S3</strong> est le minimum requis sur la plupart des chantiers car elle combine toutes les protections nécessaires en environnement extérieur :
              </p>
              <div className="grid md:grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-amber-700">
                  <span className="text-green-500">✓</span>
                  <span>Protection contre les chocs (200J)</span>
                </div>
                <div className="flex items-center gap-2 text-amber-700">
                  <span className="text-green-500">✓</span>
                  <span>Semelle anti-perforation</span>
                </div>
                <div className="flex items-center gap-2 text-amber-700">
                  <span className="text-green-500">✓</span>
                  <span>Résistance à l'eau</span>
                </div>
                <div className="flex items-center gap-2 text-amber-700">
                  <span className="text-green-500">✓</span>
                  <span>Semelle crantée (adhérence)</span>
                </div>
                <div className="flex items-center gap-2 text-amber-700">
                  <span className="text-green-500">✓</span>
                  <span>Propriétés antistatiques</span>
                </div>
                <div className="flex items-center gap-2 text-amber-700">
                  <span className="text-green-500">✓</span>
                  <span>Absorption au talon</span>
                </div>
              </div>
            </div>

            <Link href="/normes/s3" className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-medium">
              En savoir plus sur la norme S3
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </section>

          {/* By job */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Normes Recommandées par Métier
            </h2>

            <div className="space-y-4">
              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">Maçon / Coffreur / Ferrailleur</h4>
                <p className="text-gray-600 text-sm mb-2">
                  Norme recommandée : <span className="font-semibold text-amber-600">S3 SRC + HRO</span>
                </p>
                <p className="text-gray-500 text-sm">
                  Protection maximale contre l'eau, la perforation et la chaleur du béton frais. Semelle antidérapante indispensable.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">Charpentier / Couvreur</h4>
                <p className="text-gray-600 text-sm mb-2">
                  Norme recommandée : <span className="font-semibold text-amber-600">S3 SRC montante</span>
                </p>
                <p className="text-gray-500 text-sm">
                  Chaussure montante pour le maintien de la cheville. Semelle adhérente pour travail en hauteur.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">Conducteur d'engins</h4>
                <p className="text-gray-600 text-sm mb-2">
                  Norme recommandée : <span className="font-semibold text-amber-600">S3 SRC + CI</span>
                </p>
                <p className="text-gray-500 text-sm">
                  Isolation au froid (CI) pour les longues heures en cabine. Semelle fine pour la sensibilité aux pédales.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">Plombier / Chauffagiste</h4>
                <p className="text-gray-600 text-sm mb-2">
                  Norme recommandée : <span className="font-semibold text-amber-600">S3 SRC</span>
                </p>
                <p className="text-gray-500 text-sm">
                  Protection contre l'humidité et les risques mécaniques. Légèreté appréciée pour les interventions variées.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">Carreleur / Plaquiste</h4>
                <p className="text-gray-600 text-sm mb-2">
                  Norme recommandée : <span className="font-semibold text-amber-600">S1P SRC</span> ou <span className="font-semibold text-amber-600">S3 SRC</span>
                </p>
                <p className="text-gray-500 text-sm">
                  Travail principalement en intérieur. S1P suffisante en environnement sec, S3 si exposition à l'humidité.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">Peintre en bâtiment</h4>
                <p className="text-gray-600 text-sm mb-2">
                  Norme recommandée : <span className="font-semibold text-amber-600">S1P SRC</span>
                </p>
                <p className="text-gray-500 text-sm">
                  Légèreté et confort prioritaires. Protection anti-perforation pour les sols encombrés.
                </p>
              </div>
            </div>
          </section>

          {/* Additional protections */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Protections Complémentaires sur Chantier
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">SRC - Antidérapant</h4>
                <p className="text-gray-600 text-sm">
                  Essentiel sur chantier. La norme SRC garantit une adhérence optimale sur sols humides, gras ou poussiéreux.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">HRO - Résistance Chaleur</h4>
                <p className="text-gray-600 text-sm">
                  La semelle résiste à 300°C par contact. Indispensable pour le travail avec bitume, soudure ou béton frais.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">CI - Isolation Froid</h4>
                <p className="text-gray-600 text-sm">
                  Protection contre le froid transmis par le sol. Recommandée pour les travaux hivernaux ou en chambre froide.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">M - Protection Métatarse</h4>
                <p className="text-gray-600 text-sm">
                  Protection additionnelle du dessus du pied. Recommandée pour la manutention de charges lourdes.
                </p>
              </div>
            </div>
          </section>

          {/* Products section */}
          {btpProducts.length > 0 && (
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Nos Chaussures de Sécurité pour le BTP
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {btpProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              <div className="mt-6 text-center">
                <Link
                  href="/chaussures-securite-travail-chantier-c810"
                  className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-semibold"
                >
                  Voir toute la sélection BTP
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </section>
          )}

          {/* CTA */}
          <section className="bg-orange-600 text-white p-8 rounded-2xl">
            <h2 className="text-2xl font-bold mb-4">Équipez vos Équipes</h2>
            <p className="text-orange-100 mb-6">
              Demandez un devis pour équiper vos collaborateurs avec des chaussures conformes aux normes du BTP.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="bg-white text-orange-600 hover:bg-orange-50 font-semibold py-3 px-6 rounded-lg transition-colors">
                Demander un devis
              </Link>
              <Link href="/normes/s3" className="bg-orange-700 hover:bg-orange-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                Détails norme S3
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
