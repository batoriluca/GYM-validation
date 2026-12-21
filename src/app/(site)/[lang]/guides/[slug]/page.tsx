import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import GuideArticle from './GuideArticle'
import { isLanguage, languageAlternates, localizedPath, OG_LOCALES } from '@/i18n/routing'
import { GUIDES, GUIDES_UI, GUIDE_META, GUIDE_SLUGS, isGuideSlug } from '@/i18n/guides'
import { SITE_NAME, SITE_URL } from '@/lib/site'

type Params = { lang: string; slug: string }

export const dynamicParams = false

export function generateStaticParams(): { slug: string }[] {
  return GUIDE_SLUGS.map((slug) => ({ slug }))
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  if (!isLanguage(params.lang) || !isGuideSlug(params.slug)) return {}
  const guide = GUIDES[params.lang][params.slug]
  const meta = GUIDE_META[params.slug]
  const path = `/guides/${params.slug}`
  const url = localizedPath(params.lang, path)
  const title = `${guide.metaTitle} · ${SITE_NAME}`

  return {
    title: { absolute: title },
    description: guide.description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: 'article',
      url,
      siteName: SITE_NAME,
      title,
      description: guide.description,
      locale: OG_LOCALES[params.lang],
      publishedTime: meta.published,
      modifiedTime: meta.updated,
    },
    twitter: { card: 'summary_large_image', title, description: guide.description },
  }
}

export default function Page({ params }: { params: Params }) {
  if (!isLanguage(params.lang) || !isGuideSlug(params.slug)) notFound()
  const { lang, slug } = params
  const guide = GUIDES[lang][slug]
  const meta = GUIDE_META[slug]
  const homeUrl = `${SITE_URL}${localizedPath(lang, '/')}`
  const indexUrl = `${SITE_URL}${localizedPath(lang, '/guides')}`
  const pageUrl = `${SITE_URL}${localizedPath(lang, `/guides/${slug}`)}`

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: guide.title,
        description: guide.description,
        inLanguage: lang,
        datePublished: meta.published,
        dateModified: meta.updated,
        mainEntityOfPage: pageUrl,
        author: { '@id': `${SITE_URL}/#organization` },
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: SITE_NAME, item: homeUrl },
          { '@type': 'ListItem', position: 2, name: GUIDES_UI[lang].indexTitle, item: indexUrl },
          { '@type': 'ListItem', position: 3, name: guide.title, item: pageUrl },
        ],
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <GuideArticle slug={slug} />
    </>
  )
}
