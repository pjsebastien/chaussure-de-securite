import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Remboursement Chaussures de Sécurité - Employeur et Sécurité Sociale',
  description: 'Qui paie les chaussures de sécurité ? Remboursement par l\'employeur, sécurité sociale pour chaussures orthopédiques. Droits et obligations.',
  keywords: 'combien de chaussures de sécurité par an, remboursement chaussure sécurité employeur, chaussure sécurité sociale',
};

export default function RemboursementPage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Remboursement</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-green-600 to-teal-500 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Remboursement<br />
            <span className="text-green-100">Chaussures de Sécurité</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            Qui paie les chaussures de sécurité ? Employeur, sécurité sociale,
            aides... tout ce qu'il faut savoir sur le financement de vos EPI.
          </p>
        </header>

        <section className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-green-50 border border-green-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-green-900 mb-4">✓ À la charge de l'employeur</h2>
            <p className="text-gray-700 mb-4">
              Le Code du travail est clair : l'employeur doit fournir <strong>gratuitement</strong>
              les équipements de protection individuelle, y compris les chaussures de sécurité.
            </p>
            <ul className="text-gray-600 space-y-2">
              <li>• Fourniture initiale gratuite</li>
              <li>• Remplacement en cas d'usure</li>
              <li>• Entretien si nécessaire</li>
              <li>• Aucune participation du salarié</li>
            </ul>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">📅 Combien de paires par an ?</h2>
            <p className="text-gray-700 mb-4">
              La loi ne fixe pas de nombre minimum de paires. L'employeur doit remplacer
              les chaussures <strong>dès qu'elles sont usées</strong> ou ne protègent plus efficacement.
            </p>
            <p className="text-gray-600 text-sm">
              En pratique, pour un usage intensif quotidien, comptez :
            </p>
            <ul className="text-gray-600 space-y-1 mt-2">
              <li>• BTP / Chantier : 1 à 2 paires/an</li>
              <li>• Industrie : 1 paire/an en moyenne</li>
              <li>• Logistique : 1 à 2 paires/an</li>
            </ul>
          </div>
        </section>

        <section className="bg-blue-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Cas particulier : Sécurité Sociale</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Chaussures orthopédiques de sécurité</h3>
              <p className="text-gray-600 mb-4">
                Si vous avez besoin de chaussures de sécurité orthopédiques sur prescription
                médicale, une partie peut être prise en charge par la Sécurité Sociale.
              </p>
              <p className="text-gray-600">
                Le remboursement concerne les <strong>semelles orthopédiques</strong> ou les
                <strong> chaussures orthopédiques sur-mesure</strong>, pas les chaussures de
                sécurité standard.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Marche à suivre</h3>
              <ul className="text-gray-600 space-y-2">
                <li>1. Consultation chez un médecin</li>
                <li>2. Prescription pour chaussures/semelles orthopédiques</li>
                <li>3. Rdv chez un podologue agréé</li>
                <li>4. Envoi de la facture à la CPAM</li>
                <li>5. Complément possible par mutuelle</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-12">
          <h3 className="font-semibold text-amber-900 mb-3">⚠️ Attention aux pratiques abusives</h3>
          <p className="text-gray-700 mb-4">
            Certains employeurs tentent de faire participer les salariés au coût des chaussures
            de sécurité ou de déduire leur valeur du salaire. <strong>Ces pratiques sont illégales.</strong>
          </p>
          <p className="text-gray-600 text-sm">
            Si votre employeur refuse de fournir des chaussures ou vous demande une participation,
            contactez l'inspection du travail ou les représentants du personnel.
          </p>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Financement des chaussures de sécurité</h2>
          <p>
            La question du <strong>remboursement des chaussures de sécurité</strong> est simple
            sur le plan légal : c'est l'employeur qui doit assumer 100% du coût. Aucune
            participation ne peut être demandée au salarié, quelle que soit la forme.
          </p>
          <p>
            Pour les personnes ayant besoin de chaussures orthopédiques de sécurité, un
            parcours de soin spécifique permet d'obtenir une prise en charge partielle
            par la Sécurité Sociale, complétée éventuellement par la mutuelle.
          </p>
          <p>
            <Link href="/obligatoire" className="text-amber-600 hover:text-amber-700">
              Voir aussi : les obligations légales →
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
}
