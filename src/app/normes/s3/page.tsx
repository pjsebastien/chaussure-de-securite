import { Metadata } from 'next';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { getAllProducts } from '@/data/products';

export const metadata: Metadata = {
  title: 'Norme S3 Chaussures de Sécurité : Guide Complet [2024]',
  description: 'Tout savoir sur la norme S3 pour les chaussures de sécurité : caractéristiques, avantages, différences avec S1P. Guide complet pour le BTP et l\'industrie.',
  keywords: ['norme chaussure de sécurité s3', 'chaussures de sécurité norme s3', 'norme s3', 'chaussure s3'],
};

export default function NormeS3Page() {
  const s3Products = getAllProducts().filter(p =>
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
            <li className="text-gray-900 font-medium">Norme S3</li>
          </ol>
        </nav>

        <div className="max-w-4xl">
          {/* Header */}
          <header className="mb-10">
            <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              EN ISO 20345:2022
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Norme S3 : La Protection Complète pour Chaussures de Sécurité
            </h1>
            <p className="text-xl text-gray-600">
              La <strong>norme S3</strong> est le standard de référence pour les chaussures de sécurité professionnelles. Elle offre la protection la plus complète pour le travail en extérieur, sur les chantiers et dans l'industrie.
            </p>
          </header>

          {/* Quick summary */}
          <section className="bg-amber-50 p-6 rounded-xl mb-10">
            <h2 className="text-lg font-semibold text-amber-900 mb-4">En résumé : la norme S3 garantit</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-2">
                <span className="text-green-500 text-xl">✓</span>
                <span className="text-amber-800 text-sm">Embout 200 joules</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-500 text-xl">✓</span>
                <span className="text-amber-800 text-sm">Antistatique</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-500 text-xl">✓</span>
                <span className="text-amber-800 text-sm">Anti-perforation</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-500 text-xl">✓</span>
                <span className="text-amber-800 text-sm">Résistant à l'eau</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-500 text-xl">✓</span>
                <span className="text-amber-800 text-sm">Semelle crantée</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-500 text-xl">✓</span>
                <span className="text-amber-800 text-sm">Absorption talon</span>
              </div>
            </div>
          </section>

          {/* What is S3 */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Qu'est-ce que la Norme S3 ?
            </h2>
            <div className="prose text-gray-600">
              <p>
                La <strong>norme S3</strong> fait partie de la classification européenne <strong>EN ISO 20345:2022</strong> pour les chaussures de sécurité. Elle représente le niveau de protection le plus élevé pour les chaussures à tige en cuir ou textile (par opposition aux bottes S4/S5 en polymère).
              </p>
              <p>
                Une chaussure certifiée S3 cumule <strong>toutes les protections</strong> des niveaux inférieurs (S1, S1P et S2) plus des caractéristiques spécifiques pour le travail en extérieur.
              </p>
            </div>
          </section>

          {/* Detailed characteristics */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Caractéristiques Détaillées de la Norme S3
            </h2>

            <div className="space-y-4">
              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🛡️</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Embout de Protection (200 Joules)</h3>
                    <p className="text-gray-600 text-sm">
                      L'embout (acier, aluminium ou composite) résiste à un choc de 200 joules et une compression de 15 kN. Cela équivaut à une charge de 20 kg tombant d'1 mètre de hauteur.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">⚡</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Propriétés Antistatiques (A)</h3>
                    <p className="text-gray-600 text-sm">
                      La chaussure dissipe les charges électrostatiques accumulées par le corps. La résistance électrique est comprise entre 10⁵ et 10⁹ ohms.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">📍</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Semelle Anti-perforation (P)</h3>
                    <p className="text-gray-600 text-sm">
                      Une insert métallique ou textile (Kevlar) dans la semelle empêche la pénétration d'objets pointus (clous, vis, débris). Résiste à une force de 1100 N minimum.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">💧</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Tige Hydrofuge (WRU)</h3>
                    <p className="text-gray-600 text-sm">
                      Le cuir ou textile de la tige est traité pour résister à la pénétration d'eau pendant au moins 60 minutes. Absorption d'eau limitée à 30% maximum.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🏔️</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Semelle à Crampons</h3>
                    <p className="text-gray-600 text-sm">
                      La semelle extérieure possède un profil cranté qui améliore l'adhérence sur les terrains accidentés, boueux ou glissants. Indispensable pour le travail en extérieur.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🦶</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Absorption d'Énergie au Talon (E)</h3>
                    <p className="text-gray-600 text-sm">
                      Le talon absorbe au minimum 20 joules d'énergie pour réduire la fatigue et les chocs lors de la marche prolongée. Essentiel pour le confort quotidien.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* S3 vs S1P */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Différence entre S3 et S1P
            </h2>
            <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-3 text-left font-semibold text-gray-900">Caractéristique</th>
                    <th className="px-4 py-3 text-center font-semibold text-gray-900">S1P</th>
                    <th className="px-4 py-3 text-center font-semibold text-amber-700 bg-amber-50">S3</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="px-4 py-3 text-gray-700">Protection embout</td>
                    <td className="px-4 py-3 text-center text-green-500">✓</td>
                    <td className="px-4 py-3 text-center text-green-500 bg-amber-50">✓</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-gray-700">Antistatique</td>
                    <td className="px-4 py-3 text-center text-green-500">✓</td>
                    <td className="px-4 py-3 text-center text-green-500 bg-amber-50">✓</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-gray-700">Anti-perforation</td>
                    <td className="px-4 py-3 text-center text-green-500">✓</td>
                    <td className="px-4 py-3 text-center text-green-500 bg-amber-50">✓</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-gray-700 font-medium">Résistance à l'eau</td>
                    <td className="px-4 py-3 text-center text-red-400">✗</td>
                    <td className="px-4 py-3 text-center text-green-500 bg-amber-50">✓</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-gray-700 font-medium">Semelle crantée</td>
                    <td className="px-4 py-3 text-center text-red-400">✗</td>
                    <td className="px-4 py-3 text-center text-green-500 bg-amber-50">✓</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 text-gray-900 font-semibold">Usage recommandé</td>
                    <td className="px-4 py-3 text-center text-gray-600">Intérieur sec</td>
                    <td className="px-4 py-3 text-center text-amber-700 font-semibold bg-amber-50">Extérieur / BTP</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-gray-600">
              <strong>En résumé :</strong> La S3 est idéale dès que vous travaillez en extérieur ou dans un environnement humide. La S1P suffit pour le travail en intérieur sec.
            </p>
          </section>

          {/* Who needs S3 */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Pour Qui la Norme S3 est-elle Obligatoire ?
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-3">Secteurs concernés</h4>
                <ul className="text-gray-600 text-sm space-y-2">
                  <li className="flex items-center gap-2"><span className="text-amber-500">•</span> BTP et construction</li>
                  <li className="flex items-center gap-2"><span className="text-amber-500">•</span> Travaux publics</li>
                  <li className="flex items-center gap-2"><span className="text-amber-500">•</span> Industrie lourde</li>
                  <li className="flex items-center gap-2"><span className="text-amber-500">•</span> Métallurgie</li>
                  <li className="flex items-center gap-2"><span className="text-amber-500">•</span> Travaux forestiers</li>
                </ul>
              </div>
              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-3">Métiers types</h4>
                <ul className="text-gray-600 text-sm space-y-2">
                  <li className="flex items-center gap-2"><span className="text-amber-500">•</span> Maçon, coffreur, ferrailleur</li>
                  <li className="flex items-center gap-2"><span className="text-amber-500">•</span> Conducteur d'engins</li>
                  <li className="flex items-center gap-2"><span className="text-amber-500">•</span> Charpentier, couvreur</li>
                  <li className="flex items-center gap-2"><span className="text-amber-500">•</span> Soudeur industriel</li>
                  <li className="flex items-center gap-2"><span className="text-amber-500">•</span> Agent de voirie</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Products section */}
          {s3Products.length > 0 && (
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Nos Chaussures de Sécurité S3
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {s3Products.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              <div className="mt-6 text-center">
                <Link
                  href="/chaussures-securite-travail-chantier-c810"
                  className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-semibold"
                >
                  Voir toutes les chaussures S3
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </section>
          )}

          {/* CTA */}
          <section className="bg-amber-500 text-white p-8 rounded-2xl">
            <h2 className="text-2xl font-bold mb-4">Besoin de conseils ?</h2>
            <p className="text-amber-100 mb-6">
              Notre équipe d'experts vous aide à choisir les chaussures S3 adaptées à votre métier.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="bg-white text-amber-600 hover:bg-amber-50 font-semibold py-3 px-6 rounded-lg transition-colors">
                Nous contacter
              </Link>
              <Link href="/normes/btp" className="bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                Guide BTP
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
