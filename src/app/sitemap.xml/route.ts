import { SITE_URL } from '@/lib/site'
import { LANGUAGES } from '@/i18n/translations'
import { languageAlternates, localizedPath } from '@/i18n/routing'
import { ROLE_SLUGS } from '@/i18n/roles'
import { GUIDE_SLUGS } from '@/i18n/guides'

// Hand-written sitemap: Next 14.0's sitemap.ts cannot emit the per-URL
// hreflang alternates (<xhtml:link>) that a multilingual site needs.
// Every page is listed once per language, each entry pointing at all its
// language versions plus x-default.
const PAGES: { path: string; changefreq: string; priority: string }[] = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  ...ROLE_SLUGS.map((slug) => ({ path: `/for/${slug}`, changefreq: 'monthly', priority: '0.8' })),
  { path: '/guides', changefreq: 'weekly', priority: '0.6' },
  ...GUIDE_SLUGS.map((slug) => ({ path: `/guides/${slug}`, changefreq: 'monthly', priority: '0.7' })),
  { path: '/privacy', changefreq: 'yearly', priority: '0.3' },
]

export const dynamic = 'force-static'

export function GET() {
  const lastmod = new Date().toISOString()
  const urls = PAGES.flatMap(({ path, changefreq, priority }) => {
    const alternates = Object.entries(languageAlternates(path))
      .map(([hreflang, href]) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${SITE_URL}${href}"/>`)
      .join('\n')
    return LANGUAGES.map(
      (lang) => `  <url>
    <loc>${SITE_URL}${localizedPath(lang, path)}</loc>
${alternates}
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`,
    )
  })

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
