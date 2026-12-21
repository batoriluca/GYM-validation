import { LANGUAGES, type Language } from './languages'

// URL scheme: English lives at the root (/, /privacy), every other language
// under its own prefix (/ro, /ro/privacy, /it, /de …). Internally the English
// pages are served from /en/* through a middleware rewrite, so /en/* itself is
// never a public URL.
export const DEFAULT_LANGUAGE: Language = 'en'
export const PREFIXED_LANGUAGES = LANGUAGES.filter((l) => l !== DEFAULT_LANGUAGE)

// Remembers the visitor's explicit language choice so a returning visitor who
// opens "/" lands on their language. Search engines send no cookies, so they
// always get the URL they asked for.
export const LANG_COOKIE = 'gym_lang'

export const OG_LOCALES: Record<Language, string> = {
  en: 'en_US',
  ro: 'ro_RO',
  it: 'it_IT',
  de: 'de_DE',
}

export function isLanguage(value: unknown): value is Language {
  return typeof value === 'string' && (LANGUAGES as string[]).includes(value)
}

/** Public path of `path` (a language-neutral path like "/" or "/privacy") in `lang`. */
export function localizedPath(lang: Language, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`
  if (lang === DEFAULT_LANGUAGE) return clean
  return clean === '/' ? `/${lang}` : `/${lang}${clean}`
}

/** Removes a leading language segment: "/ro/privacy" → "/privacy", "/ro" → "/". */
export function stripLanguage(pathname: string): string {
  const [, first, ...rest] = pathname.split('/')
  if (!isLanguage(first)) return pathname || '/'
  const remainder = `/${rest.join('/')}`
  return remainder === '/' ? '/' : remainder.replace(/\/$/, '')
}

/** hreflang map for a language-neutral path, including x-default. */
export function languageAlternates(path = '/'): Record<string, string> {
  const map: Record<string, string> = {}
  for (const lang of LANGUAGES) map[lang] = localizedPath(lang, path)
  map['x-default'] = localizedPath(DEFAULT_LANGUAGE, path)
  return map
}
