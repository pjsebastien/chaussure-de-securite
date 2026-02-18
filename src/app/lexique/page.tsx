import { Metadata } from 'next';
import Link from 'next/link';
import { getAllLexiqueEntries } from '@/data/lexique';

export const metadata: Metadata = {
  title: 'Lexique des Chaussures de Sécurité',
  description: 'Glossaire complet des termes techniques liés aux chaussures de sécurité, EPI et équipements de protection. Définitions de nubuck, hydrofuge, brodequin, ESD et plus.',
};

export default function LexiquePage() {
  const entries = getAllLexiqueEntries();

  // Grouper par catégorie
  const groupedEntries = entries.reduce((acc, entry) => {
    const category = entry.category || 'Autres';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(entry);
    return acc;
  }, {} as Record<string, typeof entries>);

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <nav className="mb-4 text-sm">
            <ol className="flex items-center gap-2 text-gray-500">
              <li>
                <Link href="/" className="hover:text-amber-600">
                  Accueil
                </Link>
              </li>
              <li>/</li>
              <li className="text-gray-900 font-medium">Lexique</li>
            </ol>
          </nav>

          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Lexique des Chaussures de Sécurité
          </h1>
          <p className="text-gray-600 max-w-3xl">
            Retrouvez les définitions de tous les termes techniques liés aux
            chaussures de sécurité et aux équipements de protection individuelle (EPI).
          </p>
        </div>

        {/* Index alphabétique */}
        <div className="mb-12">
          <div className="flex flex-wrap gap-2">
            {Object.keys(groupedEntries)
              .sort()
              .map((category) => (
                <a
                  key={category}
                  href={`#${category.toLowerCase().replace(/\s+/g, '-')}`}
                  className="px-4 py-2 bg-amber-50 text-amber-700 rounded-lg hover:bg-amber-100 transition-colors"
                >
                  {category}
                </a>
              ))}
          </div>
        </div>

        {/* Entries by category */}
        <div className="space-y-12">
          {Object.entries(groupedEntries)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([category, categoryEntries]) => (
              <section
                key={category}
                id={category.toLowerCase().replace(/\s+/g, '-')}
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-2 border-b border-gray-200">
                  {category}
                </h2>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {categoryEntries.map((entry) => (
                    <Link
                      key={entry.id}
                      href={`/lexique/${entry.slug}`}
                      className="block p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100"
                    >
                      <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-amber-600">
                        {entry.term}
                      </h3>
                      <p className="text-gray-600 text-sm line-clamp-3">
                        {entry.definition.slice(0, 150)}...
                      </p>
                      <span className="inline-flex items-center gap-1 mt-4 text-amber-600 text-sm font-medium">
                        Lire la définition
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
        </div>
      </div>
    </div>
  );
}
