import { Metadata } from 'next';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export const metadata: Metadata = {
  title: 'Chaussures de Sécurité Élégantes - Style Ville et Habillé',
  description: 'Chaussures de sécurité élégantes et habillées pour femme et homme. Style ville, bureau, look professionnel. Protection discrète et raffinée.',
  keywords: 'chaussures sécurité femme habillée, chaussure de sécurité élégante, chaussure sécurité ville, chaussure travail habillée',
};

// Filtrer les produits style ville/élégant
const elegantProducts = products.filter(p =>
  p.style === 'Ville' ||
  p.name.toLowerCase().includes('ville') ||
  p.name.toLowerCase().includes('élégant')
).slice(0, 8);

// Fallback si pas assez de produits
const displayProducts = elegantProducts.length >= 4 ? elegantProducts : products.slice(0, 8);

export default function ElegantesPage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Élégantes</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-slate-700 to-gray-600 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-full mb-6">
            <span className="text-white font-medium">Style Professionnel</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Chaussures de Sécurité<br />
            <span className="text-amber-300">Élégantes</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            Alliez sécurité et style avec des chaussures professionnelles au look
            soigné. Parfaites pour le bureau, les rendez-vous clients ou la ville.
          </p>
        </header>

        <section className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-12">
          <h2 className="text-xl font-bold text-amber-900 mb-4">Style sans compromis sur la sécurité</h2>
          <p className="text-gray-700">
            Les chaussures de sécurité élégantes offrent une <strong>protection certifiée</strong> (norme S1, S1P ou S3)
            dans un design soigné qui s'intègre parfaitement en environnement professionnel.
            Idéales pour les métiers nécessitant une image soignée : commerciaux, techniciens,
            responsables de site, agents immobiliers...
          </p>
        </section>

        <section className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
            <span className="text-3xl mb-3 block">👔</span>
            <h3 className="font-bold text-gray-900 mb-2">Look professionnel</h3>
            <p className="text-gray-600 text-sm">
              Design sobre et élégant, compatible avec une tenue habillée
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
            <span className="text-3xl mb-3 block">🛡️</span>
            <h3 className="font-bold text-gray-900 mb-2">Protection discrète</h3>
            <p className="text-gray-600 text-sm">
              Coque de sécurité invisible, semelle anti-perforation intégrée
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
            <span className="text-3xl mb-3 block">☁️</span>
            <h3 className="font-bold text-gray-900 mb-2">Confort bureau</h3>
            <p className="text-gray-600 text-sm">
              Légèreté et souplesse pour les journées en intérieur
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Styles disponibles</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-bold text-gray-900 mb-3">Pour les femmes</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• <strong>Mocassins de sécurité</strong> : élégance classique</li>
                <li>• <strong>Derbies féminins</strong> : style et confort</li>
                <li>• <strong>Ballerines sécurisées</strong> : féminité préservée</li>
                <li>• <strong>Boots élégantes</strong> : polyvalence assurée</li>
              </ul>
              <Link href="/femme" className="inline-block mt-4 text-amber-600 hover:underline">
                Voir la collection femme →
              </Link>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-bold text-gray-900 mb-3">Pour les hommes</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• <strong>Derbies de sécurité</strong> : style business</li>
                <li>• <strong>Mocassins sécurisés</strong> : élégance décontractée</li>
                <li>• <strong>Bottines ville</strong> : look moderne</li>
                <li>• <strong>Sneakers élégantes</strong> : casual chic</li>
              </ul>
              <Link href="/homme" className="inline-block mt-4 text-amber-600 hover:underline">
                Voir la collection homme →
              </Link>
            </div>
          </div>
        </section>

        <section id="produits" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Notre sélection élégante</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {displayProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="bg-slate-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Pour quels métiers ?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Bureau / Tertiaire</h3>
              <ul className="text-gray-600 space-y-1 text-sm">
                <li>• Responsables de site</li>
                <li>• Chefs d'équipe</li>
                <li>• Techniciens itinérants</li>
                <li>• Agents immobiliers</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Commerce</h3>
              <ul className="text-gray-600 space-y-1 text-sm">
                <li>• Commerciaux</li>
                <li>• Responsables de magasin</li>
                <li>• Pharmaciens</li>
                <li>• Personnel hôtelier</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Industrie légère</h3>
              <ul className="text-gray-600 space-y-1 text-sm">
                <li>• Contrôleurs qualité</li>
                <li>• Visiteurs médicaux</li>
                <li>• Inspecteurs</li>
                <li>• Formateurs</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Chaussures de sécurité élégantes : guide complet</h2>
          <p>
            Les <strong>chaussures de sécurité élégantes</strong> répondent à un besoin croissant :
            disposer d'une protection normée tout en conservant une image professionnelle soignée.
            Fini le temps où sécurité rimait forcément avec esthétique industrielle.
          </p>
          <p>
            Les fabricants proposent désormais des <strong>chaussures de sécurité style ville</strong>
            qui ressemblent à des chaussures classiques : derbies, mocassins, bottines... avec une
            coque de protection et une semelle anti-perforation parfaitement intégrées et invisibles.
          </p>
          <p>
            Pour les femmes recherchant des <strong>chaussures de sécurité habillées</strong>,
            les marques comme Lemaitre ou Parade proposent des modèles spécialement conçus pour
            allier féminité et protection, avec des formes adaptées à la morphologie féminine.
          </p>
        </section>
      </div>
    </div>
  );
}
