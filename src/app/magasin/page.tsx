import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Magasin Chaussures de Sécurité - Où Acheter Près de Chez Vous',
  description: 'Trouver un magasin de chaussures de sécurité près de chez vous. Points de vente, grandes surfaces bricolage, spécialistes EPI. Conseils pour acheter.',
  keywords: 'chaussure de sécurité magasin, magasin chaussure sécurité, boutique chaussure travail, où acheter chaussure sécurité',
};

export default function MagasinPage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Magasins</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Trouver un Magasin<br />
            <span className="text-blue-200">Chaussures de Sécurité</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            Où acheter vos chaussures de sécurité ? Découvrez les différentes
            options : magasins spécialisés, grandes surfaces et boutiques en ligne.
          </p>
        </header>

        <section className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">🏪 Magasins spécialisés EPI</h2>
            <p className="text-gray-600 mb-4">
              Les distributeurs spécialisés en équipements de protection individuelle
              offrent le plus grand choix et les meilleurs conseils.
            </p>
            <ul className="text-gray-600 space-y-2 text-sm">
              <li><strong>Avantages :</strong> Conseils experts, essayage, large choix</li>
              <li><strong>Exemples :</strong> Manutan, Würth, Sécurité Pro</li>
              <li><strong>Public :</strong> Professionnels et entreprises</li>
            </ul>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">🏠 Grandes surfaces bricolage</h2>
            <p className="text-gray-600 mb-4">
              Leroy Merlin, Castorama, Brico Dépôt proposent une sélection de
              chaussures de sécurité pour les particuliers et artisans.
            </p>
            <ul className="text-gray-600 space-y-2 text-sm">
              <li><strong>Avantages :</strong> Proximité, prix accessibles</li>
              <li><strong>Limites :</strong> Choix limité, peu de conseils</li>
              <li><strong>Public :</strong> Particuliers, bricoleurs</li>
            </ul>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">👔 Grandes surfaces vêtements travail</h2>
            <p className="text-gray-600 mb-4">
              Des enseignes comme Kiloutou, Point P ou Prolians proposent des
              chaussures de sécurité avec une approche métier.
            </p>
            <ul className="text-gray-600 space-y-2 text-sm">
              <li><strong>Avantages :</strong> Approche par métier, compte pro</li>
              <li><strong>Exemples :</strong> Kiloutou Pro, Prolians</li>
              <li><strong>Public :</strong> Professionnels BTP, artisans</li>
            </ul>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-amber-900 mb-4">🌐 Boutiques en ligne</h2>
            <p className="text-gray-600 mb-4">
              Le plus grand choix, les meilleurs prix et la livraison à domicile.
              Idéal si vous connaissez déjà votre pointure et vos besoins.
            </p>
            <ul className="text-gray-600 space-y-2 text-sm">
              <li><strong>Avantages :</strong> Choix immense, prix compétitifs, avis clients</li>
              <li><strong>Retours :</strong> Généralement 30 jours pour essayer</li>
              <li><strong>Conseil :</strong> Consultez les guides de tailles</li>
            </ul>
          </div>
        </section>

        <section className="bg-blue-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Conseils pour acheter en magasin</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Quand y aller ?</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• <strong>Fin d'après-midi</strong> : vos pieds sont légèrement gonflés, comme en fin de journée de travail</li>
                <li>• <strong>Avec vos chaussettes</strong> : emportez les chaussettes que vous portez au travail</li>
                <li>• <strong>Prenez votre temps</strong> : essayez plusieurs modèles, marchez dans le magasin</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Questions à poser</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Quelle norme pour mon métier ?</li>
                <li>• Ce modèle est-il adapté à mes pieds (larges, fins...) ?</li>
                <li>• Possibilité de retour si inconfort après quelques jours ?</li>
                <li>• Existe-t-il en version sans métal ?</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-green-50 border border-green-200 rounded-xl p-6 mb-12">
          <h3 className="font-semibold text-green-900 mb-3">🛒 Pourquoi commander en ligne ?</h3>
          <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-700">
            <div>
              <strong>Plus de choix</strong><br />
              Accès à toutes les marques et modèles, pas de rupture de stock
            </div>
            <div>
              <strong>Meilleurs prix</strong><br />
              Prix web souvent plus compétitifs, promotions régulières
            </div>
            <div>
              <strong>Retours faciles</strong><br />
              Essayez chez vous, retour gratuit si pas satisfait
            </div>
          </div>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Où acheter des chaussures de sécurité ?</h2>
          <p>
            Trouver un <strong>magasin de chaussures de sécurité</strong> près de chez vous
            dépend de vos besoins. Pour un usage professionnel intensif, privilégiez les
            distributeurs spécialisés EPI. Pour un usage occasionnel, les grandes surfaces
            bricolage peuvent suffire.
          </p>
          <p>
            L'achat en ligne offre le meilleur rapport choix/prix avec la possibilité
            d'essayer à domicile et de retourner gratuitement. Consultez notre
            <Link href="/guide-tailles" className="text-amber-600 hover:text-amber-700"> guide des tailles </Link>
            pour bien choisir.
          </p>
        </section>
      </div>
    </div>
  );
}
