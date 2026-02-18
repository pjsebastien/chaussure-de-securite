import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Mapping des anciennes URLs vers les nouvelles
const redirectMap: Record<string, string> = {
  // Pages lexique avec paramètres
  '/lexique.php?mot=203&from=20': '/lexique/tissu-hydrofuge',
  '/lexique.php?mot=301&from=30': '/lexique/nubuck',
  '/lexique.php?mot=263': '/lexique/fibre-cellulosique',
  '/lexique.php?mot=10&from=10': '/lexique/deperlant-def',

  // Anciennes définitions
  '/definition-dzoperlant-68.htm': '/lexique/deperlant',

  // Anciennes catégories avec underscore
  '/bottes_et_rangers_pompier_et_incendie-500.htm': '/bottes-rangers-pompier-incendie',
};

// Mapping des paramètres de recherche
const searchRedirects: Record<string, string> = {
  'f_fermeture=69': '/sandales-securite',
  'f_norme=243&f_thematique2=880': '/chaussures-elagage-bucheron',
  'f_norme=243&f_souscategorie=873': '/bottes-rangers-pompier-incendie',
};

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const fullPath = pathname + search;

  // Vérifier les redirections exactes
  if (redirectMap[fullPath]) {
    return NextResponse.redirect(new URL(redirectMap[fullPath], request.url), 301);
  }

  // Vérifier les redirections de la page lexique
  if (pathname === '/lexique.php') {
    const mot = request.nextUrl.searchParams.get('mot');
    if (mot) {
      // Rediriger vers la page lexique avec le bon slug
      const lexiqueMapping: Record<string, string> = {
        '203': 'tissu-hydrofuge',
        '301': 'nubuck',
        '263': 'fibre-cellulosique',
        '10': 'deperlant-def',
      };
      const slug = lexiqueMapping[mot];
      if (slug) {
        return NextResponse.redirect(new URL(`/lexique/${slug}`, request.url), 301);
      }
    }
    return NextResponse.redirect(new URL('/lexique', request.url), 301);
  }

  // Vérifier les redirections de recherche
  if (pathname === '/recherche.php') {
    for (const [params, destination] of Object.entries(searchRedirects)) {
      if (search.includes(params)) {
        return NextResponse.redirect(new URL(destination, request.url), 301);
      }
    }
    return NextResponse.redirect(new URL('/recherche', request.url), 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/lexique.php',
    '/recherche.php',
    '/definition-:path*.htm',
    '/bottes_et_rangers_pompier_et_incendie-500.htm',
  ],
};
