import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Où Acheter des Chaussures de Sécurité - Guide Complet',
  description: 'Où acheter des chaussures de sécurité ? Comparatif des points de vente : boutiques en ligne, magasins spécialisés, grandes surfaces. Avantages et inconvénients.',
  keywords: 'ou acheter des chaussures de sécurité, acheter chaussure sécurité, vente chaussure travail',
};

export default function OuAcheterPage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Où Acheter</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-violet-600 to-purple-500 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Où Acheter des<br />
            <span className="text-violet-200">Chaussures de Sécurité ?</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            Comparez les différentes options d'achat : en ligne, en magasin,
            chez un distributeur pro... Trouvez le meilleur canal pour vous.
          </p>
        </header>

        <section className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-6">
            <div className="text-center mb-4">
              <span className="text-3xl">🌐</span>
              <h2 className="text-xl font-bold text-amber-900 mt-2">En ligne</h2>
              <p className="text-amber-700 text-sm">Recommandé</p>
            </div>
            <ul className="text-gray-600 space-y-2 text-sm mb-4">
              <li>✓ Plus grand choix de modèles</li>
              <li>✓ Meilleurs prix</li>
              <li>✓ Avis clients</li>
              <li>✓ Livraison à domicile</li>
              <li>✓ Retours faciles (30 jours)</li>
            </ul>
            <p className="text-gray-500 text-xs">
              Idéal si vous connaissez votre pointure ou acceptez d'essayer à domicile
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="text-center mb-4">
              <span className="text-3xl">🏪</span>
              <h2 className="text-xl font-bold text-gray-900 mt-2">Magasin spécialisé</h2>
            </div>
            <ul className="text-gray-600 space-y-2 text-sm mb-4">
              <li>✓ Conseils d'experts</li>
              <li>✓ Essayage immédiat</li>
              <li>○ Choix plus limité</li>
              <li>○ Prix souvent plus élevés</li>
              <li>○ Horaires d'ouverture</li>
            </ul>
            <p className="text-gray-500 text-xs">
              Idéal pour un premier achat avec besoin de conseils personnalisés
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="text-center mb-4">
              <span className="text-3xl">🏠</span>
              <h2 className="text-xl font-bold text-gray-900 mt-2">Grande surface</h2>
            </div>
            <ul className="text-gray-600 space-y-2 text-sm mb-4">
              <li>✓ Proximité</li>
              <li>✓ Essayage possible</li>
              <li>○ Choix très limité</li>
              <li>○ Peu de conseils</li>
              <li>○ Qualité variable</li>
            </ul>
            <p className="text-gray-500 text-xs">
              Dépannage ou achat basique pour usage occasionnel
            </p>
          </div>
        </section>

        <section className="bg-violet-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Pourquoi acheter en ligne ?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Avantages décisifs</h3>
              <ul className="text-gray-600 space-y-2">
                <li><strong>Choix :</strong> Accès à toutes les marques et modèles du marché</li>
                <li><strong>Prix :</strong> Pas de frais de magasin = économies répercutées</li>
                <li><strong>Avis :</strong> Retours d'expérience de milliers d'utilisateurs</li>
                <li><strong>Pratique :</strong> Commandez 24h/24, livré chez vous</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Comment bien acheter en ligne ?</h3>
              <ul className="text-gray-600 space-y-2">
                <li>1. Mesurez votre pied (voir notre <Link href="/guide-tailles" className="text-violet-600 hover:underline">guide</Link>)</li>
                <li>2. Consultez les avis sur le chaussant du modèle</li>
                <li>3. Vérifiez la politique de retour</li>
                <li>4. Commandez 2 tailles si vous hésitez</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Guide : où acheter ses chaussures de sécurité ?</h2>
          <p>
            La question "<strong>où acheter des chaussures de sécurité</strong>" revient souvent.
            Aujourd'hui, l'achat en ligne s'est imposé comme la solution la plus pratique et
            économique, grâce aux politiques de retour généreuses qui permettent d'essayer
            chez soi comme en magasin.
          </p>
          <p>
            Les magasins physiques restent pertinents pour un premier achat si vous avez besoin
            de conseils personnalisés, ou si vous avez des pieds atypiques nécessitant un
            essayage approfondi.
          </p>
        </section>
      </div>
    </div>
  );
}
