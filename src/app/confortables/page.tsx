import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { getImageUrl } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Chaussures de Sécurité Confortables - Confort Toute la Journée',
  description: 'Chaussures de sécurité confortables : semelles ergonomiques, amorti optimal. Idéales pour longues journées de travail. U-Power, Lemaitre, Puma. Livraison gratuite dès 100€.',
  keywords: 'chaussure de sécurité confortable, chaussure travail confortable, basket sécurité confortable',
};

const featuredProducts = products.slice(0, 8);

const comfortFeatures = [
  {
    icon: '🦶',
    title: 'Semelles Ergonomiques',
    description: 'Support de la voûte plantaire et amorti des chocs',
  },
  {
    icon: '☁️',
    title: 'Amorti Premium',
    description: 'Technologies avancées pour absorber les impacts',
  },
  {
    icon: '💨',
    title: 'Respirabilité',
    description: 'Circulation de l\'air pour garder les pieds au sec',
  },
  {
    icon: '⚖️',
    title: 'Légèreté',
    description: 'Poids optimisé pour réduire la fatigue',
  },
];

const comfortTechnologies = [
  {
    brand: 'U-Power',
    tech: 'Infinergy® by BASF',
    description: 'Technologie de retour d\'énergie issue du running, absorbant jusqu\'à 55% des chocs',
  },
  {
    brand: 'Puma',
    tech: 'evercushion® BA',
    description: 'Semelle intérieure ergonomique avec soutien de voûte plantaire',
  },
  {
    brand: 'Lemaitre',
    tech: 'FRESH\'IN',
    description: 'Système anti-transpiration et antibactérien pour pieds au sec',
  },
  {
    brand: 'Base Protection',
    tech: 'Fresh\'n Flex',
    description: 'Combinaison légèreté et flexibilité pour une marche naturelle',
  },
];

export default function ChaussuresConfortables() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Chaussures de Sécurité Confortables</li>
          </ol>
        </nav>

        {/* Hero */}
        <header className="relative rounded-2xl overflow-hidden mb-12 bg-gradient-to-r from-emerald-600 to-teal-500">
          <div className="relative py-16 px-8 md:py-20 md:px-12">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-full mb-6">
              <span className="text-2xl">☁️</span>
              <span className="text-white font-medium">Confort Premium</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Chaussures de Sécurité<br />
              <span className="text-emerald-100">Confortables</span>
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mb-8">
              Le confort n'est plus un luxe. Découvrez nos chaussures de sécurité
              conçues pour vous accompagner confortablement toute la journée.
            </p>
            <Link
              href="#produits"
              className="inline-block bg-white text-emerald-600 hover:bg-emerald-50 font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Voir les modèles confortables
            </Link>
          </div>
        </header>

        {/* Comfort Features */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {comfortFeatures.map((feature, index) => (
            <div key={index} className="bg-emerald-50 rounded-xl p-5 text-center">
              <span className="text-3xl mb-3 block">{feature.icon}</span>
              <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </section>

        {/* Technologies */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Les technologies de confort des grandes marques
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {comfortTechnologies.map((tech, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium">
                    {tech.brand}
                  </span>
                  <h3 className="font-semibold text-gray-900">{tech.tech}</h3>
                </div>
                <p className="text-gray-600">{tech.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Products */}
        <section id="produits" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Nos chaussures de sécurité les plus confortables
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Tips */}
        <section className="bg-emerald-50 rounded-2xl p-8 mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Conseils pour un confort optimal
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Choisir la bonne pointure
              </h3>
              <p className="text-gray-600 mb-4">
                Mesurez vos pieds en fin de journée (ils gonflent légèrement). Prévoyez
                une marge de 1cm devant les orteils. N'hésitez pas à prendre une demi-pointure
                au-dessus si vous hésitez.
              </p>

              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Semelles intérieures
              </h3>
              <p className="text-gray-600">
                Les semelles d'origine sont généralement de bonne qualité, mais vous pouvez
                les remplacer par des semelles orthopédiques si vous avez des besoins spécifiques.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Temps de rodage
              </h3>
              <p className="text-gray-600 mb-4">
                Même les chaussures les plus confortables nécessitent quelques jours de rodage.
                Portez-les progressivement les premiers jours pour les assouplir.
              </p>

              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Chaussettes adaptées
              </h3>
              <p className="text-gray-600">
                Investissez dans des chaussettes techniques de travail. Elles améliorent
                significativement le confort et la gestion de l'humidité.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Questions fréquentes</h2>
          <div className="space-y-4">
            <details className="bg-white border border-gray-200 rounded-xl p-4 group">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                Pourquoi mes chaussures de sécurité sont-elles inconfortables ?
                <span className="text-emerald-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-gray-600 mt-3">
                Plusieurs causes possibles : mauvaise pointure, modèle non adapté à votre morphologie,
                temps de rodage insuffisant, ou tout simplement un modèle d'entrée de gamme. Investir
                dans des chaussures de qualité fait une vraie différence sur le confort.
              </p>
            </details>
            <details className="bg-white border border-gray-200 rounded-xl p-4 group">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                Quelle est la marque la plus confortable ?
                <span className="text-emerald-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-gray-600 mt-3">
                U-Power avec sa technologie Infinergy est souvent citée comme référence. Puma Safety
                et Base Protection sont également excellentes. Le plus important est de choisir
                un modèle adapté à votre pied et votre activité.
              </p>
            </details>
            <details className="bg-white border border-gray-200 rounded-xl p-4 group">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                Peut-on mettre des semelles orthopédiques ?
                <span className="text-emerald-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-gray-600 mt-3">
                Oui, la plupart des chaussures de sécurité acceptent des semelles orthopédiques.
                Vérifiez que le volume intérieur est suffisant. Certaines marques comme Lemaitre
                proposent des modèles spécialement conçus pour les semelles orthopédiques.
              </p>
            </details>
          </div>
        </section>

        {/* SEO Content */}
        <section className="prose prose-gray max-w-none">
          <h2>Guide des chaussures de sécurité confortables</h2>
          <p>
            Le confort des <strong>chaussures de sécurité</strong> a considérablement évolué ces dernières
            années. Les fabricants investissent massivement dans la R&D pour proposer des modèles
            qui rivalisent avec les chaussures de sport en termes de confort.
          </p>
          <h3>Les critères d'une chaussure de sécurité confortable</h3>
          <ul>
            <li><strong>Amorti de qualité</strong> : semelle intermédiaire en EVA ou PU avec technologies d'absorption des chocs</li>
            <li><strong>Semelle ergonomique</strong> : support de la voûte plantaire et répartition des points de pression</li>
            <li><strong>Respirabilité</strong> : matériaux permettant l'évacuation de l'humidité</li>
            <li><strong>Poids optimisé</strong> : chaussures légères pour réduire la fatigue</li>
            <li><strong>Flexibilité</strong> : semelle souple pour une marche naturelle</li>
          </ul>
          <p>
            Les <strong>chaussures de sécurité confortables</strong> sont particulièrement recommandées
            si vous passez de longues heures debout ou si vous marchez beaucoup. L'investissement
            dans un modèle de qualité se ressent immédiatement sur votre bien-être au travail.
          </p>
        </section>
      </div>
    </div>
  );
}
