import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Norme Chaussure de Sécurité Mécanicien : Guide Garage [2024]',
  description: 'Quelle norme de chaussure de sécurité pour mécanicien et garage automobile ? Découvrez les critères de choix : S3, SRC, HRO et résistance aux huiles.',
  keywords: ['norme chaussure de sécurité mécanicien', 'chaussure sécurité garage', 'norme chaussure mécanicien', 'epi mécanicien'],
};

export default function NormeMecanicienPage() {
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
            <li className="text-gray-900 font-medium">Mécanicien</li>
          </ol>
        </nav>

        <div className="max-w-4xl">
          {/* Header */}
          <header className="mb-10">
            <div className="inline-flex items-center gap-2 bg-slate-100 text-slate-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <span className="text-xl">🔧</span>
              Garage & Mécanique
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Chaussure de Sécurité Mécanicien : Quelle Norme Choisir ?
            </h1>
            <p className="text-xl text-gray-600">
              Le métier de mécanicien expose à des risques spécifiques : huiles, carburants, chutes d'outils lourds. Découvrez les <strong>normes adaptées</strong> pour travailler en toute sécurité.
            </p>
          </header>

          {/* Main recommendation */}
          <section className="bg-slate-50 p-6 rounded-xl mb-10">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Notre Recommandation</h2>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-amber-100 rounded-xl flex items-center justify-center">
                <span className="text-3xl font-bold text-amber-600">S3</span>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Norme S3 SRC HRO</p>
                <p className="text-slate-600 text-sm">
                  Protection complète contre les risques mécaniques, chimiques et thermiques rencontrés en garage automobile.
                </p>
              </div>
            </div>
          </section>

          {/* Risks in garage */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Les Risques en Atelier Mécanique
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">🔩</span>
                  <h4 className="font-semibold text-gray-900">Chute d'objets lourds</h4>
                </div>
                <p className="text-gray-600 text-sm">
                  Outils, pièces mécaniques, roues... L'embout de protection 200 joules est indispensable.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">🛢️</span>
                  <h4 className="font-semibold text-gray-900">Huiles et carburants</h4>
                </div>
                <p className="text-gray-600 text-sm">
                  Sols glissants et contact avec hydrocarbures. La résistance FO (fuel oil) est essentielle.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">📍</span>
                  <h4 className="font-semibold text-gray-900">Objets au sol</h4>
                </div>
                <p className="text-gray-600 text-sm">
                  Vis, clous, débris métalliques... La semelle anti-perforation protège des perforations.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">🔥</span>
                  <h4 className="font-semibold text-gray-900">Chaleur et soudure</h4>
                </div>
                <p className="text-gray-600 text-sm">
                  Projections de soudure, pièces chaudes... La norme HRO garantit la résistance thermique.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">💦</span>
                  <h4 className="font-semibold text-gray-900">Sols humides</h4>
                </div>
                <p className="text-gray-600 text-sm">
                  Lavage des véhicules, flaques... La résistance à l'eau et l'antidérapant SRC sont nécessaires.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">🚶</span>
                  <h4 className="font-semibold text-gray-900">Glissades</h4>
                </div>
                <p className="text-gray-600 text-sm">
                  Sols gras et huileux. La certification SRC assure l'adhérence maximale.
                </p>
              </div>
            </div>
          </section>

          {/* Required norms */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Les Normes Indispensables
            </h2>

            <div className="space-y-4">
              <div className="bg-white p-5 rounded-xl border-l-4 border-amber-500">
                <h3 className="font-semibold text-gray-900 mb-2">S3 - Protection Complète</h3>
                <p className="text-gray-600 text-sm">
                  La norme S3 regroupe toutes les protections essentielles : embout 200J, antistatique, anti-perforation, résistance à l'eau et semelle crantée.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border-l-4 border-blue-500">
                <h3 className="font-semibold text-gray-900 mb-2">SRC - Antidérapant Maximum</h3>
                <p className="text-gray-600 text-sm">
                  La certification SRC garantit une adhérence testée sur céramique humide (SRA) ET acier gras (SRB). Indispensable pour les sols de garage souvent souillés d'huile.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border-l-4 border-red-500">
                <h3 className="font-semibold text-gray-900 mb-2">HRO - Résistance Chaleur (300°C)</h3>
                <p className="text-gray-600 text-sm">
                  La semelle résiste à un contact de 300°C pendant 1 minute. Protection contre les projections de soudure et les pièces chaudes.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border-l-4 border-green-500">
                <h3 className="font-semibold text-gray-900 mb-2">FO - Résistance Hydrocarbures</h3>
                <p className="text-gray-600 text-sm">
                  La semelle résiste aux huiles, graisses et carburants sans se dégrader. Incluse dans toutes les chaussures S1 et supérieures.
                </p>
              </div>
            </div>
          </section>

          {/* Specific cases */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Cas Particuliers
            </h2>

            <div className="space-y-4">
              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">Travail en atelier sec uniquement</h4>
                <p className="text-gray-600 text-sm mb-2">
                  Norme minimum : <span className="font-semibold text-amber-600">S1P SRC</span>
                </p>
                <p className="text-gray-500 text-sm">
                  Si vous ne travaillez qu'en intérieur et sans contact avec l'eau, la S1P peut suffire. Mais la S3 reste préférable pour la polyvalence.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">Carrosserie / Peinture</h4>
                <p className="text-gray-600 text-sm mb-2">
                  Norme recommandée : <span className="font-semibold text-amber-600">S1P SRC ESD</span>
                </p>
                <p className="text-gray-500 text-sm">
                  L'ESD (dissipation électrostatique) évite l'accumulation de charges qui pourraient compromettre la peinture ou provoquer des étincelles près des solvants.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">Dépannage / Intervention extérieure</h4>
                <p className="text-gray-600 text-sm mb-2">
                  Norme recommandée : <span className="font-semibold text-amber-600">S3 SRC CI</span>
                </p>
                <p className="text-gray-500 text-sm">
                  La norme CI (isolation au froid) est appréciable pour les interventions hivernales en bord de route.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">Mécanique poids lourds</h4>
                <p className="text-gray-600 text-sm mb-2">
                  Norme recommandée : <span className="font-semibold text-amber-600">S3 SRC HRO + M</span>
                </p>
                <p className="text-gray-500 text-sm">
                  La protection métatarsienne (M) offre une sécurité supplémentaire contre les chutes de pièces très lourdes.
                </p>
              </div>
            </div>
          </section>

          {/* Comfort tips */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Critères de Confort
            </h2>

            <div className="bg-blue-50 p-6 rounded-xl">
              <p className="text-blue-800 mb-4">
                Au-delà des normes, le <strong>confort</strong> est essentiel pour les longues journées en atelier :
              </p>
              <ul className="text-blue-700 text-sm space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500">•</span>
                  <span><strong>Légèreté :</strong> Préférez les embouts composite à l'acier pour réduire le poids</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500">•</span>
                  <span><strong>Respirabilité :</strong> Tige en mesh ou aérée pour éviter la transpiration excessive</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500">•</span>
                  <span><strong>Semelle anti-fatigue :</strong> Absorption des chocs pour le travail debout prolongé</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500">•</span>
                  <span><strong>Laçage rapide :</strong> BOA ou zip latéral pour enfiler/retirer facilement</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500">•</span>
                  <span><strong>Nettoyage facile :</strong> Matériaux résistants aux taches d'huile</span>
                </li>
              </ul>
            </div>
          </section>

          {/* CTA */}
          <section className="bg-slate-800 text-white p-8 rounded-2xl">
            <h2 className="text-2xl font-bold mb-4">Trouvez vos Chaussures de Garage</h2>
            <p className="text-slate-300 mb-6">
              Découvrez notre sélection de chaussures de sécurité pour mécaniciens, toutes certifiées et adaptées à l'environnement automobile.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/baskets-securite" className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                Baskets légères
              </Link>
              <Link href="/chaussures-securite-travail-chantier-c810" className="bg-white text-slate-800 hover:bg-slate-100 font-semibold py-3 px-6 rounded-lg transition-colors">
                Chaussures S3
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
