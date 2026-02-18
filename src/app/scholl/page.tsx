import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Chaussures Scholl Remboursées par la Sécurité Sociale',
  description: 'Les chaussures Scholl peuvent-elles être remboursées par la sécurité sociale ? Conditions, démarches et alternatives pour le remboursement.',
  keywords: 'chaussures scholl rembourse par la sécurité sociale, scholl remboursement, chaussure orthopédique remboursée',
};

export default function SchollPage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Chaussures Scholl</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-purple-600 to-violet-500 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Chaussures Scholl et<br />
            <span className="text-purple-200">Sécurité Sociale</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            Les chaussures Scholl sont-elles remboursées ? Conditions,
            démarches et alternatives pour obtenir une prise en charge.
          </p>
        </header>

        <section className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-12">
          <h2 className="text-xl font-bold text-amber-900 mb-4">⚠️ Important à savoir</h2>
          <p className="text-gray-700 mb-4">
            Les <strong>chaussures Scholl standard</strong> (achetées en pharmacie ou en magasin)
            ne sont généralement <strong>pas remboursées</strong> par la Sécurité Sociale.
          </p>
          <p className="text-gray-700">
            Le remboursement concerne uniquement les <strong>chaussures orthopédiques sur-mesure</strong>
            ou les <strong>semelles orthopédiques</strong> prescrites par un médecin et réalisées
            par un podologue agréé.
          </p>
        </section>

        <section className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">❌ Non remboursé</h2>
            <ul className="text-gray-600 space-y-2">
              <li>• Chaussures Scholl "confort" classiques</li>
              <li>• Sabots Scholl standard</li>
              <li>• Produits achetés sans prescription</li>
              <li>• Semelles Scholl vendues en pharmacie</li>
            </ul>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-green-900 mb-4">✓ Peut être remboursé</h2>
            <ul className="text-gray-600 space-y-2">
              <li>• Chaussures orthopédiques sur-mesure</li>
              <li>• Semelles orthopédiques sur prescription</li>
              <li>• Appareillage pour pathologies spécifiques</li>
              <li>• Chaussures thérapeutiques (CHUT/CHUP)</li>
            </ul>
          </div>
        </section>

        <section className="bg-purple-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Comment obtenir un remboursement ?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Pour des semelles orthopédiques</h3>
              <ol className="text-gray-600 space-y-2">
                <li><strong>1.</strong> Consultation médicin (généraliste ou spécialiste)</li>
                <li><strong>2.</strong> Prescription médicale pour semelles orthopédiques</li>
                <li><strong>3.</strong> RDV chez un podologue agréé</li>
                <li><strong>4.</strong> Fabrication des semelles sur-mesure</li>
                <li><strong>5.</strong> Envoi de la facture à la CPAM</li>
              </ol>
              <p className="text-gray-500 text-sm mt-3">
                Remboursement : environ 28€ la paire (base Sécu), complété par la mutuelle
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Pour des chaussures orthopédiques</h3>
              <ol className="text-gray-600 space-y-2">
                <li><strong>1.</strong> Consultation chez un médecin spécialiste</li>
                <li><strong>2.</strong> Prescription pour chaussures orthopédiques</li>
                <li><strong>3.</strong> Demande d'entente préalable à la CPAM</li>
                <li><strong>4.</strong> Accord de la CPAM</li>
                <li><strong>5.</strong> Fabrication par un podo-orthésiste agréé</li>
              </ol>
              <p className="text-gray-500 text-sm mt-3">
                Remboursement variable selon le type de chaussure et la pathologie
              </p>
            </div>
          </div>
        </section>

        <section className="bg-gray-50 rounded-xl p-6 mb-12">
          <h3 className="font-semibold text-gray-900 mb-4">🔗 Liens utiles</h3>
          <ul className="text-gray-600 space-y-2">
            <li>
              <Link href="/orthopediques" className="text-purple-600 hover:underline">
                Nos chaussures de sécurité compatibles orthèses →
              </Link>
            </li>
            <li>
              <Link href="/semelles" className="text-purple-600 hover:underline">
                Guide des semelles pour chaussures de sécurité →
              </Link>
            </li>
            <li>
              <Link href="/remboursement" className="text-purple-600 hover:underline">
                Remboursement des chaussures de sécurité par l'employeur →
              </Link>
            </li>
          </ul>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Chaussures Scholl et remboursement</h2>
          <p>
            La question du <strong>remboursement des chaussures Scholl par la Sécurité Sociale</strong>
            revient souvent. En réalité, la marque Scholl propose principalement des chaussures
            de confort, non considérées comme des dispositifs médicaux remboursables.
          </p>
          <p>
            Pour bénéficier d'un remboursement, vous devez passer par le circuit des
            <strong> chaussures orthopédiques</strong> sur prescription médicale, fabriquées
            par un professionnel agréé (podo-orthésiste). Ces chaussures sont alors considérées
            comme des dispositifs médicaux et peuvent être prises en charge.
          </p>
          <p>
            Si vous avez besoin de chaussures de sécurité adaptées à des problèmes de pieds,
            consultez notre page sur les <Link href="/orthopediques">chaussures orthopédiques de sécurité</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
