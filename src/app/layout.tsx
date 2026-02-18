import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CookieBanner from '@/components/CookieBanner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Chaussures de Sécurité | Expert EPI & Chaussures de Travail',
    template: '%s | Chaussures-de-Sécurité.fr',
  },
  description:
    'Spécialiste des chaussures de sécurité et EPI. Large choix de baskets, bottes, sabots de sécurité aux normes S1, S2, S3. Livraison rapide, meilleurs prix.',
  keywords: [
    'chaussures de sécurité',
    'basket de sécurité',
    'chaussure de travail',
    'EPI',
    'norme S3',
    'chaussure BTP',
    'sabot sécurité',
  ],
  authors: [{ name: 'Chaussures-de-Sécurité.fr' }],
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://www.chaussures-de-securite.fr',
    siteName: 'Chaussures-de-Sécurité.fr',
    title: 'Chaussures de Sécurité | Expert EPI & Chaussures de Travail',
    description:
      'Spécialiste des chaussures de sécurité et EPI. Large choix de baskets, bottes, sabots de sécurité aux normes S1, S2, S3.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={`${inter.className} flex flex-col min-h-screen bg-gray-50`}>
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
