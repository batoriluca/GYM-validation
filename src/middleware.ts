import { NextResponse, type NextRequest } from 'next/server'
import { DEFAULT_LANGUAGE, LANG_COOKIE, PREFIXED_LANGUAGES, isLanguage } from '@/i18n/routing'

// Paths whose first segment is served as-is (not part of the localized site).
const PASSTHROUGH = new Set(['_next', 'api', 'carousel', 'story', 'story-card'])
const HAS_EXTENSION = /\.[^/]+$/

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  const first = pathname.split('/')[1] ?? ''

  if (PASSTHROUGH.has(first) || HAS_EXTENSION.test(pathname)) {
    return NextResponse.next()
  }

  // /en/* is internal only: the public English URLs have no prefix.
  // Metadata image routes (opengraph-image) are requested by crawlers at
  // their internal path, so they are left alone.
  if (first === DEFAULT_LANGUAGE) {
    if (pathname.includes('opengraph-image')) return NextResponse.next()
    const url = req.nextUrl.clone()
    url.pathname = pathname.slice(DEFAULT_LANGUAGE.length + 1) || '/'
    return NextResponse.redirect(url, 308)
  }

  // /ro, /it, /de … are served directly.
  if ((PREFIXED_LANGUAGES as string[]).includes(first)) {
    return NextResponse.next()
  }

  // Unprefixed URL. A visitor who explicitly picked another language before
  // is sent to that language's URL; everyone else, crawlers included (they
  // send no cookies), gets the English page at this exact URL.
  const preferred = req.cookies.get(LANG_COOKIE)?.value
  if (isLanguage(preferred) && preferred !== DEFAULT_LANGUAGE) {
    const url = req.nextUrl.clone()
    url.pathname = pathname === '/' ? `/${preferred}` : `/${preferred}${pathname}`
    return NextResponse.redirect(url, 307)
  }

  const url = req.nextUrl.clone()
  url.pathname = `/${DEFAULT_LANGUAGE}${pathname === '/' ? '' : pathname}`
  return NextResponse.rewrite(url)
}

export const config = {
  // Skip Next internals and the root metadata routes.
  matcher: ['/((?!_next/|robots\\.txt|sitemap\\.xml|favicon\\.ico).*)'],
}
