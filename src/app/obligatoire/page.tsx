import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Chaussures de Sécurité Obligatoires - Code du Travail et Obligations',
  description: 'Les chaussures de sécurité sont-elles obligatoires ? Code du travail, obligations employeur, sanctions. Tout savoir sur la réglementation EPI.',
  keywords: 'port des chaussures de sécurité obligatoire, chaussure sécurité obligation, code du travail chaussure sécurité',
};

export default function ObligatoirePage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Obligation</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-red-600 to-rose-500 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Chaussures de Sécurité<br />
            <span className="text-red-100">Obligatoires ?</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            Ce que dit le Code du travail sur l'obligation de porter des chaussures
            de sécurité et les responsabilités de l'employeur.
          </p>
        </header>

        <section className="bg-red-50 border border-red-200 rounded-xl p-6 mb-12">
          <h2 className="text-xl font-bold text-red-900 mb-4">📋 Ce que dit la loi</h2>
          <p className="text-gray-700 mb-4">
            Le <strong>Code du travail (article R4323-91 à R4323-106)</strong> impose à l'employeur
            de fournir gratuitement les équipements de protection individuelle (EPI) lorsque les
            risques ne peuvent être suffisamment réduits par des mesures techniques ou organisationnelles.
          </p>
          <p className="text-gray-700">
            Les chaussures de sécurité font partie des EPI. Leur port devient obligatoire dès lors
            qu'un risque pour les pieds a été identifié dans le Document Unique d'Évaluation des
            Risques (DUER).
          </p>
        </section>

        <section className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Obligations de l'employeur</h2>
            <ul className="text-gray-600 space-y-3">
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">✓</span>
                <span><strong>Fournir</strong> gratuitement les chaussures adaptées</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">✓</span>
                <span><strong>Remplacer</strong> les chaussures usées ou défectueuses</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">✓</span>
                <span><strong>Former</strong> les salariés à l'utilisation des EPI</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">✓</span>
                <span><strong>Veiller</strong> au port effectif des EPI</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">✓</span>
                <span><strong>Consulter</strong> le CSE sur le choix des EPI</span>
              </li>
            </ul>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Obligations du salarié</h2>
            <ul className="text-gray-600 space-y-3">
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">→</span>
                <span><strong>Porter</strong> les EPI fournis</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">→</span>
                <span><strong>Respecter</strong> les consignes d'utilisation</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">→</span>
                <span><strong>Signaler</strong> tout défaut ou usure</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">→</span>
                <span><strong>Entretenir</strong> correctement les équipements</span>
              </li>
            </ul>
          </div>
        </section>

        <section className="bg-amber-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Secteurs concernés</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">BTP / Construction</h3>
              <p className="text-gray-600 text-sm">Obligation quasi-systématique sur tous les chantiers</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Industrie</h3>
              <p className="text-gray-600 text-sm">Zones de production, maintenance, logistique</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Logistique</h3>
              <p className="text-gray-600 text-sm">Entrepôts avec manutention et engins</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Agroalimentaire</h3>
              <p className="text-gray-600 text-sm">Antidérapant obligatoire (SRC)</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Énergie / Électricité</h3>
              <p className="text-gray-600 text-sm">Chaussures isolantes ou ESD selon risques</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Travaux forestiers</h3>
              <p className="text-gray-600 text-sm">Anti-coupure obligatoire avec tronçonneuse</p>
            </div>
          </div>
        </section>

        <section className="bg-gray-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Questions fréquentes</h2>
          <div className="space-y-4">
            <details className="bg-white border border-gray-200 rounded-xl p-4 group">
              <summary className="font-semibold text-gray-900 cursor-pointer">
                Puis-je refuser de porter des chaussures de sécurité ?
              </summary>
              <p className="text-gray-600 mt-3">
                Non. Le refus de porter les EPI fournis constitue une faute pouvant
                entraîner des sanctions disciplinaires, y compris le licenciement
                pour faute grave en cas de récidive.
              </p>
            </details>
            <details className="bg-white border border-gray-200 rounded-xl p-4 group">
              <summary className="font-semibold text-gray-900 cursor-pointer">
                Qui paie les chaussures de sécurité ?
              </summary>
              <p className="text-gray-600 mt-3">
                L'employeur doit fournir gratuitement les chaussures de sécurité.
                Il ne peut pas demander de participation financière au salarié.
                <Link href="/remboursement" className="text-amber-600 hover:underline ml-1">
                  En savoir plus →
                </Link>
              </p>
            </details>
            <details className="bg-white border border-gray-200 rounded-xl p-4 group">
              <summary className="font-semibold text-gray-900 cursor-pointer">
                Combien de paires par an ?
              </summary>
              <p className="text-gray-600 mt-3">
                La loi ne fixe pas de nombre minimum. L'employeur doit remplacer
                les chaussures dès qu'elles sont usées ou ne remplissent plus leur
                fonction de protection. En pratique, 1 à 2 paires par an sont courantes.
              </p>
            </details>
          </div>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Chaussures de sécurité obligatoires : la réglementation</h2>
          <p>
            Le <strong>port des chaussures de sécurité obligatoire</strong> découle de l'obligation
            générale de sécurité qui pèse sur l'employeur (article L4121-1 du Code du travail).
            Dès qu'un risque pour les pieds est identifié, l'employeur doit fournir des chaussures
            de sécurité adaptées.
          </p>
          <p>
            En cas d'accident, si le salarié ne portait pas les chaussures fournies, sa
            responsabilité peut être engagée. À l'inverse, si l'employeur n'a pas fourni
            les EPI nécessaires, sa faute inexcusable peut être reconnue.
          </p>
        </section>
      </div>
    </div>
  );
}
