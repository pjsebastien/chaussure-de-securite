import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { getImageUrl } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Blog Chaussures de Sécurité - Conseils & Actualités',
  description: 'Découvrez nos conseils pour choisir vos chaussures de sécurité, les dernières tendances EPI et les actualités du secteur.',
};

const articles = [
  {
    id: 1,
    title: 'Comment choisir ses chaussures de sécurité S3 pour le BTP ?',
    excerpt: 'Guide complet pour sélectionner les meilleures chaussures S3 adaptées aux métiers du bâtiment et des travaux publics.',
    category: 'Guide',
    date: '15 février 2024',
    image: 'btp-chantier',
    href: '/normes/btp',
  },
  {
    id: 2,
    title: 'Comprendre les normes S1, S2, S3 : le tableau comparatif',
    excerpt: 'Toutes les différences entre les normes de chaussures de sécurité expliquées simplement avec un tableau récapitulatif.',
    category: 'Normes',
    date: '10 février 2024',
    image: 'normes-securite',
    href: '/normes/tableau-s1-s2-s3',
  },
  {
    id: 3,
    title: 'Chaussures de sécurité pour électricien : quelle protection ?',
    excerpt: 'Découvrez les spécificités des chaussures isolantes et les normes à respecter pour les travaux électriques.',
    category: 'Métiers',
    date: '5 février 2024',
    image: 'electricien',
    href: '/normes/electricien',
  },
  {
    id: 4,
    title: 'Entretenir ses chaussures de sécurité : nos conseils',
    excerpt: 'Prolongez la durée de vie de vos EPI avec ces conseils d\'entretien simples et efficaces.',
    category: 'Conseils',
    date: '28 janvier 2024',
    image: 'entretien',
    href: '/lexique',
  },
  {
    id: 5,
    title: 'Les baskets de sécurité : confort et protection au quotidien',
    excerpt: 'Pourquoi les baskets de sécurité sont devenues incontournables dans l\'industrie et la logistique.',
    category: 'Tendances',
    date: '20 janvier 2024',
    image: 'logistique',
    href: '/baskets-securite',
  },
  {
    id: 6,
    title: 'Norme EN ISO 20345:2022 : les nouveautés',
    excerpt: 'Tour d\'horizon des changements apportés par la nouvelle version de la norme européenne.',
    category: 'Normes',
    date: '15 janvier 2024',
    image: 'industrie',
    href: '/normes/iso-20345',
  },
];

export default function BlogPage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Blog</li>
          </ol>
        </nav>

        <header className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Blog Chaussures de Sécurité
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Retrouvez nos articles, conseils et actualités sur les chaussures de sécurité et les équipements de protection individuelle.
          </p>
        </header>

        {/* Featured article */}
        <section className="mb-12">
          <Link href={articles[0].href} className="group block">
            <div className="relative rounded-2xl overflow-hidden aspect-[21/9] bg-gray-100">
              <Image
                src={getImageUrl(articles[0].image)}
                alt={articles[0].title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <span className="inline-block px-3 py-1 bg-amber-500 text-white text-sm font-medium rounded-full mb-4">
                  {articles[0].category}
                </span>
                <h2 className="text-3xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                  {articles[0].title}
                </h2>
                <p className="text-gray-200 mb-2">{articles[0].excerpt}</p>
                <span className="text-gray-400 text-sm">{articles[0].date}</span>
              </div>
            </div>
          </Link>
        </section>

        {/* Articles grid */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Derniers Articles</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.slice(1).map((article) => (
              <Link key={article.id} href={article.href} className="group">
                <article className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                  <div className="relative aspect-video bg-gray-100">
                    <Image
                      src={getImageUrl(article.image)}
                      alt={article.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-2 py-1 bg-amber-100 text-amber-700 text-xs font-medium rounded">
                        {article.category}
                      </span>
                      <span className="text-gray-400 text-xs">{article.date}</span>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">{article.excerpt}</p>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>

        {/* Newsletter */}
        <section className="mt-16 bg-amber-50 p-8 rounded-2xl">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Restez informé
            </h2>
            <p className="text-gray-600 mb-6">
              Inscrivez-vous à notre newsletter pour recevoir nos derniers articles et conseils.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                S'inscrire
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
