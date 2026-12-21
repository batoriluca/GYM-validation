import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { SITE_NAME } from '@/lib/site'
import { PRIVACY } from '@/i18n/privacy'
import { SEO } from '@/i18n/seo'
import { isLanguage, languageAlternates, localizedPath, OG_LOCALES } from '@/i18n/routing'

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isLanguage(params.lang)) return {}
  const lang = params.lang
  const title = PRIVACY[lang].title
  const description = SEO[lang].privacyDescription
  const url = localizedPath(lang, '/privacy')

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: languageAlternates('/privacy'),
    },
    openGraph: {
      type: 'website',
      url,
      siteName: SITE_NAME,
      title: `${title} · ${SITE_NAME}`,
      description,
      locale: OG_LOCALES[lang],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} · ${SITE_NAME}`,
      description,
    },
  }
}

export default function PrivacyLayout({ children }: { children: ReactNode }) {
  return children
}
