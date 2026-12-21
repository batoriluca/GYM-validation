import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

// The internal social render routes (/carousel, /story, /story-card) are NOT
// disallowed here on purpose: they carry a `noindex` meta tag, and Google can
// only see that tag if it is allowed to crawl the page.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
