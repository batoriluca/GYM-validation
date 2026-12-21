import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import RolePage from './RolePage'
import { isLanguage, languageAlternates, localizedPath, OG_LOCALES } from '@/i18n/routing'
import { ROLES, ROLE_PAGE_UI, ROLE_SLUGS, isRoleSlug } from '@/i18n/roles'
import { SITE_NAME, SITE_URL } from '@/lib/site'

type Params = { lang: string; role: string }

// One static page per role and language (the language comes from the parent
// [lang] layout). Unknown roles are a 404.
export const dynamicParams = false

export function generateStaticParams(): { role: string }[] {
  return ROLE_SLUGS.map((role) => ({ role }))
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  if (!isLanguage(params.lang) || !isRoleSlug(params.role)) return {}
  const { metaTitle, metaDescription } = ROLES[params.lang][params.role]
  const path = `/for/${params.role}`
  const url = localizedPath(params.lang, path)

  return {
    // Absolute: the role titles already carry the brand name.
    title: { absolute: metaTitle },
    description: metaDescription,
    alternates: {
      canonical: url,
      languages: languageAlternates(path),
    },
    openGraph: {
      type: 'website',
      url,
      siteName: SITE_NAME,
      title: metaTitle,
      description: metaDescription,
      locale: OG_LOCALES[params.lang],
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDescription,
    },
  }
}

export default function Page({ params }: { params: Params }) {
  if (!isLanguage(params.lang) || !isRoleSlug(params.role)) notFound()
  const { lang, role } = params
  const copy = ROLES[lang][role]
  const faq = [...copy.faq, ...ROLE_PAGE_UI[lang].sharedFaq]
  const homeUrl = `${SITE_URL}${localizedPath(lang, '/')}`
  const pageUrl = `${SITE_URL}${localizedPath(lang, `/for/${role}`)}`

  // FAQ and breadcrumb rich results. The FAQ text is the same text shown on
  // the page, as search engines require.
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        inLanguage: lang,
        mainEntity: faq.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: SITE_NAME, item: homeUrl },
          { '@type': 'ListItem', position: 2, name: copy.label, item: pageUrl },
        ],
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <RolePage slug={role} />
    </>
  )
}
