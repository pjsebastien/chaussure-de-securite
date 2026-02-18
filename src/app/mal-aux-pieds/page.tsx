import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Mal aux Pieds avec Chaussures de Sécurité - Solutions et Conseils',
  description: 'Vous avez mal aux pieds avec vos chaussures de sécurité ? Causes, solutions et conseils pour retrouver le confort. Problèmes fréquents et remèdes.',
  keywords: 'je ne supporte pas les chaussures de sécurité, mal aux pieds chaussure sécurité, douleur pied chaussure travail',
};

export default function MalAuxPiedsPage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Mal aux Pieds</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-rose-600 to-pink-500 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Mal aux Pieds avec vos<br />
            <span className="text-rose-200">Chaussures de Sécurité ?</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            Douleurs, ampoules, fatigue... vous n'êtes pas seul. Découvrez les causes
            et les solutions pour retrouver le confort au travail.
          </p>
        </header>

        <section className="bg-rose-50 border border-rose-200 rounded-xl p-6 mb-12">
          <h2 className="text-xl font-bold text-rose-900 mb-4">Vous n'êtes pas obligé de souffrir</h2>
          <p className="text-gray-700">
            Beaucoup de personnes pensent que les chaussures de sécurité sont forcément
            inconfortables. C'est faux ! Le problème vient souvent d'un mauvais choix de
            modèle ou de pointure. Avec les bonnes chaussures, vous pouvez travailler
            confortablement toute la journée.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Problèmes fréquents et solutions</h2>
          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-bold text-gray-900 mb-3">😣 Douleurs aux orteils</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-600 text-sm mb-2"><strong>Causes possibles :</strong></p>
                  <ul className="text-gray-600 text-sm space-y-1">
                    <li>• Chaussure trop petite</li>
                    <li>• Coque qui appuie sur les orteils</li>
                    <li>• Chaussant trop étroit</li>
                  </ul>
                </div>
                <div>
                  <p className="text-gray-600 text-sm mb-2"><strong>Solutions :</strong></p>
                  <ul className="text-gray-600 text-sm space-y-1">
                    <li>• Prendre une demi-pointure au-dessus</li>
                    <li>• Choisir un modèle avec chaussant large</li>
                    <li>• Opter pour une coque composite (plus de place)</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-bold text-gray-900 mb-3">🦶 Douleurs à la voûte plantaire</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-600 text-sm mb-2"><strong>Causes possibles :</strong></p>
                  <ul className="text-gray-600 text-sm space-y-1">
                    <li>• Manque de soutien plantaire</li>
                    <li>• Semelle trop rigide</li>
                    <li>• Pieds plats non compensés</li>
                  </ul>
                </div>
                <div>
                  <p className="text-gray-600 text-sm mb-2"><strong>Solutions :</strong></p>
                  <ul className="text-gray-600 text-sm space-y-1">
                    <li>• Ajouter des semelles de confort</li>
                    <li>• <Link href="/orthopediques" className="text-rose-600 hover:underline">Consulter pour semelles orthopédiques</Link></li>
                    <li>• Choisir un modèle avec bon amorti</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-bold text-gray-900 mb-3">💦 Transpiration excessive</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-600 text-sm mb-2"><strong>Causes possibles :</strong></p>
                  <ul className="text-gray-600 text-sm space-y-1">
                    <li>• Chaussure non respirante</li>
                    <li>• Matériaux synthétiques</li>
                    <li>• Chaussettes inadaptées</li>
                  </ul>
                </div>
                <div>
                  <p className="text-gray-600 text-sm mb-2"><strong>Solutions :</strong></p>
                  <ul className="text-gray-600 text-sm space-y-1">
                    <li>• <Link href="/respirantes" className="text-rose-600 hover:underline">Choisir des modèles respirants</Link></li>
                    <li>• <Link href="/chaussettes" className="text-rose-600 hover:underline">Porter des chaussettes techniques</Link></li>
                    <li>• Alterner 2 paires de chaussures</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-bold text-gray-900 mb-3">😴 Fatigue en fin de journée</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-600 text-sm mb-2"><strong>Causes possibles :</strong></p>
                  <ul className="text-gray-600 text-sm space-y-1">
                    <li>• Chaussures trop lourdes</li>
                    <li>• Mauvais amorti</li>
                    <li>• Semelle trop dure</li>
                  </ul>
                </div>
                <div>
                  <p className="text-gray-600 text-sm mb-2"><strong>Solutions :</strong></p>
                  <ul className="text-gray-600 text-sm space-y-1">
                    <li>• <Link href="/legeres" className="text-rose-600 hover:underline">Opter pour des modèles légers</Link></li>
                    <li>• <Link href="/confortables" className="text-rose-600 hover:underline">Choisir un bon amorti (Infinergy...)</Link></li>
                    <li>• Vérifier votre pointure</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-amber-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Conseils généraux</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Bien choisir sa pointure</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Mesurez vos pieds en fin de journée</li>
                <li>• Prévoyez 1cm devant les orteils</li>
                <li>• Essayez avec vos chaussettes de travail</li>
                <li>• En cas de doute, prenez la taille supérieure</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Le rodage</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Portez vos nouvelles chaussures progressivement</li>
                <li>• Commencez par quelques heures</li>
                <li>• Augmentez la durée chaque jour</li>
                <li>• Comptez 1 à 2 semaines de rodage</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Je ne supporte pas les chaussures de sécurité : que faire ?</h2>
          <p>
            Si vous <strong>ne supportez pas les chaussures de sécurité</strong>, ne vous résignez pas.
            Dans la grande majorité des cas, le problème vient d'un mauvais choix de modèle plutôt
            que d'une fatalité liée aux chaussures de sécurité en général.
          </p>
          <p>
            Les technologies ont énormément évolué. Les <strong>baskets de sécurité</strong> modernes
            offrent un confort comparable aux chaussures de sport, avec des semelles amortissantes,
            des matériaux respirants et un poids réduit.
          </p>
          <p>
            Si les douleurs persistent malgré un changement de chaussures, consultez un podologue
            qui pourra vous prescrire des semelles orthopédiques adaptées.
          </p>
        </section>
      </div>
    </div>
  );
}
