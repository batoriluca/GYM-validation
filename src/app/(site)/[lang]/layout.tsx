import '@/app/globals.css'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Analytics } from '@vercel/analytics/next'
import { LanguageProvider } from '@/i18n/LanguageContext'
import { LANGUAGES, type Language } from '@/i18n/translations'
import { isLanguage, languageAlternates, localizedPath, OG_LOCALES } from '@/i18n/routing'
import { SEO } from '@/i18n/seo'
import GrainOverlay from '@/components/GrainOverlay'
import { SITE_URL, SITE_NAME, CONTACT_EMAIL, SOCIAL_PROFILES } from '@/lib/site'

type Params = { lang: string }

// One statically generated copy of the site per language. Any other first
// segment is a 404 (English is served from /en internally, see middleware).
export const dynamicParams = false

export function generateStaticParams(): Params[] {
  return LANGUAGES.map((lang) => ({ lang }))
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  if (!isLanguage(params.lang)) return {}
  const lang = params.lang
  const { title, description } = SEO[lang]
  const url = localizedPath(lang, '/')

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: `%s · ${SITE_NAME}`,
    },
    description,
    applicationName: SITE_NAME,
    alternates: {
      canonical: url,
      languages: languageAlternates('/'),
    },
    openGraph: {
      type: 'website',
      url,
      siteName: SITE_NAME,
      title,
      description,
      locale: OG_LOCALES[lang],
      alternateLocale: LANGUAGES.filter((l) => l !== lang).map((l) => OG_LOCALES[l]),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
    icons: {
      icon: '/logo.png',
    },
  }
}

function structuredData(lang: Language) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
        email: CONTACT_EMAIL,
        sameAs: SOCIAL_PROFILES,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: LANGUAGES,
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}${localizedPath(lang, '/')}#webpage`,
        url: `${SITE_URL}${localizedPath(lang, '/')}`,
        name: SEO[lang].title,
        description: SEO[lang].description,
        inLanguage: lang,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
    ],
  }
}

export default function SiteLayout({ children, params }: { children: React.ReactNode; params: Params }) {
  if (!isLanguage(params.lang)) notFound()
  const lang = params.lang

  return (
    <html lang={lang}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(lang)) }}
        />
        <GrainOverlay />
        <LanguageProvider lang={lang} routed>
          {children}
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}
