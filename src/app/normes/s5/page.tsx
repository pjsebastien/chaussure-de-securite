import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { getImageUrl } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Norme S5 Bottes de Sécurité - Bottes Étanches Anti-Perforation',
  description: 'Bottes de sécurité S5 : étanchéité totale, anti-perforation, coque de protection. Pour milieux humides, agroalimentaire, BTP. Guide complet norme S5.',
  keywords: 'chaussure de sécurité s5, botte sécurité s5, norme s5, botte étanche sécurité',
};

const featuredProducts = products.filter(p => p.norme.includes('S5') || p.categorySlug.includes('bottes')).slice(0, 8);

export default function NormeS5Page() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li><Link href="/normes" className="hover:text-amber-600">Normes</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">S5</li>
          </ol>
        </nav>

        <header className="relative rounded-2xl overflow-hidden mb-12">
          <div className="absolute inset-0">
            <Image
              src={getImageUrl('bottes')}
              alt="Bottes de sécurité S5"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-800/70" />
          </div>
          <div className="relative py-16 px-8 md:px-12">
            <div className="inline-flex items-center gap-2 bg-blue-500/30 backdrop-blur px-4 py-2 rounded-full mb-6">
              <span className="text-white font-medium">📋 Norme EN ISO 20345</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Norme S5<br />
              <span className="text-blue-300">Bottes de Sécurité</span>
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mb-8">
              La norme S5 pour les bottes de sécurité : étanchéité totale, protection
              anti-perforation et résistance aux environnements les plus exigeants.
            </p>
          </div>
        </header>

        {/* Définition S5 */}
        <section className="bg-blue-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Qu'est-ce que la norme S5 ?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-600 mb-4">
                La <strong>norme S5</strong> s'applique spécifiquement aux <strong>bottes de sécurité</strong>
                entièrement en polymère (PVC, PU, caoutchouc). Elle garantit une étanchéité totale
                combinée à une protection complète.
              </p>
              <p className="text-gray-600">
                Contrairement aux chaussures S3 qui résistent à l'eau, les bottes S5 sont
                totalement imperméables et peuvent être immergées.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">La norme S5 inclut :</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span> Coque de protection 200 Joules
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span> Semelle anti-perforation (P)
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span> Étanchéité totale
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span> Antistatique
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span> Absorption énergie talon
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Comparaison S4/S5 */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Différence S4 vs S5</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Bottes S4</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> Coque protection 200J
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> Étanchéité totale
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> Antistatique
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-red-400">✗</span> <span className="text-gray-400">Pas d'anti-perforation</span>
                </li>
              </ul>
            </div>
            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
              <h3 className="text-xl font-bold text-blue-900 mb-4">Bottes S5 <span className="text-sm font-normal">(recommandé)</span></h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span> Coque protection 200J
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span> Étanchéité totale
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span> Antistatique
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span> <strong>Semelle anti-perforation</strong>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Secteurs */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Secteurs utilisant des bottes S5</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
              <span className="text-2xl mb-2 block">🥩</span>
              <h3 className="font-semibold text-gray-900">Agroalimentaire</h3>
              <p className="text-gray-500 text-sm">Abattoirs, conserveries</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
              <span className="text-2xl mb-2 block">🚜</span>
              <h3 className="font-semibold text-gray-900">Agriculture</h3>
              <p className="text-gray-500 text-sm">Élevage, travail des terres</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
              <span className="text-2xl mb-2 block">🏗️</span>
              <h3 className="font-semibold text-gray-900">BTP</h3>
              <p className="text-gray-500 text-sm">Travaux en tranchées</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
              <span className="text-2xl mb-2 block">🧹</span>
              <h3 className="font-semibold text-gray-900">Nettoyage</h3>
              <p className="text-gray-500 text-sm">Nettoyage industriel</p>
            </div>
          </div>
        </section>

        <section id="produits" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Nos bottes S5</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/bottes-securite"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Voir toutes nos bottes
            </Link>
          </div>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Guide complet bottes de sécurité S5</h2>
          <p>
            Les <strong>bottes de sécurité S5</strong> sont conçues pour les environnements où
            l'étanchéité est primordiale. Fabriquées en PVC, polyuréthane ou caoutchouc, elles
            offrent une imperméabilité totale tout en garantissant une protection complète
            (coque + anti-perforation).
          </p>
          <h3>Avantages des bottes S5</h3>
          <ul>
            <li><strong>Étanchéité totale</strong> : peuvent être immergées sans problème</li>
            <li><strong>Faciles à nettoyer</strong> : idéal pour l'agroalimentaire</li>
            <li><strong>Anti-perforation</strong> : protection contre les objets pointus</li>
            <li><strong>Durables</strong> : résistantes aux produits chimiques courants</li>
          </ul>
          <p>
            Choisissez des bottes S5 si vous travaillez dans un environnement humide avec
            des risques de perforation : travaux de terrassement, abattoirs, industries
            agroalimentaires, stations d'épuration...
          </p>
        </section>
      </div>
    </div>
  );
}
