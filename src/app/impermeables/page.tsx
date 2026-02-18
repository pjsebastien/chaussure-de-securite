import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { getImageUrl } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Chaussures de Sécurité Imperméables - Étanches S3 WR',
  description: 'Chaussures de sécurité imperméables et étanches : norme S3, membrane WR, Gore-Tex. Pieds au sec par tous temps. Idéales extérieur et chantiers.',
  keywords: 'chaussure de sécurité imperméable, chaussure étanche travail, chaussure sécurité s3 imperméable, gore tex sécurité',
};

const featuredProducts = products.slice(0, 8);

export default function ChaussuresImpermeables() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Chaussures Imperméables</li>
          </ol>
        </nav>

        <header className="relative rounded-2xl overflow-hidden mb-12">
          <div className="absolute inset-0">
            <Image
              src={getImageUrl('chantier')}
              alt="Chaussures imperméables"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-800/70" />
          </div>
          <div className="relative py-16 px-8 md:px-12">
            <div className="inline-flex items-center gap-2 bg-blue-500/30 backdrop-blur px-4 py-2 rounded-full mb-6">
              <span className="text-white font-medium">💧 Étanchéité garantie</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Chaussures de Sécurité<br />
              <span className="text-blue-300">Imperméables</span>
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mb-8">
              Gardez les pieds au sec par tous temps. Découvrez nos chaussures
              étanches avec membrane imperméable et cuir hydrofuge.
            </p>
          </div>
        </header>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-blue-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">💧</span>
            <h3 className="font-semibold text-gray-900">Membrane WR</h3>
            <p className="text-gray-600 text-sm">Imperméabilité totale</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">🌬️</span>
            <h3 className="font-semibold text-gray-900">Respirant</h3>
            <p className="text-gray-600 text-sm">Évacuation humidité</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">🛡️</span>
            <h3 className="font-semibold text-gray-900">Norme S3</h3>
            <p className="text-gray-600 text-sm">Protection complète</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-5 text-center">
            <span className="text-3xl mb-2 block">❄️</span>
            <h3 className="font-semibold text-gray-900">4 Saisons</h3>
            <p className="text-gray-600 text-sm">Usage toute l'année</p>
          </div>
        </section>

        <section className="bg-slate-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Technologies d'imperméabilité</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Cuir hydrofuge (WRU)</h3>
              <p className="text-gray-600 text-sm">Cuir traité pour résister à l'eau. Économique mais moins durable que les membranes.</p>
            </div>
            <div className="bg-white rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Membrane WR</h3>
              <p className="text-gray-600 text-sm">Membrane imperméable et respirante intégrée. Protection durable contre l'humidité.</p>
            </div>
            <div className="bg-white rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Gore-Tex®</h3>
              <p className="text-gray-600 text-sm">La référence en imperméabilité/respirabilité. Garantie de performance optimale.</p>
            </div>
          </div>
        </section>

        <section id="produits" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Nos chaussures imperméables</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Chaussures de sécurité imperméables : le guide</h2>
          <p>
            Les <strong>chaussures de sécurité imperméables</strong> sont essentielles pour travailler
            en extérieur par tous temps. La norme S3 inclut déjà une résistance à la pénétration
            et à l'absorption d'eau (WRU), mais certains modèles vont plus loin avec des membranes
            totalement étanches (WR).
          </p>
          <p>
            Pour les conditions les plus extrêmes, privilégiez les modèles avec membrane Gore-Tex
            ou équivalent qui garantissent une imperméabilité totale tout en laissant respirer le pied.
          </p>
        </section>
      </div>
    </div>
  );
}
