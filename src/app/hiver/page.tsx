import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { getImageUrl } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Chaussures de Sécurité Hiver - Fourrées et Chaudes S3 CI',
  description: 'Chaussures de sécurité hiver fourrées et chaudes : isolation CI, doublure thermique. Protection contre le froid. Idéales chantiers et extérieur.',
  keywords: 'chaussure de sécurité hiver, chaussure sécurité fourrée, chaussure travail chaude, boots sécurité hiver',
};

const featuredProducts = products.slice(0, 8);

export default function ChaussuresHiver() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Chaussures Hiver</li>
          </ol>
        </nav>

        <header className="relative rounded-2xl overflow-hidden mb-12">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-800 to-blue-900" />
          <div className="relative py-16 px-8 md:px-12">
            <div className="inline-flex items-center gap-2 bg-blue-500/30 backdrop-blur px-4 py-2 rounded-full mb-6">
              <span className="text-white font-medium">❄️ Protection grand froid</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Chaussures de Sécurité<br />
              <span className="text-blue-300">Hiver</span>
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mb-8">
              Restez au chaud même par grand froid. Découvrez nos chaussures fourrées
              et isolantes pour affronter l'hiver en toute sécurité.
            </p>
          </div>
        </header>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-blue-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">❄️</span>
            <h3 className="font-semibold text-gray-900">Isolation CI</h3>
            <p className="text-gray-600 text-sm">Jusqu'à -20°C</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">🧤</span>
            <h3 className="font-semibold text-gray-900">Doublure fourrée</h3>
            <p className="text-gray-600 text-sm">Chaleur et confort</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">💧</span>
            <h3 className="font-semibold text-gray-900">Imperméable</h3>
            <p className="text-gray-600 text-sm">Neige et pluie</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">🏔️</span>
            <h3 className="font-semibold text-gray-900">Semelle adhérente</h3>
            <p className="text-gray-600 text-sm">Anti-glisse neige/verglas</p>
          </div>
        </section>

        <section className="bg-slate-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Comprendre la norme CI (Cold Insulation)</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-600 mb-4">
                La norme <strong>CI</strong> (Cold Insulation) garantit une isolation thermique
                de la semelle. Une chaussure CI assure que la température sous le pied ne descend
                pas en dessous de -17°C après 30 minutes de test à -20°C.
              </p>
              <p className="text-gray-600">
                Pour une protection optimale contre le froid, combinez CI avec une doublure
                thermique (Thinsulate, polaire...) et une membrane imperméable.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">À rechercher sur l'étiquette</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• <strong>S3 CI</strong> : protection S3 + isolation froid</li>
                <li>• <strong>S3 CI WR</strong> : + membrane imperméable</li>
                <li>• <strong>S3 CI HRO</strong> : + résistance chaleur semelle</li>
                <li>• <strong>Thinsulate™</strong> : isolation thermique légère</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="produits" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Nos chaussures hiver</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Chaussures de sécurité hiver : guide complet</h2>
          <p>
            Les <strong>chaussures de sécurité hiver</strong> sont conçues pour protéger vos pieds
            du froid tout en assurant la sécurité requise par votre métier. Elles combinent
            généralement une doublure thermique, une isolation CI de la semelle et une membrane
            imperméable.
          </p>
          <h3>Conseils pour choisir ses chaussures hiver</h3>
          <ul>
            <li>Privilégiez les modèles montants pour protéger les chevilles du froid</li>
            <li>Vérifiez la présence du marquage CI pour l'isolation thermique</li>
            <li>Optez pour une membrane WR pour une imperméabilité totale</li>
            <li>Choisissez une semelle crantée pour l'adhérence sur sol enneigé</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
