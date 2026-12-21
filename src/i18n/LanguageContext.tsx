'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { LANGUAGES, TRANSLATIONS, type Language, type TranslationShape } from './translations'
import { DEFAULT_LANGUAGE, LANG_COOKIE, localizedPath, stripLanguage } from './routing'

const STORAGE_KEY = 'gym_lang'
const ONE_YEAR = 60 * 60 * 24 * 365

type LanguageContextValue = {
  lang: Language
  setLang: (lang: Language) => void
  /** Public URL of a language-neutral path ("/", "/privacy") in the current language. */
  href: (path?: string) => string
  t: TranslationShape
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

type Props = {
  children: ReactNode
  /**
   * Language to render. On the public site it comes from the URL (/ro, /it …);
   * the internal carousel render route pins it to Italian.
   */
  lang?: Language
  /**
   * When true (the public site), switching language navigates to that
   * language's URL. When false (internal render routes), the choice is kept
   * in localStorage and swapped in place, as before.
   */
  routed?: boolean
}

export function LanguageProvider({ children, lang: pinned, routed = false }: Props) {
  const [lang, setLangState] = useState<Language>(pinned ?? DEFAULT_LANGUAGE)
  const router = useRouter()
  const pathname = usePathname()

  // The URL is the source of truth on the public site.
  useEffect(() => {
    if (pinned) setLangState(pinned)
  }, [pinned])

  // Internal render routes keep the old in-place, localStorage-backed choice.
  useEffect(() => {
    if (pinned || routed) return
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (LANGUAGES.includes(stored as Language)) {
      setLangState(stored as Language)
    }
  }, [pinned, routed])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = (next: Language) => {
    window.localStorage.setItem(STORAGE_KEY, next)
    if (!routed) {
      setLangState(next)
      return
    }
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=${ONE_YEAR}; samesite=lax`
    router.push(localizedPath(next, stripLanguage(pathname ?? '/')))
  }

  const href = (path = '/') => (routed ? localizedPath(lang, path) : path)

  return (
    <LanguageContext.Provider value={{ lang, setLang, href, t: TRANSLATIONS[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return ctx
}
