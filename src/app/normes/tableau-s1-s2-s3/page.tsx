import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Tableau Normes Chaussures de Sécurité S1, S2, S3 [Comparatif 2024]',
  description: 'Tableau comparatif complet des normes de chaussures de sécurité S1, S1P, S2, S3, S4, S5. Découvrez les différences et choisissez la bonne protection.',
  keywords: ['tableau norme chaussure de sécurité', 'normes chaussures de sécurité s1 s2 s3', 'comparatif normes chaussures sécurité'],
};

export default function TableauNormesPage() {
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
            <li className="text-gray-900 font-medium">Tableau S1 S2 S3</li>
          </ol>
        </nav>

        <div className="max-w-5xl">
          {/* Header */}
          <header className="mb-10">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Tableau Comparatif des Normes S1, S2, S3
            </h1>
            <p className="text-xl text-gray-600">
              Comparez en un coup d'oeil les <strong>normes de chaussures de sécurité S1, S1P, S2 et S3</strong>. Ce tableau récapitulatif vous aide à identifier rapidement la protection adaptée à votre environnement de travail.
            </p>
          </header>

          {/* Main comparison table */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Tableau Récapitulatif Complet
            </h2>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-900 text-white">
                      <th className="px-4 py-4 text-left font-semibold">Caractéristique</th>
                      <th className="px-4 py-4 text-center font-semibold">SB</th>
                      <th className="px-4 py-4 text-center font-semibold">S1</th>
                      <th className="px-4 py-4 text-center font-semibold">S1P</th>
                      <th className="px-4 py-4 text-center font-semibold">S2</th>
                      <th className="px-4 py-4 text-center font-semibold bg-amber-600">S3</th>
                      <th className="px-4 py-4 text-center font-semibold">S4</th>
                      <th className="px-4 py-4 text-center font-semibold">S5</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr className="bg-gray-50">
                      <td className="px-4 py-3 font-medium text-gray-900">Embout de protection (200J)</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold bg-amber-50">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-gray-900">Antistatique (A)</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold bg-amber-50">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-4 py-3 font-medium text-gray-900">Absorption énergie talon (E)</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold bg-amber-50">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-gray-900">Résistance hydrocarbures (FO)</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold bg-amber-50">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-4 py-3 font-medium text-gray-900">Arrière fermé</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold bg-amber-50">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-gray-900">Semelle anti-perforation (P)</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold bg-amber-50">✓</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-4 py-3 font-medium text-gray-900">Tige hydrofuge (WRU)</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold bg-amber-50">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-gray-900">Semelle à crampons</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold bg-amber-50">✓</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                      <td className="px-4 py-3 text-center text-green-600 font-bold">✓</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-4 py-3 font-medium text-gray-900">Type de tige</td>
                      <td className="px-4 py-3 text-center text-gray-600">Cuir/textile</td>
                      <td className="px-4 py-3 text-center text-gray-600">Cuir/textile</td>
                      <td className="px-4 py-3 text-center text-gray-600">Cuir/textile</td>
                      <td className="px-4 py-3 text-center text-gray-600">Cuir/textile</td>
                      <td className="px-4 py-3 text-center text-amber-700 font-medium bg-amber-50">Cuir/textile</td>
                      <td className="px-4 py-3 text-center text-gray-600">Polymère</td>
                      <td className="px-4 py-3 text-center text-gray-600">Polymère</td>
                    </tr>
                    <tr className="bg-amber-100">
                      <td className="px-4 py-3 font-semibold text-gray-900">Usage recommandé</td>
                      <td className="px-4 py-3 text-center text-xs text-gray-600">Basique</td>
                      <td className="px-4 py-3 text-center text-xs text-gray-600">Intérieur sec</td>
                      <td className="px-4 py-3 text-center text-xs text-gray-600">Int. + perforation</td>
                      <td className="px-4 py-3 text-center text-xs text-gray-600">Humide</td>
                      <td className="px-4 py-3 text-center text-xs text-amber-800 font-semibold">BTP / Extérieur</td>
                      <td className="px-4 py-3 text-center text-xs text-gray-600">Bottes humides</td>
                      <td className="px-4 py-3 text-center text-xs text-gray-600">Bottes BTP</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Differences explained */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Les Différences Clés entre S1, S2 et S3
            </h2>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl border-l-4 border-blue-500">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">S1 vs S1P : La Semelle Anti-perforation</h3>
                <p className="text-gray-600">
                  La seule différence entre S1 et S1P est la présence d'une <strong>semelle anti-perforation</strong> dans la S1P. Cette protection est essentielle si vous travaillez dans un environnement où des objets pointus (clous, vis, débris) peuvent se trouver au sol.
                </p>
                <p className="text-gray-600 mt-2">
                  <strong>Notre conseil :</strong> En cas de doute, privilégiez la S1P. Le surcoût est minime pour une protection supplémentaire importante.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border-l-4 border-green-500">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">S1P vs S3 : L'Eau et le Terrain</h3>
                <p className="text-gray-600">
                  La S3 ajoute deux éléments cruciaux par rapport à la S1P :
                </p>
                <ul className="list-disc pl-6 mt-2 text-gray-600 space-y-1">
                  <li><strong>Tige hydrofuge</strong> : résiste à la pénétration d'eau pendant 60 minutes minimum</li>
                  <li><strong>Semelle à crampons</strong> : meilleure adhérence sur terrains accidentés et boueux</li>
                </ul>
                <p className="text-gray-600 mt-2">
                  <strong>Notre conseil :</strong> Pour tout travail en extérieur ou en environnement humide, la S3 est indispensable.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border-l-4 border-purple-500">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">S2 vs S3 : La Protection du Sol</h3>
                <p className="text-gray-600">
                  La S2 offre la résistance à l'eau mais <strong>sans semelle anti-perforation</strong> ni crampons. Elle convient aux environnements humides sans risque d'objets pointus au sol (agroalimentaire, laboratoires).
                </p>
                <p className="text-gray-600 mt-2">
                  La S3 est plus polyvalente car elle combine la protection contre l'eau ET contre la perforation.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border-l-4 border-amber-500">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">S4 et S5 : Les Bottes</h3>
                <p className="text-gray-600">
                  Les normes S4 et S5 concernent les <strong>bottes entièrement en polymère</strong> (caoutchouc ou PVC). Elles offrent une étanchéité totale.
                </p>
                <ul className="list-disc pl-6 mt-2 text-gray-600 space-y-1">
                  <li><strong>S4</strong> : Botte étanche sans anti-perforation</li>
                  <li><strong>S5</strong> : Botte étanche avec anti-perforation et crampons</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Quick choice guide */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Quelle Norme Choisir ? Guide Rapide
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="bg-blue-50 p-5 rounded-xl">
                <h4 className="font-semibold text-blue-900 mb-2">Choisissez S1 si :</h4>
                <ul className="text-blue-800 text-sm space-y-1">
                  <li>• Travail en intérieur uniquement</li>
                  <li>• Sol propre et sec</li>
                  <li>• Pas de risque de perforation</li>
                  <li>• Ex: bureaux, industrie légère</li>
                </ul>
              </div>
              <div className="bg-green-50 p-5 rounded-xl">
                <h4 className="font-semibold text-green-900 mb-2">Choisissez S1P si :</h4>
                <ul className="text-green-800 text-sm space-y-1">
                  <li>• Travail en intérieur</li>
                  <li>• Risque d'objets pointus au sol</li>
                  <li>• Pas d'humidité importante</li>
                  <li>• Ex: logistique, maintenance</li>
                </ul>
              </div>
              <div className="bg-purple-50 p-5 rounded-xl">
                <h4 className="font-semibold text-purple-900 mb-2">Choisissez S2 si :</h4>
                <ul className="text-purple-800 text-sm space-y-1">
                  <li>• Environnement humide</li>
                  <li>• Pas de risque de perforation</li>
                  <li>• Sol régulier</li>
                  <li>• Ex: agroalimentaire, cuisine</li>
                </ul>
              </div>
              <div className="bg-amber-50 p-5 rounded-xl">
                <h4 className="font-semibold text-amber-900 mb-2">Choisissez S3 si :</h4>
                <ul className="text-amber-800 text-sm space-y-1">
                  <li>• Travail extérieur ou chantier</li>
                  <li>• Risques multiples</li>
                  <li>• Terrain accidenté ou humide</li>
                  <li>• Ex: BTP, TP, industrie lourde</li>
                </ul>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="bg-gray-900 text-white p-8 rounded-2xl">
            <h2 className="text-2xl font-bold mb-4">Trouvez vos Chaussures de Sécurité</h2>
            <p className="text-gray-300 mb-6">
              Maintenant que vous connaissez les différences entre les normes, découvrez notre sélection de chaussures certifiées.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/baskets-securite" className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                Baskets S1P
              </Link>
              <Link href="/chaussures-securite-travail-chantier-c810" className="bg-white hover:bg-gray-100 text-gray-900 font-semibold py-3 px-6 rounded-lg transition-colors">
                Chaussures S3
              </Link>
              <Link href="/normes/s3" className="bg-transparent border border-white hover:bg-white/10 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                En savoir plus sur la S3
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
