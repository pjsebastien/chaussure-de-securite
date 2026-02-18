'use client';

import Link from 'next/link';
import { useState } from 'react';

const megaMenuData = {
  parGenre: [
    { name: 'Homme', href: '/homme' },
    { name: 'Femme', href: '/femme' },
  ],
  parType: [
    { name: 'Montantes', href: '/montantes' },
    { name: 'Basses', href: '/basses' },
    { name: 'Légères', href: '/legeres' },
    { name: 'Sans lacets', href: '/sans-lacets' },
  ],
  parCaracteristique: [
    { name: 'Confortables', href: '/confortables' },
    { name: 'Respirantes', href: '/respirantes' },
    { name: 'Imperméables', href: '/impermeables' },
    { name: 'Hiver', href: '/hiver' },
    { name: 'ESD', href: '/esd' },
    { name: 'Sans métal', href: '/sans-metal' },
    { name: 'Orthopédiques', href: '/orthopediques' },
  ],
  parMetier: [
    { name: 'Cuisine', href: '/cuisine' },
    { name: 'Soudeur', href: '/soudeur' },
    { name: 'Agent sécurité', href: '/agent-securite' },
    { name: 'Bûcheron', href: '/bucheron' },
    { name: 'Montagne', href: '/montagne' },
  ],
  parStyle: [
    { name: 'Élégantes / Ville', href: '/elegantes' },
    { name: 'Sport / Running', href: '/sport' },
    { name: 'Noires', href: '/noir' },
    { name: 'Blanches', href: '/blanc' },
  ],
  categories: [
    { name: 'Chaussures Chantier', href: '/chaussures-securite-travail-chantier-c810' },
    { name: 'Baskets Sécurité', href: '/baskets-securite' },
    { name: 'Sabots Sécurité', href: '/sabots-securite-sabot-travail-c818' },
    { name: 'Bottes Sécurité', href: '/bottes-securite' },
    { name: 'Rangers', href: '/rangers-securite' },
  ],
};

const guidesMenu = [
  { name: 'Chaussures obligatoires ?', href: '/obligatoire' },
  { name: 'Remboursement', href: '/remboursement' },
  { name: 'Entretien & lavage', href: '/entretien' },
  { name: 'Mal aux pieds', href: '/mal-aux-pieds' },
  { name: 'Pictogrammes', href: '/pictogramme' },
  { name: 'Guide des tailles', href: '/guide-tailles' },
];

const achatMenu = [
  { name: 'Où acheter ?', href: '/ou-acheter' },
  { name: 'Pas cher', href: '/pas-cher' },
  { name: 'Haut de gamme', href: '/haut-de-gamme' },
  { name: 'Les meilleures', href: '/meilleure' },
  { name: 'Magasins', href: '/magasin' },
];

const navigation = [
  { name: 'Accueil', href: '/' },
  { name: 'Catégories', href: '/categories', hasMegaMenu: true },
  { name: 'Marques', href: '/marques' },
  { name: 'Guides', href: '#', hasDropdown: 'guides' },
  { name: 'Achat', href: '#', hasDropdown: 'achat' },
  { name: 'Normes', href: '/normes' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-amber-500 text-white text-sm py-2">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <span>Livraison gratuite dès 100EUR d'achat</span>
          <span>Service client : 01 85 43 67 92</span>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-amber-500 rounded-lg flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <span className="text-xl font-bold text-gray-900">Chaussures</span>
              <span className="text-xl font-bold text-amber-500">-de-Sécurité</span>
              <span className="block text-xs text-gray-500">.fr</span>
            </div>
          </Link>

          {/* Search bar */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Rechercher une chaussure, marque, norme..."
                className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-amber-500">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Cart */}
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-gray-600 hover:text-amber-500">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber-500 text-white text-xs rounded-full flex items-center justify-center">0</span>
            </button>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 py-4 border-t border-gray-100">
          {navigation.map((item) => (
            <div
              key={item.name}
              className="relative"
              onMouseEnter={() => (item.hasMegaMenu || item.hasDropdown) && setOpenDropdown(item.name)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href={item.href}
                className="text-gray-700 hover:text-amber-500 font-medium flex items-center gap-1"
              >
                {item.name}
                {(item.hasMegaMenu || item.hasDropdown) && (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </Link>

              {/* Mega Menu for Catégories */}
              {item.hasMegaMenu && openDropdown === item.name && (
                <div className="fixed md:absolute top-auto md:top-full left-4 right-4 md:left-0 md:right-auto md:w-[850px] lg:w-[950px] bg-white shadow-xl rounded-lg py-6 px-6 md:px-8 z-50 border border-gray-100 max-h-[80vh] overflow-y-auto">
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
                    {/* Par Genre */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wide">Par Genre</h4>
                      <ul className="space-y-2">
                        {megaMenuData.parGenre.map((link) => (
                          <li key={link.name}>
                            <Link href={link.href} className="text-gray-600 hover:text-amber-500 text-sm">
                              {link.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Par Type */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wide">Par Type</h4>
                      <ul className="space-y-2">
                        {megaMenuData.parType.map((link) => (
                          <li key={link.name}>
                            <Link href={link.href} className="text-gray-600 hover:text-amber-500 text-sm">
                              {link.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Par Caractéristique */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wide">Caractéristiques</h4>
                      <ul className="space-y-2">
                        {megaMenuData.parCaracteristique.map((link) => (
                          <li key={link.name}>
                            <Link href={link.href} className="text-gray-600 hover:text-amber-500 text-sm">
                              {link.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Par Métier */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wide">Par Métier</h4>
                      <ul className="space-y-2">
                        {megaMenuData.parMetier.map((link) => (
                          <li key={link.name}>
                            <Link href={link.href} className="text-gray-600 hover:text-amber-500 text-sm">
                              {link.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Par Style */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wide">Par Style</h4>
                      <ul className="space-y-2">
                        {megaMenuData.parStyle.map((link) => (
                          <li key={link.name}>
                            <Link href={link.href} className="text-gray-600 hover:text-amber-500 text-sm">
                              {link.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Catégories principales */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wide">Populaires</h4>
                      <ul className="space-y-2">
                        {megaMenuData.categories.map((link) => (
                          <li key={link.name}>
                            <Link href={link.href} className="text-gray-600 hover:text-amber-500 text-sm">
                              {link.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Accessoires row */}
                  <div className="mt-6 pt-4 border-t border-gray-100">
                    <div className="flex flex-wrap items-center gap-3 md:gap-6">
                      <span className="text-sm font-semibold text-gray-900">Accessoires :</span>
                      <Link href="/semelles" className="text-sm text-amber-600 hover:underline">Semelles</Link>
                      <Link href="/chaussettes" className="text-sm text-amber-600 hover:underline">Chaussettes</Link>
                      <Link href="/coques-securite" className="text-sm text-amber-600 hover:underline">Coques de protection</Link>
                    </div>
                  </div>
                </div>
              )}

              {/* Dropdown for Guides */}
              {item.hasDropdown === 'guides' && openDropdown === item.name && (
                <div className="absolute top-full left-0 w-56 bg-white shadow-lg rounded-lg py-2 z-50">
                  {guidesMenu.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="block px-4 py-2 text-gray-700 hover:bg-amber-50 hover:text-amber-500"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              )}

              {/* Dropdown for Achat */}
              {item.hasDropdown === 'achat' && openDropdown === item.name && (
                <div className="absolute top-full left-0 w-48 bg-white shadow-lg rounded-lg py-2 z-50">
                  {achatMenu.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="block px-4 py-2 text-gray-700 hover:bg-amber-50 hover:text-amber-500"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-2">
            <input
              type="text"
              placeholder="Rechercher..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>
          <nav className="px-4 py-2">
            <Link href="/" className="block py-3 text-gray-700 border-b border-gray-100 font-medium" onClick={() => setMobileMenuOpen(false)}>
              Accueil
            </Link>

            {/* Catégories section */}
            <div className="py-3 border-b border-gray-100">
              <p className="font-semibold text-gray-900 mb-2">Catégories</p>
              <div className="grid grid-cols-2 gap-2 pl-2">
                <Link href="/homme" className="text-sm text-gray-600 py-1" onClick={() => setMobileMenuOpen(false)}>Homme</Link>
                <Link href="/femme" className="text-sm text-gray-600 py-1" onClick={() => setMobileMenuOpen(false)}>Femme</Link>
                <Link href="/montantes" className="text-sm text-gray-600 py-1" onClick={() => setMobileMenuOpen(false)}>Montantes</Link>
                <Link href="/basses" className="text-sm text-gray-600 py-1" onClick={() => setMobileMenuOpen(false)}>Basses</Link>
                <Link href="/legeres" className="text-sm text-gray-600 py-1" onClick={() => setMobileMenuOpen(false)}>Légères</Link>
                <Link href="/confortables" className="text-sm text-gray-600 py-1" onClick={() => setMobileMenuOpen(false)}>Confortables</Link>
                <Link href="/respirantes" className="text-sm text-gray-600 py-1" onClick={() => setMobileMenuOpen(false)}>Respirantes</Link>
                <Link href="/impermeables" className="text-sm text-gray-600 py-1" onClick={() => setMobileMenuOpen(false)}>Imperméables</Link>
              </div>
            </div>

            {/* Métiers section */}
            <div className="py-3 border-b border-gray-100">
              <p className="font-semibold text-gray-900 mb-2">Par Métier</p>
              <div className="grid grid-cols-2 gap-2 pl-2">
                <Link href="/cuisine" className="text-sm text-gray-600 py-1" onClick={() => setMobileMenuOpen(false)}>Cuisine</Link>
                <Link href="/soudeur" className="text-sm text-gray-600 py-1" onClick={() => setMobileMenuOpen(false)}>Soudeur</Link>
                <Link href="/agent-securite" className="text-sm text-gray-600 py-1" onClick={() => setMobileMenuOpen(false)}>Agent sécurité</Link>
                <Link href="/bucheron" className="text-sm text-gray-600 py-1" onClick={() => setMobileMenuOpen(false)}>Bûcheron</Link>
              </div>
            </div>

            {/* Guides section */}
            <div className="py-3 border-b border-gray-100">
              <p className="font-semibold text-gray-900 mb-2">Guides</p>
              <div className="pl-2 space-y-1">
                {guidesMenu.map((link) => (
                  <Link key={link.name} href={link.href} className="block text-sm text-gray-600 py-1" onClick={() => setMobileMenuOpen(false)}>
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Other links */}
            <Link href="/marques" className="block py-3 text-gray-700 border-b border-gray-100 font-medium" onClick={() => setMobileMenuOpen(false)}>
              Marques
            </Link>
            <Link href="/normes" className="block py-3 text-gray-700 border-b border-gray-100 font-medium" onClick={() => setMobileMenuOpen(false)}>
              Normes
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
