import { Metadata } from 'next';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export const metadata: Metadata = {
  title: 'Chaussures de Sécurité Respirantes - Aérées pour l\'Été',
  description: 'Chaussures de sécurité respirantes et aérées : mesh, perforations, semelles ventilées. Idéales pour l\'été et environnements chauds. Pieds au frais.',
  keywords: 'chaussure de sécurité respirante, chaussure sécurité aérée, chaussure travail été, basket sécurité respirante',
};

const featuredProducts = products.slice(0, 8);

export default function ChaussuresRespirantes() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Chaussures Respirantes</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-cyan-500 to-blue-400 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-full mb-6">
            <span className="text-white font-medium">🌬️ Respirabilité maximale</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Chaussures de Sécurité<br />
            <span className="text-cyan-100">Respirantes</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            Gardez les pieds au frais même en été. Découvrez nos chaussures aérées
            et respirantes pour un confort optimal en environnement chaud.
          </p>
        </header>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-cyan-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">🌬️</span>
            <h3 className="font-semibold text-gray-900">Mesh technique</h3>
            <p className="text-gray-600 text-sm">Circulation d'air optimale</p>
          </div>
          <div className="bg-cyan-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">💨</span>
            <h3 className="font-semibold text-gray-900">Semelle ventilée</h3>
            <p className="text-gray-600 text-sm">Aération par le dessous</p>
          </div>
          <div className="bg-cyan-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">🦠</span>
            <h3 className="font-semibold text-gray-900">Antibactérien</h3>
            <p className="text-gray-600 text-sm">Limite les odeurs</p>
          </div>
          <div className="bg-cyan-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">☀️</span>
            <h3 className="font-semibold text-gray-900">Idéal été</h3>
            <p className="text-gray-600 text-sm">Confort par fortes chaleurs</p>
          </div>
        </section>

        <section className="bg-cyan-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Technologies de respirabilité</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Tige en mesh</h3>
              <p className="text-gray-600 mb-4">
                Les panneaux en mesh textile permettent une circulation d'air maximale.
                Attention : ces modèles ne sont pas imperméables (norme S1 ou S1P).
              </p>
              <h3 className="font-semibold text-gray-900 mb-3">Perforations latérales</h3>
              <p className="text-gray-600">
                Des micro-perforations dans le cuir ou le synthétique permettent
                d'aérer le pied tout en conservant une certaine résistance à l'eau.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Semelle Air System</h3>
              <p className="text-gray-600 mb-4">
                Certaines marques intègrent des canaux d'air dans la semelle pour
                ventiler le pied par le dessous à chaque pas.
              </p>
              <h3 className="font-semibold text-gray-900 mb-3">Doublure technique</h3>
              <p className="text-gray-600">
                Les doublures "Cool Max" ou équivalentes évacuent rapidement
                l'humidité pour garder le pied au sec.
              </p>
            </div>
          </div>
        </section>

        <section id="produits" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Nos chaussures respirantes</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Chaussures de sécurité respirantes pour l'été</h2>
          <p>
            Les <strong>chaussures de sécurité respirantes</strong> sont essentielles pour maintenir
            le confort en environnement chaud ou lors d'efforts physiques intenses. Une bonne
            circulation de l'air évite la transpiration excessive et les problèmes d'odeurs.
          </p>
          <p>
            Pour un maximum de respirabilité, privilégiez les modèles S1 ou S1P avec tige en mesh.
            Si vous avez besoin d'une certaine résistance à l'eau, optez pour des modèles avec
            perforations latérales et doublure technique évacuant l'humidité.
          </p>
        </section>
      </div>
    </div>
  );
}
