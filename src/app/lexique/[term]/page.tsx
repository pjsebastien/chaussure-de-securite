import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getLexiqueEntryBySlug, getAllLexiqueEntries } from '@/data/lexique';

interface PageProps {
  params: Promise<{ term: string }>;
}

export async function generateStaticParams() {
  const entries = getAllLexiqueEntries();
  return entries.map((entry) => ({
    term: entry.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { term } = await params;
  const entry = getLexiqueEntryBySlug(term);

  if (!entry) {
    return { title: 'Terme non trouvé' };
  }

  return {
    title: `${entry.term} - Définition`,
    description: entry.definition.slice(0, 160),
  };
}

export default async function LexiqueTermPage({ params }: PageProps) {
  const { term } = await params;
  const entry = getLexiqueEntryBySlug(term);

  if (!entry) {
    notFound();
  }

  const allEntries = getAllLexiqueEntries();
  const relatedEntries = entry.relatedTerms
    ? allEntries.filter((e) =>
        entry.relatedTerms?.some((rt) =>
          e.term.toLowerCase().includes(rt.toLowerCase())
        )
      )
    : [];

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li>
              <Link href="/" className="hover:text-amber-600">
                Accueil
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/lexique" className="hover:text-amber-600">
                Lexique
              </Link>
            </li>
            <li>/</li>
            <li className="text-gray-900 font-medium">{entry.term}</li>
          </ol>
        </nav>

        <div className="grid lg:grid-cols-4 gap-12">
          {/* Main content */}
          <article className="lg:col-span-3">
            <header className="mb-8">
              {entry.category && (
                <span className="inline-block px-3 py-1 bg-amber-100 text-amber-800 text-sm font-medium rounded-full mb-4">
                  {entry.category}
                </span>
              )}
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {entry.term}
              </h1>
            </header>

            <div className="prose max-w-none">
              {entry.definition.split('\n').map((line, index) => {
                // Headings
                if (line.startsWith('## ')) {
                  return (
                    <h2 key={index} className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                      {line.replace('## ', '')}
                    </h2>
                  );
                }
                if (line.startsWith('### ')) {
                  return (
                    <h3 key={index} className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                      {line.replace('### ', '')}
                    </h3>
                  );
                }

                // Lists
                if (line.startsWith('- **')) {
                  const match = line.match(/- \*\*(.+?)\*\*\s*:\s*(.+)/);
                  if (match) {
                    return (
                      <li key={index} className="mb-2">
                        <strong className="text-gray-900">{match[1]}</strong>: {match[2]}
                      </li>
                    );
                  }
                }
                if (line.startsWith('- ')) {
                  return (
                    <li key={index} className="text-gray-600 mb-1">
                      {line.replace('- ', '')}
                    </li>
                  );
                }

                // Numbered lists
                if (/^\d+\.\s/.test(line)) {
                  return (
                    <li key={index} className="text-gray-600 mb-1 list-decimal ml-4">
                      {line.replace(/^\d+\.\s/, '')}
                    </li>
                  );
                }

                // Tables
                if (line.startsWith('|')) {
                  // Simple table handling - skip for now
                  return null;
                }

                // Regular paragraphs
                if (line.trim()) {
                  // Handle bold text
                  const parts = line.split(/\*\*(.+?)\*\*/g);
                  return (
                    <p key={index} className="text-gray-600 mb-4 leading-relaxed">
                      {parts.map((part, i) =>
                        i % 2 === 1 ? (
                          <strong key={i} className="text-gray-900">
                            {part}
                          </strong>
                        ) : (
                          part
                        )
                      )}
                    </p>
                  );
                }

                return null;
              })}
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 space-y-8">
              {/* Related terms */}
              {relatedEntries.length > 0 && (
                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                  <h3 className="font-semibold text-gray-900 mb-4">
                    Termes associés
                  </h3>
                  <ul className="space-y-2">
                    {relatedEntries.slice(0, 5).map((related) => (
                      <li key={related.id}>
                        <Link
                          href={`/lexique/${related.slug}`}
                          className="text-amber-600 hover:text-amber-700"
                        >
                          {related.term}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Back to lexique */}
              <Link
                href="/lexique"
                className="flex items-center gap-2 text-gray-600 hover:text-amber-600"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Retour au lexique
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
