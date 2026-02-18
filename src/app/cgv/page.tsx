import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Conditions Générales de Vente (CGV)',
  description: 'Conditions générales de vente du site chaussures-de-securite.fr - Commandes, livraison, retours et garanties.',
};

export default function CGVPage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">CGV</li>
          </ol>
        </nav>

        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Conditions Générales de Vente</h1>

          <div className="prose prose-gray max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Article 1 - Objet</h2>
              <p className="text-gray-600">
                Les présentes conditions générales de vente régissent les relations contractuelles entre le site www.chaussures-de-securite.fr et ses clients. Toute commande implique l'acceptation sans réserve des présentes CGV.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Article 2 - Produits</h2>
              <p className="text-gray-600 mb-4">
                Les produits proposés à la vente sont ceux décrits sur le site. Les photographies sont les plus fidèles possibles mais ne peuvent assurer une similitude parfaite avec le produit offert.
              </p>
              <p className="text-gray-600">
                Tous les produits sont conformes à la législation européenne en vigueur et aux normes applicables en France, notamment la norme EN ISO 20345 pour les chaussures de sécurité.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Article 3 - Prix</h2>
              <p className="text-gray-600 mb-4">
                Les prix sont indiqués en euros TTC (toutes taxes comprises). Ils comprennent la TVA au taux en vigueur au jour de la commande. Les frais de livraison sont indiqués avant validation de la commande.
              </p>
              <p className="text-gray-600">
                Livraison gratuite à partir de 100€ d'achat. En dessous, frais de port : 5,90€.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Article 4 - Commande</h2>
              <p className="text-gray-600 mb-4">
                Pour passer commande, le client sélectionne les produits, valide son panier, remplit ses coordonnées et procède au paiement. Un email de confirmation est envoyé après validation.
              </p>
              <p className="text-gray-600">
                Le vendeur se réserve le droit d'annuler toute commande en cas de problème de paiement, d'adresse erronée ou de tout autre problème.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Article 5 - Paiement</h2>
              <p className="text-gray-600 mb-4">
                Le paiement s'effectue en ligne par carte bancaire (Visa, Mastercard) ou PayPal. Les paiements sont sécurisés par protocole SSL. Pour les professionnels, le paiement par virement est accepté.
              </p>
              <p className="text-gray-600">
                La commande est validée après confirmation du paiement.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Article 6 - Livraison</h2>
              <p className="text-gray-600 mb-4">
                Les délais de livraison sont de 2 à 4 jours ouvrés en France métropolitaine. La livraison express 24h est disponible pour les commandes passées avant 14h (supplément applicable).
              </p>
              <p className="text-gray-600 mb-4">
                La livraison est effectuée à l'adresse indiquée lors de la commande. En cas d'absence, un avis de passage est laissé.
              </p>
              <p className="text-gray-600">
                Nous livrons en France métropolitaine, Belgique, Luxembourg et Suisse.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Article 7 - Droit de rétractation</h2>
              <p className="text-gray-600 mb-4">
                Conformément à l'article L221-18 du Code de la consommation, vous disposez d'un délai de <strong>14 jours</strong> à compter de la réception pour exercer votre droit de rétractation sans motif.
              </p>
              <p className="text-gray-600 mb-4">
                Nous offrons une extension à <strong>30 jours</strong> pour les retours. Les produits doivent être retournés dans leur état d'origine, non portés en extérieur, avec l'emballage d'origine.
              </p>
              <p className="text-gray-600">
                Le retour est gratuit. Le remboursement intervient dans les 14 jours suivant la réception du retour.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Article 8 - Garanties</h2>
              <p className="text-gray-600 mb-4">
                Tous nos produits bénéficient de la garantie légale de conformité (2 ans) et de la garantie des vices cachés conformément aux articles L217-4 et suivants du Code de la consommation.
              </p>
              <p className="text-gray-600">
                En cas de défaut de conformité, vous pouvez demander la réparation ou le remplacement du produit, ou à défaut un remboursement.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Article 9 - Réclamations</h2>
              <p className="text-gray-600">
                Pour toute réclamation, contactez notre service client par email à contact@chaussures-de-securite.fr ou par téléphone au 01 XX XX XX XX. Nous nous engageons à traiter votre demande dans les meilleurs délais.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Article 10 - Médiation</h2>
              <p className="text-gray-600">
                En cas de litige non résolu, vous pouvez recourir gratuitement au service de médiation de la consommation. Coordonnées du médiateur : [Nom du médiateur], [Adresse], [Site web].
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Article 11 - Droit applicable</h2>
              <p className="text-gray-600">
                Les présentes CGV sont soumises au droit français. Tout litige relève de la compétence exclusive des tribunaux français.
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
