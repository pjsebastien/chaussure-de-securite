import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Mentions Légales',
  description: 'Mentions légales du site chaussures-de-securite.fr - Informations sur l\'éditeur, l\'hébergeur et les conditions d\'utilisation.',
};

export default function MentionsLegalesPage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li><Link href="/" className="hover:text-amber-600">Accueil</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Mentions légales</li>
          </ol>
        </nav>

        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Mentions Légales</h1>

          <div className="prose prose-gray max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Éditeur du site</h2>
              <p className="text-gray-600 mb-4">
                Le site www.chaussures-de-securite.fr est édité par :
              </p>
              <ul className="text-gray-600 space-y-1">
                <li><strong>Raison sociale :</strong> SécuriPro Distribution SAS</li>
                <li><strong>Forme juridique :</strong> SAS (Société par Actions Simplifiée)</li>
                <li><strong>Capital social :</strong> 50 000 euros</li>
                <li><strong>Siège social :</strong> 42 rue de l'Industrie, 69003 Lyon, France</li>
                <li><strong>SIRET :</strong> 847 523 169 00024</li>
                <li><strong>RCS :</strong> Lyon B 847 523 169</li>
                <li><strong>N° TVA intracommunautaire :</strong> FR 72 847523169</li>
                <li><strong>Téléphone :</strong> 01 85 43 67 92</li>
                <li><strong>Email :</strong> contact@chaussures-de-securite.fr</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Directeur de publication</h2>
              <p className="text-gray-600">
                Le directeur de la publication est M. Pierre Durand, en qualité de Président.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Hébergeur</h2>
              <p className="text-gray-600 mb-4">
                Le site est hébergé par :
              </p>
              <ul className="text-gray-600 space-y-1">
                <li><strong>Société :</strong> Vercel Inc.</li>
                <li><strong>Adresse :</strong> 340 S Lemon Ave #4133, Walnut, CA 91789, USA</li>
                <li><strong>Site web :</strong> vercel.com</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Propriété intellectuelle</h2>
              <p className="text-gray-600 mb-4">
                L'ensemble du contenu de ce site (textes, images, vidéos, logos, icônes) est protégé par le droit d'auteur et le droit des marques. Toute reproduction, représentation, modification ou exploitation non autorisée est interdite et pourra faire l'objet de poursuites.
              </p>
              <p className="text-gray-600">
                Les marques et logos des produits présentés sont la propriété de leurs détenteurs respectifs.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Données personnelles</h2>
              <p className="text-gray-600">
                Les informations recueillies sur ce site font l'objet d'un traitement informatique. Conformément au RGPD et à la loi Informatique et Libertés, vous disposez d'un droit d'accès, de rectification et de suppression de vos données. Pour en savoir plus, consultez notre{' '}
                <Link href="/confidentialite" className="text-amber-600 hover:text-amber-700">
                  politique de confidentialité
                </Link>.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Cookies</h2>
              <p className="text-gray-600">
                Ce site utilise des cookies pour améliorer l'expérience utilisateur. Pour en savoir plus sur notre utilisation des cookies, consultez notre{' '}
                <Link href="/cookies" className="text-amber-600 hover:text-amber-700">
                  politique de cookies
                </Link>.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Limitation de responsabilité</h2>
              <p className="text-gray-600">
                L'éditeur s'efforce de fournir des informations exactes et à jour mais ne peut garantir l'exactitude, la complétude ou l'actualité des informations diffusées. L'utilisateur reconnaît utiliser ces informations sous sa responsabilité exclusive.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Droit applicable</h2>
              <p className="text-gray-600">
                Les présentes mentions légales sont soumises au droit français. En cas de litige, les tribunaux français seront seuls compétents.
              </p>
            </section>
          </div>

          <p className="mt-12 text-sm text-gray-500">
            Dernière mise à jour : Février 2024
          </p>
        </div>
      </div>
    </div>
  );
}
