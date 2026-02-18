import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Politique de Confidentialité',
  description: 'Politique de confidentialité du site chaussures-de-securite.fr - Protection des données personnelles et droits RGPD.',
};

export default function ConfidentialitePage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Politique de confidentialité</li>
          </ol>
        </nav>

        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Politique de Confidentialité</h1>

          <div className="prose prose-gray max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Introduction</h2>
              <p className="text-gray-600">
                La protection de vos données personnelles est une priorité pour nous. Cette politique de confidentialité explique comment nous collectons, utilisons et protégeons vos informations conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique et Libertés.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Responsable du traitement</h2>
              <p className="text-gray-600 mb-4">
                Le responsable du traitement des données est :
              </p>
              <ul className="text-gray-600 space-y-1">
                <li><strong>Société :</strong> [Nom de la société]</li>
                <li><strong>Adresse :</strong> 123 Rue de la Sécurité, 75001 Paris</li>
                <li><strong>Email DPO :</strong> dpo@chaussures-de-securite.fr</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Données collectées</h2>
              <p className="text-gray-600 mb-4">Nous collectons les données suivantes :</p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li><strong>Données d'identification :</strong> nom, prénom, adresse email, téléphone</li>
                <li><strong>Données de livraison :</strong> adresse postale</li>
                <li><strong>Données de paiement :</strong> traitées par nos prestataires sécurisés (nous ne stockons pas vos coordonnées bancaires)</li>
                <li><strong>Données de navigation :</strong> adresse IP, cookies, pages visitées</li>
                <li><strong>Données de commande :</strong> historique d'achats, préférences</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Finalités du traitement</h2>
              <p className="text-gray-600 mb-4">Vos données sont utilisées pour :</p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Traiter et expédier vos commandes</li>
                <li>Gérer votre compte client</li>
                <li>Vous envoyer des communications commerciales (si vous y avez consenti)</li>
                <li>Améliorer nos services et votre expérience utilisateur</li>
                <li>Respecter nos obligations légales</li>
                <li>Prévenir la fraude</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Base légale</h2>
              <p className="text-gray-600 mb-4">Le traitement de vos données repose sur :</p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li><strong>L'exécution du contrat :</strong> pour traiter vos commandes</li>
                <li><strong>Le consentement :</strong> pour les communications marketing</li>
                <li><strong>L'intérêt légitime :</strong> pour améliorer nos services</li>
                <li><strong>L'obligation légale :</strong> pour les données comptables et fiscales</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Durée de conservation</h2>
              <p className="text-gray-600 mb-4">Vos données sont conservées :</p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li><strong>Données client :</strong> 3 ans après le dernier contact</li>
                <li><strong>Données de commande :</strong> 10 ans (obligations comptables)</li>
                <li><strong>Données de navigation :</strong> 13 mois maximum</li>
                <li><strong>Consentement marketing :</strong> jusqu'à retrait du consentement</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Partage des données</h2>
              <p className="text-gray-600 mb-4">
                Vos données peuvent être partagées avec :
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Nos prestataires de livraison</li>
                <li>Nos prestataires de paiement sécurisé</li>
                <li>Nos outils d'analyse (Google Analytics)</li>
                <li>Les autorités en cas d'obligation légale</li>
              </ul>
              <p className="text-gray-600 mt-4">
                Nous ne vendons jamais vos données à des tiers.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Vos droits</h2>
              <p className="text-gray-600 mb-4">Conformément au RGPD, vous disposez des droits suivants :</p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li><strong>Droit d'accès :</strong> obtenir une copie de vos données</li>
                <li><strong>Droit de rectification :</strong> corriger vos données</li>
                <li><strong>Droit à l'effacement :</strong> supprimer vos données</li>
                <li><strong>Droit à la limitation :</strong> restreindre le traitement</li>
                <li><strong>Droit à la portabilité :</strong> récupérer vos données</li>
                <li><strong>Droit d'opposition :</strong> vous opposer au traitement</li>
              </ul>
              <p className="text-gray-600 mt-4">
                Pour exercer vos droits, contactez-nous à : dpo@chaussures-de-securite.fr
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Sécurité</h2>
              <p className="text-gray-600">
                Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données : chiffrement SSL, accès restreint, sauvegardes sécurisées, etc.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Cookies</h2>
              <p className="text-gray-600">
                Pour en savoir plus sur notre utilisation des cookies, consultez notre{' '}
                <Link href="/cookies" className="text-amber-600 hover:text-amber-700">
                  politique de cookies
                </Link>.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Réclamation</h2>
              <p className="text-gray-600">
                Si vous estimez que vos droits ne sont pas respectés, vous pouvez introduire une réclamation auprès de la CNIL (Commission Nationale de l'Informatique et des Libertés) : www.cnil.fr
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
