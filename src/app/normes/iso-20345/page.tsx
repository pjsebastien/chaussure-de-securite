import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Norme EN ISO 20345 : Chaussures de Sécurité [Guide 2024]',
  description: 'Tout comprendre sur la norme EN ISO 20345:2022 pour les chaussures de sécurité. Exigences, marquages, nouveautés et conformité CE expliqués.',
  keywords: ['norme en iso 20345', 'chaussures de sécurité norme en iso 20345', 'iso 20345', 'norme européenne chaussure sécurité'],
};

export default function NormeISO20345Page() {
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
            <li className="text-gray-900 font-medium">EN ISO 20345</li>
          </ol>
        </nav>

        <div className="max-w-4xl">
          {/* Header */}
          <header className="mb-10">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Norme Européenne
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Norme EN ISO 20345 : Le Standard des Chaussures de Sécurité
            </h1>
            <p className="text-xl text-gray-600">
              La <strong>norme EN ISO 20345</strong> est la référence européenne obligatoire pour toutes les chaussures de sécurité commercialisées en Europe. Découvrez ses exigences et les évolutions de la version 2022.
            </p>
          </header>

          {/* What is it */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Qu'est-ce que la Norme EN ISO 20345 ?
            </h2>
            <div className="prose text-gray-600">
              <p>
                La norme <strong>EN ISO 20345</strong> est un standard international qui définit les <strong>exigences minimales de sécurité</strong> pour les équipements de protection individuelle des pieds. Elle est obligatoire pour commercialiser des chaussures de sécurité dans l'Union Européenne.
              </p>
              <p>
                Cette norme fait partie du Règlement européen <strong>2016/425/UE</strong> sur les équipements de protection individuelle (EPI). Toute chaussure de sécurité doit porter le <strong>marquage CE</strong> attestant de sa conformité.
              </p>
            </div>
          </section>

          {/* Key info box */}
          <section className="bg-blue-50 p-6 rounded-xl mb-10">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">Informations Clés</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-blue-800"><strong>Version actuelle :</strong> EN ISO 20345:2022</p>
                <p className="text-blue-800"><strong>Publiée par :</strong> CEN (Comité Européen de Normalisation)</p>
              </div>
              <div>
                <p className="text-blue-800"><strong>Remplace :</strong> EN ISO 20345:2011</p>
                <p className="text-blue-800"><strong>Catégorie EPI :</strong> Catégorie II</p>
              </div>
            </div>
          </section>

          {/* Structure of the norm */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Structure de la Norme
            </h2>
            <p className="text-gray-600 mb-6">
              La norme EN ISO 20345 définit deux types d'exigences :
            </p>

            <div className="space-y-4">
              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-2">1. Exigences Fondamentales (SB)</h3>
                <p className="text-gray-600 text-sm mb-3">
                  Toutes les chaussures de sécurité doivent obligatoirement respecter ces critères de base :
                </p>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Embout de protection résistant à 200 joules (choc) et 15 kN (écrasement)</li>
                  <li>• Résistance à la déchirure des matériaux</li>
                  <li>• Qualité des coutures et assemblages</li>
                  <li>• Marquage conforme et lisible</li>
                </ul>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-2">2. Exigences Additionnelles</h3>
                <p className="text-gray-600 text-sm mb-3">
                  Des protections supplémentaires peuvent s'ajouter selon l'usage prévu :
                </p>
                <div className="grid md:grid-cols-2 gap-3 text-sm text-gray-600">
                  <div><strong>A</strong> - Antistatique</div>
                  <div><strong>E</strong> - Absorption énergie talon</div>
                  <div><strong>P</strong> - Anti-perforation</div>
                  <div><strong>WRU</strong> - Tige hydrofuge</div>
                  <div><strong>HRO</strong> - Résistance chaleur</div>
                  <div><strong>CI</strong> - Isolation froid</div>
                  <div><strong>HI</strong> - Isolation chaleur</div>
                  <div><strong>FO</strong> - Résistance hydrocarbures</div>
                  <div><strong>SRC</strong> - Antidérapant</div>
                  <div><strong>ESD</strong> - Électrostatique</div>
                  <div><strong>WR</strong> - Imperméable</div>
                  <div><strong>M</strong> - Protection métatarse</div>
                </div>
              </div>
            </div>
          </section>

          {/* Classification table */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Classification S1 à S5
            </h2>
            <p className="text-gray-600 mb-4">
              Pour simplifier la lecture des normes, des <strong>codes de classification</strong> regroupent les caractéristiques les plus courantes :
            </p>

            <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-3 text-left font-semibold text-gray-900">Code</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-900">Caractéristiques incluses</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-900">Type de tige</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">SB</td>
                    <td className="px-4 py-3 text-gray-600">Exigences de base uniquement</td>
                    <td className="px-4 py-3 text-gray-600">Cuir/textile</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">S1</td>
                    <td className="px-4 py-3 text-gray-600">SB + A + E + FO + arrière fermé</td>
                    <td className="px-4 py-3 text-gray-600">Cuir/textile</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">S1P</td>
                    <td className="px-4 py-3 text-gray-600">S1 + P (anti-perforation)</td>
                    <td className="px-4 py-3 text-gray-600">Cuir/textile</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">S2</td>
                    <td className="px-4 py-3 text-gray-600">S1 + WRU (résistance eau)</td>
                    <td className="px-4 py-3 text-gray-600">Cuir/textile</td>
                  </tr>
                  <tr className="bg-amber-50">
                    <td className="px-4 py-3 font-medium text-amber-700">S3</td>
                    <td className="px-4 py-3 text-amber-700">S2 + P + crampons</td>
                    <td className="px-4 py-3 text-amber-700">Cuir/textile</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">S4</td>
                    <td className="px-4 py-3 text-gray-600">S1 + WRU (botte polymère)</td>
                    <td className="px-4 py-3 text-gray-600">Polymère</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">S5</td>
                    <td className="px-4 py-3 text-gray-600">S4 + P + crampons</td>
                    <td className="px-4 py-3 text-gray-600">Polymère</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 2022 updates */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Nouveautés de la Version 2022
            </h2>
            <p className="text-gray-600 mb-4">
              La mise à jour <strong>EN ISO 20345:2022</strong> introduit plusieurs changements importants :
            </p>

            <div className="space-y-4">
              <div className="bg-green-50 p-5 rounded-xl border border-green-200">
                <h4 className="font-semibold text-green-800 mb-2">Nouvelles classifications S6 et S7</h4>
                <p className="text-green-700 text-sm">
                  Introduction des codes S6 (S2 + imperméabilité totale) et S7 (S6 + anti-perforation + crampons) pour les chaussures totalement étanches à tige en cuir/textile.
                </p>
              </div>

              <div className="bg-green-50 p-5 rounded-xl border border-green-200">
                <h4 className="font-semibold text-green-800 mb-2">Exigence SC (Scratch Cap)</h4>
                <p className="text-green-700 text-sm">
                  Nouveau test de résistance à l'abrasion pour le revêtement de l'embout, garantissant une meilleure durabilité.
                </p>
              </div>

              <div className="bg-green-50 p-5 rounded-xl border border-green-200">
                <h4 className="font-semibold text-green-800 mb-2">Tests antidérapants renforcés</h4>
                <p className="text-green-700 text-sm">
                  Nouveaux critères pour les tests SRA, SRB et SRC avec des exigences plus strictes sur les coefficients de friction.
                </p>
              </div>

              <div className="bg-green-50 p-5 rounded-xl border border-green-200">
                <h4 className="font-semibold text-green-800 mb-2">Marquage LG (Ladder Grip)</h4>
                <p className="text-green-700 text-sm">
                  Nouvelle option pour certifier l'adhérence sur les barreaux d'échelles, utile pour les travaux en hauteur.
                </p>
              </div>
            </div>
          </section>

          {/* CE marking */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Le Marquage CE : Obligation Légale
            </h2>
            <div className="bg-white p-6 rounded-xl border border-gray-100">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-blue-600">CE</span>
                </div>
                <div>
                  <p className="text-gray-600 mb-3">
                    Le <strong>marquage CE</strong> est obligatoire pour commercialiser des chaussures de sécurité en Europe. Il atteste que le produit :
                  </p>
                  <ul className="text-gray-600 text-sm space-y-1">
                    <li>• Répond aux exigences de la norme EN ISO 20345</li>
                    <li>• A été testé par un organisme notifié</li>
                    <li>• Est accompagné d'une notice d'utilisation</li>
                    <li>• Dispose d'une déclaration de conformité UE</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* How to read marking */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Comment Lire le Marquage d'une Chaussure ?
            </h2>
            <div className="bg-gray-100 p-6 rounded-xl">
              <p className="font-mono text-lg text-center mb-4 text-gray-900">
                EN ISO 20345:2022 S3 SRC HRO
              </p>
              <div className="grid md:grid-cols-4 gap-4 text-sm">
                <div className="bg-white p-3 rounded-lg">
                  <p className="font-semibold text-gray-900">EN ISO 20345:2022</p>
                  <p className="text-gray-600">Référence de la norme et année</p>
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <p className="font-semibold text-gray-900">S3</p>
                  <p className="text-gray-600">Classification principale</p>
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <p className="font-semibold text-gray-900">SRC</p>
                  <p className="text-gray-600">Antidérapant (tests SRA+SRB)</p>
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <p className="font-semibold text-gray-900">HRO</p>
                  <p className="text-gray-600">Résistance chaleur (300°C)</p>
                </div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="bg-blue-900 text-white p-8 rounded-2xl">
            <h2 className="text-2xl font-bold mb-4">Choisissez des Chaussures Conformes</h2>
            <p className="text-blue-200 mb-6">
              Toutes nos chaussures de sécurité sont certifiées EN ISO 20345 et portent le marquage CE.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/categories" className="bg-white text-blue-900 hover:bg-blue-50 font-semibold py-3 px-6 rounded-lg transition-colors">
                Voir nos produits
              </Link>
              <Link href="/normes/tableau-s1-s2-s3" className="bg-blue-800 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                Comparatif S1/S2/S3
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
