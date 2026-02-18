import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'FAQ - Questions Fréquentes Chaussures de Sécurité',
  description: 'Retrouvez les réponses aux questions les plus fréquentes sur les chaussures de sécurité : normes, tailles, entretien, livraison.',
};

const faqCategories = [
  {
    name: 'Normes & Réglementations',
    questions: [
      {
        q: 'Quelle est la différence entre S1, S2 et S3 ?',
        a: 'La norme S1 convient aux environnements secs avec embout de protection et propriétés antistatiques. La S2 ajoute la résistance à l\'eau. La S3 ajoute une semelle anti-perforation et des crampons, idéale pour le BTP et l\'extérieur.',
      },
      {
        q: 'Les chaussures de sécurité sont-elles obligatoires ?',
        a: 'Oui, le Code du travail impose à l\'employeur de fournir des EPI adaptés aux risques identifiés. Sur les chantiers, les chaussures de sécurité conformes EN ISO 20345 sont obligatoires.',
      },
      {
        q: 'Que signifie le marquage CE ?',
        a: 'Le marquage CE atteste que la chaussure est conforme aux exigences européennes de sécurité (Règlement 2016/425/UE). Il est obligatoire pour commercialiser des EPI en Europe.',
      },
      {
        q: 'Qu\'est-ce que la norme SRC ?',
        a: 'La norme SRC certifie la résistance maximale au glissement. Elle combine les tests SRA (céramique mouillée) et SRB (acier avec glycérine).',
      },
    ],
  },
  {
    name: 'Choix & Tailles',
    questions: [
      {
        q: 'Comment choisir la bonne taille ?',
        a: 'Mesurez votre pied en fin de journée (les pieds gonflent). Ajoutez 0,5 à 1 cm à la mesure et reportez-vous à notre guide des tailles. En cas de doute, prenez la taille au-dessus.',
      },
      {
        q: 'Quelle chaussure pour le BTP ?',
        a: 'Pour le BTP, optez pour des chaussures S3 SRC minimum. Elles offrent protection contre l\'eau, semelle anti-perforation et crampons pour les terrains accidentés.',
      },
      {
        q: 'Embout acier ou composite ?',
        a: 'Les deux offrent la même protection (200 joules). Le composite est plus léger et ne conduit pas le froid ni l\'électricité, mais l\'acier est plus fin. Choisissez selon vos priorités.',
      },
      {
        q: 'Quelle chaussure pour un électricien ?',
        a: 'Privilégiez des chaussures 100% sans métal avec isolation électrique conforme à la norme NF EN 50321. Évitez les chaussures ESD qui ne protègent pas contre les chocs électriques.',
      },
    ],
  },
  {
    name: 'Commande & Livraison',
    questions: [
      {
        q: 'Quels sont les délais de livraison ?',
        a: 'La livraison standard est de 2 à 4 jours ouvrés en France métropolitaine. La livraison express 24h est disponible pour les commandes passées avant 14h.',
      },
      {
        q: 'La livraison est-elle gratuite ?',
        a: 'Oui, la livraison est gratuite pour toute commande supérieure à 100€. En dessous, les frais de port sont de 5,90€.',
      },
      {
        q: 'Puis-je retourner mes chaussures ?',
        a: 'Vous disposez de 30 jours pour retourner vos chaussures si elles ne conviennent pas, à condition qu\'elles n\'aient pas été portées en extérieur. Le retour est gratuit.',
      },
      {
        q: 'Quels modes de paiement acceptez-vous ?',
        a: 'Nous acceptons les cartes bancaires (Visa, Mastercard), PayPal, et le virement bancaire pour les professionnels.',
      },
    ],
  },
  {
    name: 'Entretien & Durée de vie',
    questions: [
      {
        q: 'Comment entretenir mes chaussures de sécurité ?',
        a: 'Nettoyez régulièrement avec une brosse et un chiffon humide. Laissez sécher à l\'air libre, jamais sur un radiateur. Appliquez un imperméabilisant adapté au matériau.',
      },
      {
        q: 'Quelle est la durée de vie d\'une chaussure de sécurité ?',
        a: 'En moyenne, remplacez vos chaussures tous les 6 à 12 mois selon l\'intensité d\'utilisation. Vérifiez régulièrement l\'état de la semelle et de l\'embout.',
      },
      {
        q: 'Quand faut-il remplacer ses chaussures ?',
        a: 'Remplacez-les si : la semelle est usée ou décollée, l\'embout est visible ou endommagé, les coutures sont défaites, ou si elles ne sont plus confortables.',
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">FAQ</li>
          </ol>
        </nav>

        <div className="max-w-4xl mx-auto">
          <header className="mb-12 text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Questions Fréquentes
            </h1>
            <p className="text-xl text-gray-600">
              Retrouvez les réponses aux questions les plus posées sur nos chaussures de sécurité.
            </p>
          </header>

          {/* FAQ categories */}
          <div className="space-y-12">
            {faqCategories.map((category, categoryIndex) => (
              <section key={categoryIndex}>
                <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-2 border-b border-gray-200">
                  {category.name}
                </h2>
                <div className="space-y-4">
                  {category.questions.map((item, itemIndex) => (
                    <details
                      key={itemIndex}
                      className="bg-white p-5 rounded-xl border border-gray-100 group"
                    >
                      <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                        {item.q}
                        <svg
                          className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform flex-shrink-0 ml-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </summary>
                      <p className="mt-4 text-gray-600 leading-relaxed">{item.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Contact CTA */}
          <section className="mt-16 bg-amber-50 p-8 rounded-2xl text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Vous n'avez pas trouvé votre réponse ?
            </h2>
            <p className="text-gray-600 mb-6">
              Notre équipe est disponible pour répondre à toutes vos questions.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              Contactez-nous
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
