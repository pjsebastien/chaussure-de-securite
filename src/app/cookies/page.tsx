import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Politique de Cookies',
  description: 'Politique de cookies du site chaussures-de-securite.fr - Types de cookies utilisés et gestion de vos préférences.',
};

export default function CookiesPage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Cookies</li>
          </ol>
        </nav>

        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Politique de Cookies</h1>

          <div className="prose prose-gray max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Qu'est-ce qu'un cookie ?</h2>
              <p className="text-gray-600">
                Un cookie est un petit fichier texte déposé sur votre appareil (ordinateur, smartphone, tablette) lors de votre visite sur un site web. Il permet au site de mémoriser des informations sur votre visite, comme vos préférences de langue ou vos identifiants de connexion.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Les cookies que nous utilisons</h2>

              <div className="space-y-6">
                <div className="bg-green-50 p-5 rounded-xl">
                  <h3 className="font-semibold text-green-900 mb-2">Cookies strictement nécessaires</h3>
                  <p className="text-green-800 text-sm mb-3">
                    Ces cookies sont indispensables au fonctionnement du site. Ils ne peuvent pas être désactivés.
                  </p>
                  <ul className="text-green-700 text-sm space-y-1">
                    <li>• Session utilisateur</li>
                    <li>• Panier d'achat</li>
                    <li>• Préférences de cookies</li>
                    <li>• Sécurité et authentification</li>
                  </ul>
                </div>

                <div className="bg-blue-50 p-5 rounded-xl">
                  <h3 className="font-semibold text-blue-900 mb-2">Cookies de performance</h3>
                  <p className="text-blue-800 text-sm mb-3">
                    Ces cookies nous aident à comprendre comment les visiteurs utilisent le site pour l'améliorer.
                  </p>
                  <ul className="text-blue-700 text-sm space-y-1">
                    <li>• Google Analytics (analyse d'audience)</li>
                    <li>• Pages visitées et temps passé</li>
                    <li>• Taux de rebond</li>
                    <li>• Source de trafic</li>
                  </ul>
                </div>

                <div className="bg-purple-50 p-5 rounded-xl">
                  <h3 className="font-semibold text-purple-900 mb-2">Cookies de fonctionnalité</h3>
                  <p className="text-purple-800 text-sm mb-3">
                    Ces cookies permettent d'améliorer votre expérience en mémorisant vos préférences.
                  </p>
                  <ul className="text-purple-700 text-sm space-y-1">
                    <li>• Langue préférée</li>
                    <li>• Région / Devise</li>
                    <li>• Produits récemment consultés</li>
                    <li>• Préférences d'affichage</li>
                  </ul>
                </div>

                <div className="bg-amber-50 p-5 rounded-xl">
                  <h3 className="font-semibold text-amber-900 mb-2">Cookies publicitaires</h3>
                  <p className="text-amber-800 text-sm mb-3">
                    Ces cookies sont utilisés pour afficher des publicités pertinentes.
                  </p>
                  <ul className="text-amber-700 text-sm space-y-1">
                    <li>• Google Ads</li>
                    <li>• Facebook Pixel</li>
                    <li>• Remarketing</li>
                    <li>• Mesure de conversions</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Durée de conservation</h2>
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="px-4 py-3 text-left font-semibold text-gray-900">Type de cookie</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-900">Durée</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr>
                      <td className="px-4 py-3 text-gray-600">Session</td>
                      <td className="px-4 py-3 text-gray-600">Jusqu'à fermeture du navigateur</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-gray-600">Préférences</td>
                      <td className="px-4 py-3 text-gray-600">1 an</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-gray-600">Analytics</td>
                      <td className="px-4 py-3 text-gray-600">13 mois</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-gray-600">Publicitaires</td>
                      <td className="px-4 py-3 text-gray-600">13 mois maximum</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Gérer vos préférences</h2>
              <p className="text-gray-600 mb-4">
                Vous pouvez à tout moment modifier vos préférences de cookies :
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Via notre bandeau de consentement (accessible en bas de chaque page)</li>
                <li>Via les paramètres de votre navigateur</li>
                <li>En utilisant des outils comme YourOnlineChoices ou le module Google Analytics Opt-out</li>
              </ul>
              <div className="mt-6">
                <button className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                  Gérer mes préférences cookies
                </button>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Paramétrer votre navigateur</h2>
              <p className="text-gray-600 mb-4">
                Vous pouvez également configurer votre navigateur pour accepter ou refuser les cookies :
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li><strong>Chrome :</strong> Paramètres &gt; Confidentialité et sécurité &gt; Cookies</li>
                <li><strong>Firefox :</strong> Options &gt; Vie privée et sécurité &gt; Cookies</li>
                <li><strong>Safari :</strong> Préférences &gt; Confidentialité</li>
                <li><strong>Edge :</strong> Paramètres &gt; Cookies et autorisations de site</li>
              </ul>
              <p className="text-gray-600 mt-4">
                <strong>Attention :</strong> La désactivation de certains cookies peut affecter le fonctionnement du site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Plus d'informations</h2>
              <p className="text-gray-600">
                Pour toute question concernant notre utilisation des cookies, contactez-nous à{' '}
                <a href="mailto:dpo@chaussures-de-securite.fr" className="text-amber-600 hover:text-amber-700">
                  dpo@chaussures-de-securite.fr
                </a>
              </p>
              <p className="text-gray-600 mt-4">
                Pour en savoir plus sur la protection de vos données, consultez notre{' '}
                <Link href="/confidentialite" className="text-amber-600 hover:text-amber-700">
                  politique de confidentialité
                </Link>.
              </p>
            </section>
          </div>

          <p className="mt-12 text-sm text-gray-500">
            Dernière mise à jour : Février 2024
          </p>
        </div>
      </div>
    </div>
  );
}
