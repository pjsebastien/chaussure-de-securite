import { Metadata } from 'next';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export const metadata: Metadata = {
  title: 'Chaussures de Sécurité Basses - Légères et Confortables S1P S3',
  description: 'Chaussures de sécurité basses : légèreté, confort et style. Idéales industrie, logistique. Baskets S1P et S3. U-Power, Puma, Diadora. Livraison gratuite.',
  keywords: 'chaussures de sécurité basses, chaussure basse sécurité, basket sécurité basse',
};

const featuredProducts = products.slice(0, 8);

const benefits = [
  { icon: '🪶', title: 'Légèreté', description: 'Plus légères que les modèles montants' },
  { icon: '🌡️', title: 'Respirabilité', description: 'Meilleure aération du pied' },
  { icon: '⚡', title: 'Agilité', description: 'Liberté de mouvement maximale' },
  { icon: '👟', title: 'Style', description: 'Look moderne type basket' },
];

export default function ChaussuresBasses() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Chaussures de Sécurité Basses</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-indigo-600 to-purple-500 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Chaussures de Sécurité<br />
            <span className="text-indigo-200">Basses</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            Légèreté, confort et style. Les chaussures basses combinent protection
            professionnelle et look moderne pour le travail au quotidien.
          </p>
          <Link
            href="#produits"
            className="inline-block bg-white text-indigo-600 hover:bg-indigo-50 font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            Voir les modèles basses
          </Link>
        </header>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-indigo-50 rounded-xl p-5 text-center">
              <span className="text-3xl mb-3 block">{benefit.icon}</span>
              <h3 className="font-semibold text-gray-900 mb-1">{benefit.title}</h3>
              <p className="text-gray-600 text-sm">{benefit.description}</p>
            </div>
          ))}
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Pour quels métiers ?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Logistique & Entrepôt</h3>
              <p className="text-gray-600 text-sm">Idéales pour la manutention, préparation de commandes et travail en entrepôt climatisé.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Industrie légère</h3>
              <p className="text-gray-600 text-sm">Parfaites pour l'assemblage, contrôle qualité et travail sur ligne de production.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Tertiaire & Services</h3>
              <p className="text-gray-600 text-sm">Look discret pour techniciens, agents de maintenance et métiers avec contact client.</p>
            </div>
          </div>
        </section>

        <section id="produits" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Nos chaussures basses</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Chaussures de sécurité basses : légèreté et confort</h2>
          <p>
            Les <strong>chaussures de sécurité basses</strong> sont le choix privilégié pour les environnements
            de travail intérieurs et les sols stables. Plus légères et respirantes que les modèles montants,
            elles offrent une excellente liberté de mouvement tout en assurant la protection normée.
          </p>
          <p>
            Disponibles en normes S1, S1P et S3, les chaussures basses conviennent à la majorité des métiers
            ne nécessitant pas de protection spécifique de la cheville : logistique, industrie, maintenance,
            services techniques...
          </p>
        </section>
      </div>
    </div>
  );
}
