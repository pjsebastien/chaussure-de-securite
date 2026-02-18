import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { getImageUrl } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Chaussures Agent de Sécurité - Rangers et Chaussures Intervention',
  description: 'Chaussures pour agent de sécurité : rangers, chaussures d\'intervention, bottes tactiques. Confort longue durée, look professionnel. Magnum, Trooper.',
  keywords: 'chaussure agent de sécurité, chaussure vigile, ranger sécurité, botte agent sécurité',
};

const featuredProducts = products.filter(p =>
  p.categorySlug.includes('rangers') || p.name.toLowerCase().includes('ranger')
).slice(0, 8);

export default function ChaussuresAgentSecurite() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Chaussures Agent de Sécurité</li>
          </ol>
        </nav>

        <header className="relative rounded-2xl overflow-hidden mb-12">
          <div className="absolute inset-0">
            <Image
              src={getImageUrl('rangers')}
              alt="Chaussures agent de sécurité"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-800/70" />
          </div>
          <div className="relative py-16 px-8 md:px-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Chaussures<br />
              <span className="text-slate-300">Agent de Sécurité</span>
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mb-8">
              Rangers, chaussures d'intervention et bottes tactiques pour les
              professionnels de la sécurité privée et du gardiennage.
            </p>
          </div>
        </header>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-slate-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">👟</span>
            <h3 className="font-semibold text-gray-900">Confort longue durée</h3>
            <p className="text-gray-600 text-sm">Pour gardes 12h+</p>
          </div>
          <div className="bg-slate-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">🖤</span>
            <h3 className="font-semibold text-gray-900">Look professionnel</h3>
            <p className="text-gray-600 text-sm">Noir sobre et élégant</p>
          </div>
          <div className="bg-slate-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">🏃</span>
            <h3 className="font-semibold text-gray-900">Intervention</h3>
            <p className="text-gray-600 text-sm">Réactivité et agilité</p>
          </div>
          <div className="bg-slate-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">💪</span>
            <h3 className="font-semibold text-gray-900">Robustesse</h3>
            <p className="text-gray-600 text-sm">Usage intensif</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Types de chaussures</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Rangers classiques</h3>
              <p className="text-gray-600 text-sm">Look militaire, maintien cheville, robustesse. Idéal gardiennage et rondes.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Chaussures d'intervention</h3>
              <p className="text-gray-600 text-sm">Plus légères et agiles, zip latéral pour enfilage rapide. Équipes mobiles.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Chaussures basses noires</h3>
              <p className="text-gray-600 text-sm">Discrétion pour accueil et événementiel. Look ville avec protection.</p>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Conseils pour agents de sécurité</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Priorité au confort</h3>
              <p className="text-gray-600 mb-4">
                Les gardes de 12 heures nécessitent un confort exceptionnel. Privilégiez
                les semelles amortissantes et les modèles avec bon soutien plantaire.
              </p>
              <h3 className="font-semibold text-gray-900 mb-3">Avec ou sans coque ?</h3>
              <p className="text-gray-600">
                Pour la sécurité événementielle ou en centre commercial, la coque n'est
                pas toujours obligatoire. Pour les sites industriels, la norme S1P minimum
                est généralement requise.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Marques recommandées</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• <strong>Magnum</strong> : référence mondiale, confort éprouvé</li>
                <li>• <strong>Trooper</strong> : excellent rapport qualité-prix</li>
                <li>• <strong>Meindl</strong> : qualité allemande premium</li>
                <li>• <strong>Haix</strong> : technologies innovantes</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="produits" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Nos chaussures pour agents</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.length > 0 ? (
              featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              products.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </div>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Chaussures pour agent de sécurité : guide complet</h2>
          <p>
            Les <strong>chaussures d'agent de sécurité</strong> doivent combiner confort pour les
            longues gardes, look professionnel et parfois protection normée selon les sites.
            Le choix dépend de votre mission : gardiennage statique, rondes, événementiel ou intervention.
          </p>
          <p>
            Pour les agents en poste fixe, privilégiez le confort avec des semelles amortissantes.
            Pour les équipes d'intervention, optez pour des modèles légers avec zip latéral
            permettant un enfilage rapide.
          </p>
        </section>
      </div>
    </div>
  );
}
