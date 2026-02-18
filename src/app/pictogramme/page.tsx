import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Pictogramme Chaussure de Sécurité - Signalétique EPI Obligatoire',
  description: 'Pictogramme chaussure de sécurité obligatoire : signification, règles d\'affichage, normes. Téléchargez les pictogrammes EPI conformes.',
  keywords: 'pictogramme chaussure de sécurité, panneau chaussure sécurité obligatoire, signalétique epi, symbole sécurité pieds',
};

export default function PictogrammePage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Pictogramme</li>
          </ol>
        </nav>

        <header className="bg-gradient-to-r from-blue-700 to-blue-600 rounded-2xl py-16 px-8 md:px-12 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Pictogramme<br />
            <span className="text-blue-200">Chaussure de Sécurité</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            La signalétique EPI obligatoire : comprendre les pictogrammes,
            règles d'affichage et normes en vigueur.
          </p>
        </header>

        {/* Pictogramme principal */}
        <section className="mb-12">
          <div className="bg-white border-2 border-blue-500 rounded-2xl p-8 max-w-md mx-auto text-center">
            <div className="w-32 h-32 mx-auto mb-6 bg-blue-600 rounded-full flex items-center justify-center">
              <svg className="w-20 h-20 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2 21h20l-2-8H4l-2 8zm18.5-10H15l.5-2h3l2 2zm-11 0h-6l2-2h3l.5 2zM12 3L8 8h8l-4-5z"/>
              </svg>
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              Port des chaussures de sécurité obligatoire
            </h2>
            <p className="text-gray-600 text-sm">
              Pictogramme rond, fond bleu, symbole blanc
            </p>
          </div>
        </section>

        <section className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Règles d'affichage</h2>
            <ul className="text-gray-600 space-y-3">
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">→</span>
                <span>Afficher à l'entrée des zones où le port est obligatoire</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">→</span>
                <span>Hauteur visible : entre 1,50m et 2m du sol</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">→</span>
                <span>Taille adaptée à la distance de lecture</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">→</span>
                <span>Éclairage suffisant pour être visible</span>
              </li>
            </ul>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Norme applicable</h2>
            <p className="text-gray-600 mb-4">
              Les pictogrammes de sécurité doivent être conformes à la norme
              <strong> ISO 7010</strong> et au règlement européen sur la signalétique
              de sécurité.
            </p>
            <ul className="text-gray-600 space-y-2 text-sm">
              <li>• Forme ronde = obligation</li>
              <li>• Fond bleu (RAL 5005)</li>
              <li>• Symbole blanc</li>
              <li>• Bordure blanche</li>
            </ul>
          </div>
        </section>

        <section className="bg-blue-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Les différents pictogrammes EPI</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl p-4 text-center">
              <div className="w-16 h-16 mx-auto mb-3 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-2xl">👟</span>
              </div>
              <p className="text-sm text-gray-600">Chaussures de sécurité</p>
            </div>
            <div className="bg-white rounded-xl p-4 text-center">
              <div className="w-16 h-16 mx-auto mb-3 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-2xl">⛑️</span>
              </div>
              <p className="text-sm text-gray-600">Casque</p>
            </div>
            <div className="bg-white rounded-xl p-4 text-center">
              <div className="w-16 h-16 mx-auto mb-3 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-2xl">🧤</span>
              </div>
              <p className="text-sm text-gray-600">Gants</p>
            </div>
            <div className="bg-white rounded-xl p-4 text-center">
              <div className="w-16 h-16 mx-auto mb-3 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-2xl">👓</span>
              </div>
              <p className="text-sm text-gray-600">Lunettes</p>
            </div>
          </div>
        </section>

        <section className="prose prose-gray max-w-none">
          <h2>Signalétique chaussures de sécurité obligatoires</h2>
          <p>
            Le <strong>pictogramme chaussure de sécurité</strong> fait partie de la signalétique
            d'obligation définie par la norme ISO 7010. Il doit être affiché à l'entrée de toute
            zone où le port des chaussures de sécurité est obligatoire.
          </p>
          <p>
            Le panneau rond à fond bleu avec symbole blanc indique une obligation. Il se distingue
            des panneaux d'interdiction (ronds, fond blanc, cercle et barre rouges) et des panneaux
            d'avertissement (triangulaires, fond jaune).
          </p>
          <p>
            L'employeur a l'obligation d'afficher cette signalétique conformément au Code du travail
            et de veiller à ce qu'elle reste visible et en bon état.
          </p>
        </section>
      </div>
    </div>
  );
}
