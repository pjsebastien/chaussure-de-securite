import { Metadata } from 'next';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export const metadata: Metadata = {
  title: 'Chaussures de Sécurité Orthopédiques - Semelles Sur-Mesure',
  description: 'Chaussures de sécurité orthopédiques : compatibles semelles sur-mesure, volume adapté. Solutions pour pieds sensibles et pathologies. Conseils et modèles.',
  keywords: 'chaussure de sécurité orthopédique, chaussure sécurité semelle orthopédique, chaussure travail orthopédique',
};

const featuredProducts = products.slice(0, 8);

export default function ChaussuresOrthopediques() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Chaussures Orthopédiques</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-teal-600 to-cyan-500 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Chaussures de Sécurité<br />
            <span className="text-teal-100">Orthopédiques</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            Des solutions adaptées aux pieds sensibles et aux semelles sur-mesure.
            Protection professionnelle et confort orthopédique réunis.
          </p>
        </header>

        <section className="bg-teal-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Compatibilité semelles orthopédiques</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Ce qu'il faut vérifier</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• <strong>Volume intérieur</strong> : suffisant pour accueillir la semelle</li>
                <li>• <strong>Semelle amovible</strong> : pouvoir retirer la semelle d'origine</li>
                <li>• <strong>Chaussant large</strong> : certains modèles proposent des largeurs spéciales</li>
                <li>• <strong>Profondeur</strong> : éviter les frottements avec la coque</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Marques recommandées</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• <strong>Lemaitre</strong> : gamme "Semelle amovible"</li>
                <li>• <strong>Jallatte</strong> : modèles compatibles orthèses</li>
                <li>• <strong>Parade</strong> : chaussant large disponible</li>
                <li>• <strong>Uvex</strong> : système wideFit</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Pathologies et solutions</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Pieds plats</h3>
              <p className="text-gray-600 text-sm">Optez pour des modèles avec bon soutien de voûte plantaire ou compatibles avec orthèses de correction.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Hallux valgus</h3>
              <p className="text-gray-600 text-sm">Privilégiez les chaussants larges et les matières souples au niveau de l'avant-pied.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Diabète</h3>
              <p className="text-gray-600 text-sm">Chaussures sans coutures intérieures, volume important, matières douces pour éviter les blessures.</p>
            </div>
          </div>
        </section>

        <section id="produits" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Modèles compatibles orthèses</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Chaussures de sécurité et orthopédie</h2>
          <p>
            Porter des <strong>chaussures de sécurité orthopédiques</strong> ou compatibles avec des semelles
            sur-mesure est possible ! De nombreux fabricants proposent désormais des modèles conçus
            pour accueillir des orthèses plantaires tout en respectant les normes de protection.
          </p>
          <p>
            L'important est de choisir une chaussure avec suffisamment de volume intérieur et une
            semelle d'origine amovible. Votre podologue pourra ainsi créer une semelle orthopédique
            adaptée à votre chaussure de travail.
          </p>
        </section>
      </div>
    </div>
  );
}
