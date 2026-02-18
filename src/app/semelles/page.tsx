import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Semelles pour Chaussures de Sécurité - Confort et Remplacement',
  description: 'Semelles pour chaussures de sécurité : semelles de confort, gel, orthopédiques. Remplacement et amélioration du confort. Guide de choix.',
  keywords: 'semelle pour chaussure de sécurité, semelle confort travail, semelle gel sécurité, semelle orthopédique chaussure sécurité',
};

export default function SemellesPage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Semelles</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-teal-600 to-cyan-500 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Semelles pour<br />
            <span className="text-teal-100">Chaussures de Sécurité</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            Améliorez le confort de vos chaussures avec des semelles adaptées.
            Gel, mousse mémoire, orthopédiques... trouvez la solution idéale.
          </p>
        </header>

        <section className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-3">Semelles de confort</h2>
            <p className="text-gray-600 text-sm mb-4">
              Mousse EVA ou gel pour un amorti supplémentaire. Idéal pour améliorer
              le confort de chaussures existantes.
            </p>
            <ul className="text-gray-500 text-sm space-y-1">
              <li>• Gel absorbant les chocs</li>
              <li>• Mousse mémoire de forme</li>
              <li>• EVA haute densité</li>
            </ul>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-3">Semelles anti-fatigue</h2>
            <p className="text-gray-600 text-sm mb-4">
              Conçues pour réduire la fatigue lors de longues heures debout.
              Soutien de la voûte plantaire et répartition du poids.
            </p>
            <ul className="text-gray-500 text-sm space-y-1">
              <li>• Support voûte plantaire</li>
              <li>• Répartition des pressions</li>
              <li>• Effet rebond</li>
            </ul>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-3">Semelles orthopédiques</h2>
            <p className="text-gray-600 text-sm mb-4">
              Sur-mesure ou préformées pour corriger des problèmes de posture
              ou pathologies du pied.
            </p>
            <ul className="text-gray-500 text-sm space-y-1">
              <li>• Sur-mesure chez podologue</li>
              <li>• Correction pieds plats</li>
              <li>• Soutien hallux valgus</li>
            </ul>
          </div>
        </section>

        <section className="bg-teal-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Comment choisir ses semelles ?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Vérifiez la compatibilité</h3>
              <p className="text-gray-600 mb-4">
                Avant d'ajouter des semelles, vérifiez que vos chaussures ont suffisamment
                de volume intérieur. La plupart des chaussures de sécurité ont une semelle
                d'origine amovible que vous pouvez remplacer.
              </p>
              <h3 className="font-semibold text-gray-900 mb-3">Épaisseur adaptée</h3>
              <p className="text-gray-600">
                Ne prenez pas des semelles trop épaisses qui réduiraient l'espace dans
                la chaussure et créeraient de l'inconfort. 3 à 5mm d'épaisseur est idéal.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Semelles et normes</h3>
              <p className="text-gray-600 mb-4">
                Remplacer la semelle d'origine peut théoriquement affecter la conformité
                de la chaussure. Pour les semelles orthopédiques, certains fabricants
                proposent des modèles certifiés.
              </p>
              <h3 className="font-semibold text-gray-900 mb-3">Entretien</h3>
              <p className="text-gray-600">
                Retirez régulièrement les semelles pour les aérer. Les semelles lavables
                offrent une meilleure hygiène sur le long terme.
              </p>
            </div>
          </div>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Guide des semelles pour chaussures de sécurité</h2>
          <p>
            Ajouter des <strong>semelles de confort</strong> à vos chaussures de sécurité peut
            considérablement améliorer votre bien-être au travail. Que vous recherchiez plus
            d'amorti, un meilleur soutien plantaire ou une solution à des problèmes de pieds,
            il existe des semelles adaptées.
          </p>
          <p>
            Pour les personnes ayant des pathologies spécifiques (pieds plats, fasciite plantaire,
            hallux valgus...), consultez un podologue qui pourra créer des <strong>semelles
            orthopédiques sur-mesure</strong> compatibles avec vos chaussures de sécurité.
          </p>
          <p>
            <Link href="/orthopediques" className="text-amber-600 hover:text-amber-700">
              Voir nos chaussures compatibles orthèses →
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
}
