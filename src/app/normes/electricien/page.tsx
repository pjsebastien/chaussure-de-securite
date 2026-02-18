import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Norme Chaussure de Sécurité Électricien : Guide Complet [2024]',
  description: 'Quelle norme pour les chaussures de sécurité d\'électricien ? Découvrez les exigences d\'isolation électrique, ESD et les protections obligatoires.',
  keywords: ['chaussure sécurité électricien norme', 'chaussure de sécurité électricien norme', 'norme chaussure électricien', 'isolation électrique chaussure'],
};

export default function NormeElectricienPage() {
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
            <li className="text-gray-900 font-medium">Électricien</li>
          </ol>
        </nav>

        <div className="max-w-4xl">
          {/* Header */}
          <header className="mb-10">
            <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <span className="text-xl">⚡</span>
              Protection Électrique
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Chaussure de Sécurité pour Électricien : Quelle Norme ?
            </h1>
            <p className="text-xl text-gray-600">
              L'électricien est exposé à des risques spécifiques nécessitant des chaussures de sécurité adaptées. Découvrez les <strong>normes d'isolation électrique</strong> et les critères de choix essentiels.
            </p>
          </header>

          {/* Warning box */}
          <section className="bg-red-50 border border-red-200 p-6 rounded-xl mb-10">
            <div className="flex items-start gap-4">
              <div className="text-red-500 text-2xl">⚠️</div>
              <div>
                <h3 className="font-semibold text-red-800 mb-2">Attention : ESD ≠ Isolation Électrique</h3>
                <p className="text-red-700 text-sm">
                  Les chaussures <strong>ESD</strong> (dissipation électrostatique) ne protègent <strong>PAS</strong> contre les chocs électriques. Elles sont conçues pour protéger les composants électroniques sensibles, pas l'utilisateur. Pour les travaux électriques, vous avez besoin de chaussures <strong>isolantes</strong>.
                </p>
              </div>
            </div>
          </section>

          {/* Main norms */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Les Normes pour les Électriciens
            </h2>

            <div className="space-y-4">
              <div className="bg-white p-6 rounded-xl border-l-4 border-yellow-500">
                <h3 className="font-semibold text-gray-900 mb-2">Norme NF EN 50321-1 : Chaussures Isolantes</h3>
                <p className="text-gray-600 text-sm mb-3">
                  C'est LA norme de référence pour les chaussures électriquement isolantes. Elle définit deux classes de protection :
                </p>
                <div className="grid md:grid-cols-2 gap-4 mt-4">
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <p className="font-semibold text-yellow-800">Classe 00</p>
                    <ul className="text-yellow-700 text-sm mt-2 space-y-1">
                      <li>• Tension alternative max : 500 V</li>
                      <li>• Tension continue max : 750 V</li>
                      <li>• Usage : basse tension</li>
                    </ul>
                  </div>
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <p className="font-semibold text-yellow-800">Classe 0</p>
                    <ul className="text-yellow-700 text-sm mt-2 space-y-1">
                      <li>• Tension alternative max : 1000 V</li>
                      <li>• Tension continue max : 1500 V</li>
                      <li>• Usage : moyenne tension</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-2">Norme EN ISO 20345 : Protection Mécanique</h3>
                <p className="text-gray-600 text-sm">
                  En complément de l'isolation électrique, les chaussures doivent aussi protéger contre les risques mécaniques classiques (chocs, écrasements). La norme <strong>S1P ou S3</strong> est généralement requise selon l'environnement de travail.
                </p>
              </div>
            </div>
          </section>

          {/* Characteristics */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Caractéristiques Essentielles
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">🔌</span>
                  <h4 className="font-semibold text-gray-900">Sans Métal</h4>
                </div>
                <p className="text-gray-600 text-sm">
                  Privilégiez les chaussures <strong>100% sans métal</strong> (embout composite, semelle textile). Les parties métalliques peuvent conduire l'électricité.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">🛡️</span>
                  <h4 className="font-semibold text-gray-900">Embout Composite</h4>
                </div>
                <p className="text-gray-600 text-sm">
                  L'embout en fibre de verre ou composite offre la même protection que l'acier (200 joules) sans conduire l'électricité.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">👟</span>
                  <h4 className="font-semibold text-gray-900">Semelle Isolante</h4>
                </div>
                <p className="text-gray-600 text-sm">
                  La semelle doit être en matériau isolant (PU, caoutchouc nitrile) sans aucune partie conductrice traversante.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">💧</span>
                  <h4 className="font-semibold text-gray-900">Tige Sèche</h4>
                </div>
                <p className="text-gray-600 text-sm">
                  Une chaussure humide perd ses propriétés isolantes. Optez pour une tige hydrofuge (norme S3) pour les travaux en extérieur.
                </p>
              </div>
            </div>
          </section>

          {/* What to avoid */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Ce qu'il Faut Éviter
            </h2>

            <div className="bg-gray-50 p-6 rounded-xl">
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-red-500 text-xl">✗</span>
                  <div>
                    <p className="font-semibold text-gray-900">Chaussures avec embout acier</p>
                    <p className="text-gray-600 text-sm">L'acier conduit l'électricité et peut devenir dangereux en cas de contact.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 text-xl">✗</span>
                  <div>
                    <p className="font-semibold text-gray-900">Chaussures ESD uniquement</p>
                    <p className="text-gray-600 text-sm">L'ESD dissipe les charges statiques mais ne protège pas contre les chocs électriques.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 text-xl">✗</span>
                  <div>
                    <p className="font-semibold text-gray-900">Semelle anti-perforation métallique</p>
                    <p className="text-gray-600 text-sm">Préférez les inserts anti-perforation en Kevlar ou textile composite.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 text-xl">✗</span>
                  <div>
                    <p className="font-semibold text-gray-900">Chaussures usées ou endommagées</p>
                    <p className="text-gray-600 text-sm">Une semelle usée ou une tige percée compromet l'isolation électrique.</p>
                  </div>
                </li>
              </ul>
            </div>
          </section>

          {/* Recommendations by type */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Recommandations par Type de Travaux
            </h2>

            <div className="space-y-4">
              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">Travaux sur installation basse tension (&lt; 1000V AC)</h4>
                <p className="text-gray-600 text-sm mb-2">Norme recommandée : <span className="font-semibold text-amber-600">S1P sans métal + Classe 0 ou 00</span></p>
                <p className="text-gray-500 text-sm">Exemples : installation électrique domestique, maintenance industrielle</p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">Travaux en extérieur / chantier</h4>
                <p className="text-gray-600 text-sm mb-2">Norme recommandée : <span className="font-semibold text-amber-600">S3 sans métal + isolation électrique</span></p>
                <p className="text-gray-500 text-sm">Exemples : pose de câbles, raccordement ENEDIS, travaux sur pylônes</p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">Travaux en environnement ATEX</h4>
                <p className="text-gray-600 text-sm mb-2">Norme recommandée : <span className="font-semibold text-amber-600">S3 antistatique (A) + isolation</span></p>
                <p className="text-gray-500 text-sm">Exemples : zones à risque d'explosion (raffineries, silos)</p>
              </div>
            </div>
          </section>

          {/* Maintenance */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Entretien et Contrôle
            </h2>
            <div className="bg-blue-50 p-6 rounded-xl">
              <p className="text-blue-800 mb-4">
                Les chaussures isolantes doivent être <strong>contrôlées régulièrement</strong> pour garantir leur efficacité :
              </p>
              <ul className="text-blue-700 text-sm space-y-2">
                <li>• Vérifiez visuellement l'absence de coupures, fissures ou perforations</li>
                <li>• Contrôlez l'état des semelles (usure, décollement)</li>
                <li>• Testez périodiquement la résistance d'isolation (selon préconisations fabricant)</li>
                <li>• Remplacez les chaussures tous les 6 à 12 mois selon l'usage</li>
                <li>• Stockez dans un endroit sec, à l'abri du soleil et des produits chimiques</li>
              </ul>
            </div>
          </section>

          {/* CTA */}
          <section className="bg-yellow-500 text-white p-8 rounded-2xl">
            <h2 className="text-2xl font-bold mb-4">Équipez-vous en Toute Sécurité</h2>
            <p className="text-yellow-100 mb-6">
              Découvrez notre sélection de chaussures de sécurité sans métal, adaptées aux travaux électriques.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/baskets-securite" className="bg-white text-yellow-600 hover:bg-yellow-50 font-semibold py-3 px-6 rounded-lg transition-colors">
                Baskets sans métal
              </Link>
              <Link href="/normes" className="bg-yellow-600 hover:bg-yellow-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                Toutes les normes
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
