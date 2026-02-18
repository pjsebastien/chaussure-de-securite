import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Chaussettes pour Chaussures de Sécurité - Confort et Technique',
  description: 'Chaussettes pour chaussures de sécurité : techniques, anti-transpiration, renforcées. Améliorer le confort de vos chaussures de travail.',
  keywords: 'chaussette pour chaussure de sécurité, chaussette travail, chaussette technique, chaussette anti transpiration',
};

export default function ChaussettesPage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Chaussettes</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-indigo-600 to-purple-500 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Chaussettes pour<br />
            <span className="text-indigo-200">Chaussures de Sécurité</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            Des chaussettes adaptées font toute la différence. Techniques,
            anti-transpiration, renforcées... trouvez les chaussettes idéales.
          </p>
        </header>

        <section className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-3">🧦 Chaussettes techniques</h2>
            <p className="text-gray-600 text-sm mb-4">
              Fibres synthétiques évacuant l'humidité, zones de compression
              et renforts aux points d'usure.
            </p>
            <ul className="text-gray-500 text-sm space-y-1">
              <li>• CoolMax, Merinos, Polyamide</li>
              <li>• Zones ventilées</li>
              <li>• Renforts talon/orteils</li>
            </ul>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-3">💨 Anti-transpiration</h2>
            <p className="text-gray-600 text-sm mb-4">
              Spécialement conçues pour garder les pieds au sec dans les
              chaussures de sécurité souvent moins respirantes.
            </p>
            <ul className="text-gray-500 text-sm space-y-1">
              <li>• Évacuation rapide humidité</li>
              <li>• Traitement antibactérien</li>
              <li>• Anti-odeurs</li>
            </ul>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-3">❄️ Chaussettes hiver</h2>
            <p className="text-gray-600 text-sm mb-4">
              Isolation thermique pour les métiers en extérieur ou en
              environnement froid.
            </p>
            <ul className="text-gray-500 text-sm space-y-1">
              <li>• Laine Mérinos</li>
              <li>• Doublure thermique</li>
              <li>• Montantes (mi-mollet)</li>
            </ul>
          </div>
        </section>

        <section className="bg-indigo-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Pourquoi les chaussettes sont-elles importantes ?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Impact sur le confort</h3>
              <p className="text-gray-600 mb-4">
                Les chaussettes sont l'interface entre votre pied et la chaussure.
                De mauvaises chaussettes peuvent ruiner le confort d'excellentes
                chaussures de sécurité.
              </p>
              <ul className="text-gray-600 space-y-2">
                <li>• Réduction des frottements et ampoules</li>
                <li>• Gestion de l'humidité</li>
                <li>• Maintien du pied dans la chaussure</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Conseils de choix</h3>
              <ul className="text-gray-600 space-y-2">
                <li><strong>Hauteur :</strong> Préférez les mi-mollet pour éviter le contact direct avec la tige de la chaussure</li>
                <li><strong>Matière :</strong> Évitez le 100% coton qui retient l'humidité. Privilégiez les mélanges techniques</li>
                <li><strong>Coutures :</strong> Choisissez des coutures plates aux orteils pour éviter l'irritation</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-12">
          <h3 className="font-semibold text-amber-900 mb-3">💡 Astuce</h3>
          <p className="text-amber-800">
            Investissez dans plusieurs paires de chaussettes de qualité plutôt que de nombreuses
            paires bon marché. Des chaussettes techniques à 10-15€ la paire dureront plus
            longtemps et offriront un bien meilleur confort que des chaussettes à 2€.
          </p>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Guide des chaussettes pour chaussures de travail</h2>
          <p>
            Les <strong>chaussettes pour chaussures de sécurité</strong> sont souvent négligées,
            pourtant elles jouent un rôle crucial dans le confort quotidien. Une chaussette
            inadaptée peut provoquer transpiration excessive, ampoules et inconfort général.
          </p>
          <h3>Les erreurs à éviter</h3>
          <ul>
            <li><strong>Chaussettes 100% coton</strong> : elles absorbent mais ne sèchent pas, gardant le pied humide</li>
            <li><strong>Chaussettes trop fines</strong> : pas assez d'amorti et de protection contre les frottements</li>
            <li><strong>Chaussettes basses</strong> : la tige de la chaussure frotte directement sur la peau</li>
          </ul>
          <p>
            Optez pour des chaussettes techniques avec un mélange de fibres : polyamide pour
            l'évacuation de l'humidité, élasthanne pour le maintien, et éventuellement laine
            Mérinos pour la régulation thermique.
          </p>
        </section>
      </div>
    </div>
  );
}
