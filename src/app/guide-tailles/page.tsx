import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Guide des Tailles Chaussures de Sécurité',
  description: 'Comment choisir la bonne taille de chaussure de sécurité ? Tableau de correspondance des tailles EU/UK/US et conseils pour bien mesurer votre pied.',
};

export default function GuideTaillesPage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Guide des tailles</li>
          </ol>
        </nav>

        <div className="max-w-4xl">
          <header className="mb-10">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Guide des Tailles Chaussures de Sécurité
            </h1>
            <p className="text-xl text-gray-600">
              Bien choisir sa taille est essentiel pour le confort et la sécurité. Suivez notre guide pour trouver la pointure idéale.
            </p>
          </header>

          {/* How to measure */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Comment Mesurer Votre Pied ?
            </h2>
            <div className="bg-amber-50 p-6 rounded-xl">
              <ol className="space-y-4">
                <li className="flex gap-4">
                  <span className="w-8 h-8 bg-amber-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">1</span>
                  <div>
                    <p className="font-semibold text-gray-900">Placez votre pied sur une feuille</p>
                    <p className="text-gray-600 text-sm">Posez votre pied à plat sur une feuille de papier, talon contre un mur.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="w-8 h-8 bg-amber-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">2</span>
                  <div>
                    <p className="font-semibold text-gray-900">Tracez le contour</p>
                    <p className="text-gray-600 text-sm">Avec un stylo vertical, tracez le contour de votre pied.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="w-8 h-8 bg-amber-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">3</span>
                  <div>
                    <p className="font-semibold text-gray-900">Mesurez la longueur</p>
                    <p className="text-gray-600 text-sm">Mesurez du talon à l'orteil le plus long. Ajoutez 0,5 à 1 cm pour le confort.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="w-8 h-8 bg-amber-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">4</span>
                  <div>
                    <p className="font-semibold text-gray-900">Consultez le tableau</p>
                    <p className="text-gray-600 text-sm">Reportez-vous au tableau ci-dessous pour trouver votre taille EU.</p>
                  </div>
                </li>
              </ol>
            </div>
          </section>

          {/* Size chart */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Tableau de Correspondance des Tailles
            </h2>
            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-900 text-white">
                      <th className="px-4 py-3 text-left">Longueur (cm)</th>
                      <th className="px-4 py-3 text-center">EU</th>
                      <th className="px-4 py-3 text-center">UK</th>
                      <th className="px-4 py-3 text-center">US Homme</th>
                      <th className="px-4 py-3 text-center">US Femme</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {[
                      { cm: '22.5', eu: '36', uk: '3', usM: '4', usF: '5.5' },
                      { cm: '23', eu: '37', uk: '4', usM: '5', usF: '6.5' },
                      { cm: '23.5', eu: '38', uk: '5', usM: '6', usF: '7.5' },
                      { cm: '24.5', eu: '39', uk: '5.5', usM: '6.5', usF: '8' },
                      { cm: '25', eu: '40', uk: '6.5', usM: '7.5', usF: '9' },
                      { cm: '25.5', eu: '41', uk: '7', usM: '8', usF: '9.5' },
                      { cm: '26.5', eu: '42', uk: '8', usM: '9', usF: '10.5' },
                      { cm: '27', eu: '43', uk: '9', usM: '10', usF: '11.5' },
                      { cm: '27.5', eu: '44', uk: '9.5', usM: '10.5', usF: '12' },
                      { cm: '28.5', eu: '45', uk: '10.5', usM: '11.5', usF: '-' },
                      { cm: '29', eu: '46', uk: '11', usM: '12', usF: '-' },
                      { cm: '29.5', eu: '47', uk: '12', usM: '13', usF: '-' },
                    ].map((row, i) => (
                      <tr key={i} className={i % 2 === 0 ? 'bg-gray-50' : ''}>
                        <td className="px-4 py-3 font-medium text-gray-900">{row.cm}</td>
                        <td className="px-4 py-3 text-center font-semibold text-amber-600">{row.eu}</td>
                        <td className="px-4 py-3 text-center text-gray-600">{row.uk}</td>
                        <td className="px-4 py-3 text-center text-gray-600">{row.usM}</td>
                        <td className="px-4 py-3 text-center text-gray-600">{row.usF}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Tips */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Conseils pour Bien Choisir
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">Mesurez en fin de journée</h4>
                <p className="text-gray-600 text-sm">Les pieds gonflent au cours de la journée. Mesurez le soir pour plus de précision.</p>
              </div>
              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">Pensez aux chaussettes</h4>
                <p className="text-gray-600 text-sm">Portez les chaussettes de travail que vous utiliserez avec vos chaussures de sécurité.</p>
              </div>
              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">En cas de doute</h4>
                <p className="text-gray-600 text-sm">Prenez la taille au-dessus. Un peu d'espace supplémentaire est préférable à des chaussures trop serrées.</p>
              </div>
              <div className="bg-white p-5 rounded-xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">Largeur du pied</h4>
                <p className="text-gray-600 text-sm">Si vous avez le pied large, optez pour des modèles avec chaussant large ou montez d'une demi-taille.</p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="bg-gray-900 text-white p-8 rounded-2xl">
            <h2 className="text-2xl font-bold mb-4">Besoin d'aide ?</h2>
            <p className="text-gray-300 mb-6">
              Notre équipe est disponible pour vous conseiller sur le choix de votre taille.
            </p>
            <Link href="/contact" className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
              Nous contacter
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
