import { Metadata } from 'next';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export const metadata: Metadata = {
  title: 'Chaussures de Sécurité Montagne - Randonnée et Travaux Altitude',
  description: 'Chaussures de sécurité montagne : adhérence, imperméabilité, maintien cheville. Pour travaux en altitude, entretien sentiers, remontées mécaniques.',
  keywords: 'chaussure de sécurité montagne, chaussure travail montagne, chaussure randonnée sécurité, botte montagne travail',
};

const featuredProducts = products.slice(0, 8);

export default function ChaussuresMontagne() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Chaussures Montagne</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-slate-700 to-blue-800 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-500/30 backdrop-blur px-4 py-2 rounded-full mb-6">
            <span className="text-white font-medium">🏔️ Travail en altitude</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Chaussures de Sécurité<br />
            <span className="text-blue-300">Montagne</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            Pour les professionnels travaillant en montagne : entretien des pistes,
            remontées mécaniques, travaux forestiers en altitude.
          </p>
        </header>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-blue-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">🏔️</span>
            <h3 className="font-semibold text-gray-900">Adhérence</h3>
            <p className="text-gray-600 text-sm">Semelle Vibram ou équivalent</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">💧</span>
            <h3 className="font-semibold text-gray-900">Imperméabilité</h3>
            <p className="text-gray-600 text-sm">Membrane Gore-Tex</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">❄️</span>
            <h3 className="font-semibold text-gray-900">Isolation</h3>
            <p className="text-gray-600 text-sm">Protection grand froid</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">🦶</span>
            <h3 className="font-semibold text-gray-900">Maintien</h3>
            <p className="text-gray-600 text-sm">Cheville protégée</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Métiers concernés</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Remontées mécaniques</h3>
              <p className="text-gray-600 text-sm">Exploitation et maintenance des télésièges, téléphériques. Travail en altitude toute l'année.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Entretien sentiers</h3>
              <p className="text-gray-600 text-sm">Balisage, débroussaillage, construction de passerelles en milieu montagnard.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Travaux forestiers</h3>
              <p className="text-gray-600 text-sm">Exploitation forestière en pente, débardage, travaux sylvicoles en altitude.</p>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Critères de choix</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Semelle technique</h3>
              <p className="text-gray-600 mb-4">
                Recherchez des semelles type Vibram avec crampons profonds pour une
                adhérence maximale sur terrains escarpés, rochers et sols meubles.
              </p>
              <h3 className="font-semibold text-gray-900 mb-3">Construction montante</h3>
              <p className="text-gray-600">
                La tige haute est essentielle pour le maintien de la cheville sur
                terrains accidentés et la protection contre les torsions.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Recommandations</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• <strong>S3 WR CI HRO</strong> : la combinaison complète</li>
                <li>• <strong>Membrane Gore-Tex</strong> : imperméabilité garantie</li>
                <li>• <strong>Semelle Vibram</strong> : adhérence référence</li>
                <li>• <strong>Cramponnable</strong> : pour neige et glace</li>
                <li>• <strong>Tige cuir épais</strong> : durabilité et protection</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="produits" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Nos chaussures montagne</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Chaussures de sécurité montagne : guide complet</h2>
          <p>
            Les <strong>chaussures de sécurité montagne</strong> combinent les caractéristiques
            des chaussures de randonnée (adhérence, maintien, imperméabilité) avec les protections
            normées (coque, anti-perforation). Elles sont indispensables pour tous les métiers
            exercés en altitude.
          </p>
          <p>
            Privilégiez les modèles avec semelle Vibram ou équivalent pour une adhérence optimale,
            membrane Gore-Tex pour l'imperméabilité et isolation CI pour le travail par grand froid.
            Le maintien de la cheville est crucial : optez systématiquement pour des modèles montants.
          </p>
        </section>
      </div>
    </div>
  );
}
