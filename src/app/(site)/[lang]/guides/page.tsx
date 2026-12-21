import type { Metadata } from 'next'
import GuidesIndex from './GuidesIndex'
import { isLanguage, languageAlternates, localizedPath, OG_LOCALES } from '@/i18n/routing'
import { GUIDES_UI } from '@/i18n/guides'
import { SITE_NAME } from '@/lib/site'

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isLanguage(params.lang)) return {}
  const ui = GUIDES_UI[params.lang]
  const url = localizedPath(params.lang, '/guides')
  const title = `${ui.indexMetaTitle} · ${SITE_NAME}`

  return {
    title: { absolute: title },
    description: ui.indexDescription,
    alternates: { canonical: url, languages: languageAlternates('/guides') },
    openGraph: {
      type: 'website',
      url,
      siteName: SITE_NAME,
      title,
      description: ui.indexDescription,
      locale: OG_LOCALES[params.lang],
    },
    twitter: { card: 'summary_large_image', title, description: ui.indexDescription },
  }
}

export default function Page() {
  return <GuidesIndex />
}
