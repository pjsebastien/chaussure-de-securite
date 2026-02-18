import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Norme Chaussure de Sécurité : Guide Complet S1, S2, S3 [2024]',
  description: 'Tout savoir sur les normes de chaussures de sécurité : S1, S1P, S2, S3, SRC, ESD, ISO 20345. Guide complet avec tableau comparatif pour choisir la bonne protection.',
  keywords: ['norme chaussure de sécurité', 'normes chaussures de sécurité', 'chaussure de sécurité norme', 'norme s1 s2 s3'],
};

const normesGuides = [
  {
    title: 'Tableau Comparatif S1, S2, S3',
    description: 'Comparaison détaillée des normes S1, S1P, S2 et S3 avec tableau récapitulatif',
    href: '/normes/tableau-s1-s2-s3',
    icon: '📊',
  },
  {
    title: 'Norme S1P en Détail',
    description: 'La norme S1P : anti-perforation pour environnements secs avec risques au sol',
    href: '/normes/s1p',
    icon: '🔩',
  },
  {
    title: 'Norme S3 en Détail',
    description: 'Tout comprendre sur la norme S3 : caractéristiques, avantages et utilisations',
    href: '/normes/s3',
    icon: '🛡️',
  },
  {
    title: 'Norme S5 - Bottes de Sécurité',
    description: 'Protection maximale pour les bottes : imperméabilité et anti-perforation',
    href: '/normes/s5',
    icon: '🥾',
  },
  {
    title: 'Norme EN ISO 20345',
    description: 'Décryptage de la norme européenne EN ISO 20345:2022 pour les chaussures de sécurité',
    href: '/normes/iso-20345',
    icon: '📜',
  },
  {
    title: 'Norme pour Électricien',
    description: 'Quelle norme choisir pour les travaux électriques ? Protection et isolation',
    href: '/normes/electricien',
    icon: '⚡',
  },
  {
    title: 'Norme pour le BTP',
    description: 'Les normes obligatoires sur les chantiers du BTP et de la construction',
    href: '/normes/btp',
    icon: '🏗️',
  },
  {
    title: 'Norme pour Mécanicien',
    description: 'Chaussures de sécurité pour garage et atelier mécanique : quelle norme ?',
    href: '/normes/mecanicien',
    icon: '🔧',
  },
];

export default function NormesPage() {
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
              <li className="text-gray-900 font-medium">Normes</li>
            </ol>
          </nav>

          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Norme Chaussure de Sécurité : Le Guide Complet
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Comprendre les <strong>normes des chaussures de sécurité</strong> est essentiel pour choisir la protection adaptée à votre métier. Ce guide vous explique tout sur les normes S1, S2, S3 et les exigences de la norme EN ISO 20345.
          </p>
        </div>

        {/* Quick navigation */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-12">
          {normesGuides.map((guide) => (
            <Link
              key={guide.href}
              href={guide.href}
              className="flex items-start gap-4 p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 group"
            >
              <span className="text-3xl">{guide.icon}</span>
              <div>
                <h3 className="font-semibold text-gray-900 group-hover:text-amber-600 transition-colors">
                  {guide.title}
                </h3>
                <p className="text-sm text-gray-500 mt-1">{guide.description}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Main content */}
        <div className="max-w-4xl">
          {/* Introduction */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Qu'est-ce qu'une norme de chaussure de sécurité ?
            </h2>
            <div className="prose text-gray-600">
              <p>
                Les <strong>normes de chaussures de sécurité</strong> sont des standards européens qui définissent les exigences minimales de protection pour les équipements de protection individuelle (EPI) des pieds. En Europe, toutes les chaussures de sécurité doivent être conformes à la <strong>norme EN ISO 20345</strong>.
              </p>
              <p>
                Cette norme établit différents niveaux de protection identifiés par des codes : <strong>SB, S1, S1P, S2, S3, S4 et S5</strong>. Chaque code correspond à des caractéristiques spécifiques adaptées à différents environnements de travail.
              </p>
            </div>
          </section>

          {/* Comparison table */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Tableau Récapitulatif des Normes
            </h2>
            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Norme</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900">Embout 200J</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900">Antistatique</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900">Anti-perforation</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900">Résistant eau</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900">Crampons</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr>
                      <td className="px-4 py-3 font-medium text-gray-900">SB</td>
                      <td className="px-4 py-3 text-center text-green-500">✓</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-4 py-3 font-medium text-gray-900">S1</td>
                      <td className="px-4 py-3 text-center text-green-500">✓</td>
                      <td className="px-4 py-3 text-center text-green-500">✓</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-gray-900">S1P</td>
                      <td className="px-4 py-3 text-center text-green-500">✓</td>
                      <td className="px-4 py-3 text-center text-green-500">✓</td>
                      <td className="px-4 py-3 text-center text-green-500">✓</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-4 py-3 font-medium text-gray-900">S2</td>
                      <td className="px-4 py-3 text-center text-green-500">✓</td>
                      <td className="px-4 py-3 text-center text-green-500">✓</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                      <td className="px-4 py-3 text-center text-green-500">✓</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                    </tr>
                    <tr className="bg-amber-50">
                      <td className="px-4 py-3 font-medium text-amber-700">S3</td>
                      <td className="px-4 py-3 text-center text-green-500">✓</td>
                      <td className="px-4 py-3 text-center text-green-500">✓</td>
                      <td className="px-4 py-3 text-center text-green-500">✓</td>
                      <td className="px-4 py-3 text-center text-green-500">✓</td>
                      <td className="px-4 py-3 text-center text-green-500">✓</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-gray-900">S4</td>
                      <td className="px-4 py-3 text-center text-green-500">✓</td>
                      <td className="px-4 py-3 text-center text-green-500">✓</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                      <td className="px-4 py-3 text-center text-green-500">✓</td>
                      <td className="px-4 py-3 text-center text-gray-300">-</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-4 py-3 font-medium text-gray-900">S5</td>
                      <td className="px-4 py-3 text-center text-green-500">✓</td>
                      <td className="px-4 py-3 text-center text-green-500">✓</td>
                      <td className="px-4 py-3 text-center text-green-500">✓</td>
                      <td className="px-4 py-3 text-center text-green-500">✓</td>
                      <td className="px-4 py-3 text-center text-green-500">✓</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <p className="mt-4 text-sm text-gray-500">
              <Link href="/normes/tableau-s1-s2-s3" className="text-amber-600 hover:text-amber-700 font-medium">
                Voir le tableau comparatif complet avec toutes les caractéristiques →
              </Link>
            </p>
          </section>

          {/* Detailed explanations */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Les Différentes Normes Expliquées
            </h2>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Norme SB - Safety Basic</h3>
                <p className="text-gray-600">
                  La norme SB représente le <strong>niveau de base</strong>. Elle garantit uniquement un embout de protection résistant à un choc de 200 joules et une pression de 15 kN. Adaptée aux environnements à faible risque.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Norme S1 - Environnements Secs</h3>
                <p className="text-gray-600">
                  En plus des exigences SB, les chaussures S1 sont <strong>antistatiques</strong>, possèdent une absorption d'énergie au talon et une résistance aux hydrocarbures. Idéales pour le travail en intérieur sec.
                </p>
              </div>

              <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
                <h3 className="text-lg font-semibold text-blue-800 mb-2">Norme S1P - Avec Anti-perforation</h3>
                <p className="text-gray-700">
                  La <strong>norme S1P</strong> ajoute une <strong>semelle anti-perforation</strong> aux caractéristiques S1. Recommandée pour les environnements où des objets pointus peuvent être présents au sol.
                </p>
                <Link href="/normes/s1p" className="inline-flex items-center gap-1 mt-3 text-blue-600 font-medium hover:text-blue-700">
                  En savoir plus sur la norme S1P
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>

              <div className="bg-white p-6 rounded-xl border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Norme S2 - Résistance à l'Eau</h3>
                <p className="text-gray-600">
                  Les chaussures S2 offrent toutes les protections S1 avec une <strong>résistance à la pénétration d'eau</strong> pendant 60 minutes minimum. Parfaites pour les environnements humides.
                </p>
              </div>

              <div className="bg-amber-50 p-6 rounded-xl border border-amber-200">
                <h3 className="text-lg font-semibold text-amber-800 mb-2">Norme S3 - Protection Maximale</h3>
                <p className="text-gray-700">
                  La <strong>norme S3</strong> combine toutes les protections : embout, antistatique, anti-perforation, résistance à l'eau et semelle à crampons. C'est la norme la plus utilisée dans le BTP et l'industrie.
                </p>
                <Link href="/normes/s3" className="inline-flex items-center gap-1 mt-3 text-amber-600 font-medium hover:text-amber-700">
                  En savoir plus sur la norme S3
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>

              <div className="bg-cyan-50 p-6 rounded-xl border border-cyan-200">
                <h3 className="text-lg font-semibold text-cyan-800 mb-2">Norme S5 - Bottes Imperméables</h3>
                <p className="text-gray-700">
                  La <strong>norme S5</strong> s'applique aux bottes de sécurité en PVC ou caoutchouc. Elle garantit une imperméabilité totale, une semelle anti-perforation et des crampons. Idéale pour l'agroalimentaire, la pêche ou l'assainissement.
                </p>
                <Link href="/normes/s5" className="inline-flex items-center gap-1 mt-3 text-cyan-600 font-medium hover:text-cyan-700">
                  En savoir plus sur la norme S5
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </section>

          {/* Which norm for which job */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Quelle Norme pour Quel Métier ?
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">BTP & Chantiers</h4>
                <p className="text-sm text-gray-600 mb-2">Norme recommandée : <span className="font-semibold text-amber-600">S3</span></p>
                <Link href="/normes/btp" className="text-sm text-amber-600 hover:text-amber-700">En savoir plus →</Link>
              </div>
              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">Électricien</h4>
                <p className="text-sm text-gray-600 mb-2">Norme recommandée : <span className="font-semibold text-amber-600">S1P + Isolation</span></p>
                <Link href="/normes/electricien" className="text-sm text-amber-600 hover:text-amber-700">En savoir plus →</Link>
              </div>
              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">Mécanicien / Garage</h4>
                <p className="text-sm text-gray-600 mb-2">Norme recommandée : <span className="font-semibold text-amber-600">S3 SRC</span></p>
                <Link href="/normes/mecanicien" className="text-sm text-amber-600 hover:text-amber-700">En savoir plus →</Link>
              </div>
              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">Logistique & Entrepôt</h4>
                <p className="text-sm text-gray-600 mb-2">Norme recommandée : <span className="font-semibold text-amber-600">S1P ou S3</span></p>
                <Link href="/baskets-securite" className="text-sm text-amber-600 hover:text-amber-700">Voir les baskets →</Link>
              </div>
              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">Cuisine & Restauration</h4>
                <p className="text-sm text-gray-600 mb-2">Norme recommandée : <span className="font-semibold text-amber-600">SRC</span></p>
                <Link href="/chaussures-cuisine-restauration" className="text-sm text-amber-600 hover:text-amber-700">Voir les chaussures →</Link>
              </div>
              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">Électronique & Salles Blanches</h4>
                <p className="text-sm text-gray-600 mb-2">Norme recommandée : <span className="font-semibold text-amber-600">ESD</span></p>
                <Link href="/normes/iso-20345" className="text-sm text-amber-600 hover:text-amber-700">En savoir plus →</Link>
              </div>
            </div>
          </section>

          {/* Additional norms */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Les Normes Complémentaires
            </h2>
            <div className="prose text-gray-600">
              <p>
                En plus des normes S1 à S5, d'autres marquages indiquent des protections supplémentaires :
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li><strong>SRC</strong> : Résistance maximale au glissement (tests sur céramique + acier)</li>
                <li><strong>SRA</strong> : Résistance au glissement sur céramique mouillée</li>
                <li><strong>SRB</strong> : Résistance au glissement sur acier avec glycérine</li>
                <li><strong>ESD</strong> : Protection contre les décharges électrostatiques</li>
                <li><strong>HRO</strong> : Résistance de la semelle à la chaleur par contact (300°C)</li>
                <li><strong>CI</strong> : Isolation au froid</li>
                <li><strong>HI</strong> : Isolation à la chaleur</li>
                <li><strong>WR</strong> : Imperméabilité totale de la chaussure</li>
                <li><strong>M</strong> : Protection métatarsienne</li>
              </ul>
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Questions Fréquentes sur les Normes
            </h2>
            <div className="space-y-4">
              <details className="bg-white p-5 rounded-xl border border-gray-100 group">
                <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                  Quelle est la différence entre S1P et S3 ?
                  <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="mt-3 text-gray-600">
                  La S1P convient aux environnements secs avec risque de perforation, tandis que la S3 ajoute la résistance à l'eau et une semelle crantée pour les terrains accidentés. Pour le travail en extérieur, privilégiez la S3.
                </p>
              </details>

              <details className="bg-white p-5 rounded-xl border border-gray-100 group">
                <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                  Les chaussures de sécurité sont-elles obligatoires ?
                  <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="mt-3 text-gray-600">
                  Oui, le Code du travail impose à l'employeur de fournir des EPI adaptés aux risques. Sur les chantiers BTP, le port de chaussures de sécurité est obligatoire et doit être conforme à la norme EN ISO 20345.
                </p>
              </details>

              <details className="bg-white p-5 rounded-xl border border-gray-100 group">
                <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                  Quelle est la durée de vie d'une chaussure de sécurité ?
                  <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="mt-3 text-gray-600">
                  En moyenne, une chaussure de sécurité doit être remplacée tous les 6 à 12 mois selon l'intensité d'utilisation. Vérifiez régulièrement l'état de la semelle, de l'embout et des coutures.
                </p>
              </details>

              <details className="bg-white p-5 rounded-xl border border-gray-100 group">
                <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                  Que signifie le marquage CE sur une chaussure ?
                  <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="mt-3 text-gray-600">
                  Le marquage CE atteste que la chaussure est conforme aux exigences européennes de sécurité (Règlement 2016/425/UE). C'est obligatoire pour commercialiser des EPI en Europe.
                </p>
              </details>
            </div>
          </section>

          {/* CTA */}
          <section className="bg-amber-50 p-8 rounded-2xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Besoin d'aide pour choisir ?
            </h2>
            <p className="text-gray-600 mb-6">
              Notre équipe d'experts peut vous conseiller sur la norme adaptée à votre activité professionnelle.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/categories"
                className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Voir tous nos produits
              </Link>
              <Link
                href="/contact"
                className="inline-block bg-white hover:bg-gray-50 text-gray-900 font-semibold py-3 px-6 rounded-lg transition-colors border border-gray-200"
              >
                Nous contacter
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
