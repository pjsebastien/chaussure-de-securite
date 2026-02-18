import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Coques de Sécurité et Sur-Chaussures - Protection Temporaire',
  description: 'Coques de sécurité et sur-chaussures : protection temporaire pour visiteurs. Alternative aux chaussures de sécurité. Coques à enfiler sur chaussures de ville.',
  keywords: 'coque chaussure de sécurité, sur chaussure sécurité, coque protection visiteur, embout sécurité',
};

export default function CoquesSecuritePage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Coques de Sécurité</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-gray-700 to-slate-600 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Coques de Sécurité<br />
            <span className="text-slate-300">& Sur-Chaussures</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            Protection temporaire sans changer de chaussures. Idéal pour visiteurs,
            livraisons ponctuelles et zones à risques occasionnels.
          </p>
        </header>

        <section className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Coques de protection</h2>
            <p className="text-gray-600 mb-4">
              Les coques (ou embouts) de protection s'enfilent par-dessus vos chaussures
              de ville pour protéger les orteils. Elles offrent une protection conforme
              aux normes de sécurité (200 Joules) de manière temporaire.
            </p>
            <h3 className="font-semibold text-gray-900 mb-2">Utilisations :</h3>
            <ul className="text-gray-600 space-y-1 text-sm">
              <li>• Visiteurs sur sites industriels</li>
              <li>• Livraisons ponctuelles en zone de production</li>
              <li>• Commerciaux en visite client</li>
              <li>• Usage occasionnel sans investir dans des chaussures</li>
            </ul>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Sur-chaussures complètes</h2>
            <p className="text-gray-600 mb-4">
              Les sur-chaussures englobent entièrement la chaussure pour offrir
              une protection complète : coque + semelle anti-perforation. Certains
              modèles sont également antidérapants.
            </p>
            <h3 className="font-semibold text-gray-900 mb-2">Avantages :</h3>
            <ul className="text-gray-600 space-y-1 text-sm">
              <li>• Protection complète pied et orteils</li>
              <li>• Enfilage rapide par-dessus toute chaussure</li>
              <li>• Réutilisables</li>
              <li>• Alternative économique aux chaussures de sécurité</li>
            </ul>
          </div>
        </section>

        <section className="bg-amber-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Important à savoir</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-amber-800 mb-3">⚠️ Limites des coques</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Protection temporaire uniquement</li>
                <li>• Ne remplace pas de vraies chaussures de sécurité pour un usage quotidien</li>
                <li>• Vérifiez l'acceptation auprès de votre employeur/CSSCT</li>
                <li>• Conformité aux normes variable selon les modèles</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-green-800 mb-3">✓ Bonnes pratiques</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Vérifiez le marquage CE et la norme</li>
                <li>• Choisissez la bonne taille pour un maintien optimal</li>
                <li>• Rangez dans un endroit propre</li>
                <li>• Remplacez si usure visible</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Guide des coques et sur-chaussures de sécurité</h2>
          <p>
            Les <strong>coques de sécurité</strong> et <strong>sur-chaussures de protection</strong>
            sont des solutions pratiques pour offrir une protection temporaire sans avoir à
            investir dans des chaussures de sécurité complètes ou à changer de chaussures.
          </p>
          <p>
            Attention cependant : ces dispositifs sont conçus pour un usage ponctuel et ne
            doivent pas remplacer de vraies chaussures de sécurité pour un travail quotidien
            en zone à risques. Vérifiez toujours la conformité avec les exigences de votre
            environnement de travail.
          </p>
          <h3>Comment choisir ?</h3>
          <ul>
            <li>Visiteurs occasionnels : coques simples suffisantes</li>
            <li>Interventions régulières mais courtes : sur-chaussures complètes</li>
            <li>Travail quotidien : investissez dans de vraies chaussures de sécurité</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
