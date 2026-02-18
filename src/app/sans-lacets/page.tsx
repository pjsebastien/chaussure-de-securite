import { Metadata } from 'next';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export const metadata: Metadata = {
  title: 'Chaussures de Sécurité Sans Lacets - BOA, Scratch, Slip-on',
  description: 'Chaussures de sécurité sans lacets : système BOA, scratch, élastiques. Enfilage rapide, maintien optimal. Pratiques et sécurisées. Livraison gratuite dès 100€.',
  keywords: 'chaussures de sécurité sans lacets, chaussure sécurité scratch, chaussure sécurité boa, slip on sécurité',
};

const featuredProducts = products.slice(0, 8);

const systems = [
  {
    name: 'Système BOA®',
    description: 'Serrage par molette et câble. Ajustement précis et rapide. Libération instantanée.',
    pros: ['Ajustement micrométrique', 'Serrage uniforme', 'Utilisation à une main'],
  },
  {
    name: 'Fermeture Scratch/Velcro',
    description: 'Bandes auto-agrippantes pour un enfilage facile et un maintien sûr.',
    pros: ['Simple et rapide', 'Économique', 'Facile à remplacer'],
  },
  {
    name: 'Élastiques/Slip-on',
    description: 'Chaussures à enfiler avec élastiques de maintien intégrés.',
    pros: ['Ultra-rapide', 'Pas de pièces', 'Idéal vestiaires'],
  },
  {
    name: 'Zip latéral',
    description: 'Fermeture éclair sur le côté pour enfiler rapidement les modèles montants.',
    pros: ['Rapide pour montantes', 'Maintien solide', 'Pratique rangers'],
  },
];

export default function ChaussuresSansLacets() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Chaussures Sans Lacets</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-violet-600 to-fuchsia-500 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Chaussures de Sécurité<br />
            <span className="text-violet-200">Sans Lacets</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            Fini les lacets qui se défont ! Découvrez nos chaussures de sécurité
            avec système BOA, scratch ou slip-on pour un enfilage rapide et sécurisé.
          </p>
          <Link
            href="#produits"
            className="inline-block bg-white text-violet-600 hover:bg-violet-50 font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            Voir les modèles
          </Link>
        </header>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Les systèmes de fermeture</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {systems.map((system, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 text-lg mb-2">{system.name}</h3>
                <p className="text-gray-600 mb-4">{system.description}</p>
                <ul className="space-y-1">
                  {system.pros.map((pro, i) => (
                    <li key={i} className="text-sm text-violet-700 flex items-center gap-2">
                      <span className="text-violet-500">✓</span> {pro}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-violet-50 rounded-2xl p-8 mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Pourquoi choisir des chaussures sans lacets ?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Sécurité</h3>
              <p className="text-gray-600 mb-4">
                Les lacets défaits sont un risque de trébuchement. Les systèmes sans lacets
                éliminent ce danger et restent toujours bien ajustés.
              </p>
              <h3 className="font-semibold text-gray-900 mb-3">Hygiène</h3>
              <p className="text-gray-600">
                Idéal en agroalimentaire et santé où l'enfilage rapide et l'absence de lacets
                (difficiles à nettoyer) sont un avantage.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Praticité</h3>
              <p className="text-gray-600 mb-4">
                Enfilage en quelques secondes, parfait pour les vestiaires ou les changements
                fréquents de chaussures.
              </p>
              <h3 className="font-semibold text-gray-900 mb-3">Accessibilité</h3>
              <p className="text-gray-600">
                Les systèmes BOA et scratch peuvent être manipulés d'une seule main,
                idéal pour les personnes à mobilité réduite.
              </p>
            </div>
          </div>
        </section>

        <section id="produits" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Nos chaussures sans lacets</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Chaussures de sécurité sans lacets : praticité et sécurité</h2>
          <p>
            Les <strong>chaussures de sécurité sans lacets</strong> répondent à une demande croissante
            de praticité et de sécurité. Que ce soit avec le système BOA révolutionnaire, des fermetures
            scratch ou des modèles slip-on à élastiques, ces chaussures offrent un enfilage rapide
            tout en garantissant un maintien optimal.
          </p>
          <p>
            Le <strong>système BOA</strong> est particulièrement apprécié pour son ajustement micrométrique :
            une simple rotation de la molette permet de serrer ou desserrer la chaussure avec précision.
            C'est devenu la référence dans le milieu professionnel.
          </p>
        </section>
      </div>
    </div>
  );
}
