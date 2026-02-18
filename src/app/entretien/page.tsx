import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Entretien Chaussures de Sécurité - Nettoyage et Lavage',
  description: 'Comment entretenir ses chaussures de sécurité ? Nettoyage, lavage en machine, séchage. Conseils pour prolonger leur durée de vie.',
  keywords: 'peut on laver des chaussures de sécurité en machine, entretien chaussure sécurité, nettoyer chaussure travail',
};

export default function EntretienPage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Entretien</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-cyan-600 to-teal-500 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Entretien des<br />
            <span className="text-cyan-100">Chaussures de Sécurité</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            Nettoyage, lavage, séchage... tous les conseils pour prolonger
            la durée de vie de vos chaussures de travail.
          </p>
        </header>

        <section className="bg-red-50 border border-red-200 rounded-xl p-6 mb-12">
          <h2 className="text-xl font-bold text-red-900 mb-4">⚠️ Peut-on laver ses chaussures en machine ?</h2>
          <p className="text-gray-700 mb-4">
            <strong>Non recommandé pour la plupart des modèles.</strong> Le lavage en machine peut :
          </p>
          <ul className="text-gray-600 space-y-1 mb-4">
            <li>• Décoller les semelles</li>
            <li>• Endommager les coques de protection</li>
            <li>• Déformer le cuir</li>
            <li>• Réduire l'efficacité des traitements (imperméabilisant, antidérapant)</li>
          </ul>
          <p className="text-gray-600 text-sm">
            Certains modèles en synthétique supportent un lavage délicat. Vérifiez les
            instructions du fabricant.
          </p>
        </section>

        <section className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">🧹 Nettoyage quotidien</h2>
            <ol className="text-gray-600 space-y-3">
              <li className="flex items-start gap-2">
                <span className="bg-cyan-100 text-cyan-700 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">1</span>
                <span>Retirez les semelles intérieures et laissez-les aérer</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="bg-cyan-100 text-cyan-700 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">2</span>
                <span>Brossez pour retirer terre et poussière</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="bg-cyan-100 text-cyan-700 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">3</span>
                <span>Passez un chiffon humide sur la tige</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="bg-cyan-100 text-cyan-700 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">4</span>
                <span>Laissez sécher à l'air libre (pas de radiateur)</span>
              </li>
            </ol>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">✨ Nettoyage en profondeur</h2>
            <ol className="text-gray-600 space-y-3">
              <li className="flex items-start gap-2">
                <span className="bg-cyan-100 text-cyan-700 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">1</span>
                <span>Préparez une solution d'eau tiède + savon de Marseille</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="bg-cyan-100 text-cyan-700 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">2</span>
                <span>Frottez avec une brosse souple</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="bg-cyan-100 text-cyan-700 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">3</span>
                <span>Rincez avec un chiffon humide propre</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="bg-cyan-100 text-cyan-700 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">4</span>
                <span>Séchez en bourrant de papier journal</span>
              </li>
            </ol>
          </div>
        </section>

        <section className="bg-cyan-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Selon le matériau</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-4">
              <h3 className="font-bold text-gray-900 mb-2">Cuir</h3>
              <ul className="text-gray-600 text-sm space-y-1">
                <li>• Nettoyer avec lait pour cuir</li>
                <li>• Nourrir avec crème/cirage</li>
                <li>• Imperméabiliser régulièrement</li>
                <li>• Éviter l'eau en excès</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-4">
              <h3 className="font-bold text-gray-900 mb-2">Synthétique / Mesh</h3>
              <ul className="text-gray-600 text-sm space-y-1">
                <li>• Eau savonneuse + brosse douce</li>
                <li>• Rincer abondamment</li>
                <li>• Séchage rapide naturel</li>
                <li>• Spray désodorisant si besoin</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-4">
              <h3 className="font-bold text-gray-900 mb-2">Caoutchouc / PVC (bottes)</h3>
              <ul className="text-gray-600 text-sm space-y-1">
                <li>• Rincer au jet d'eau</li>
                <li>• Frotter si nécessaire</li>
                <li>• Sécher et ranger debout</li>
                <li>• Talquer l'intérieur</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-green-50 border border-green-200 rounded-xl p-6 mb-12">
          <h3 className="font-semibold text-green-900 mb-3">💡 Astuces pour prolonger la durée de vie</h3>
          <ul className="text-gray-700 space-y-2">
            <li>• <strong>Alternez 2 paires</strong> : laisse le temps de sécher complètement</li>
            <li>• <strong>Utilisez un chausse-pied</strong> : préserve le contrefort</li>
            <li>• <strong>Délacez complètement</strong> : évite de déformer la tige</li>
            <li>• <strong>Stockez dans un endroit sec</strong> : évite moisissures et odeurs</li>
          </ul>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Comment entretenir ses chaussures de sécurité ?</h2>
          <p>
            Un bon <strong>entretien des chaussures de sécurité</strong> peut doubler leur durée
            de vie. Le nettoyage régulier élimine les agents corrosifs (sel, produits chimiques)
            et préserve les matériaux.
          </p>
          <p>
            Pour le <strong>lavage des chaussures de sécurité</strong>, privilégiez toujours le
            nettoyage à la main. Le passage en machine, même délicat, risque d'endommager les
            éléments de protection et de réduire la durée de vie de vos chaussures.
          </p>
        </section>
      </div>
    </div>
  );
}
