import { ImageResponse } from 'next/og'
import { TRANSLATIONS } from '@/i18n/translations'
import { SEO } from '@/i18n/seo'
import { DEFAULT_LANGUAGE, isLanguage } from '@/i18n/routing'

// Link preview shown when the site is shared on social media, messaging apps
// and in search results: one image per language. Next 14.0 cannot prerender
// image routes that take params, so it runs on the edge and is cached by the
// CDN (ImageResponse sends a one-year immutable cache header).
export const runtime = 'edge'
export const alt = 'GrowYourMusic – Create. Collaborate. Get paid.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpengraphImage({ params }: { params: { lang: string } }) {
  const lang = isLanguage(params.lang) ? params.lang : DEFAULT_LANGUAGE
  const { hero } = TRANSLATIONS[lang]
  // Bundled with the route (not read from disk), so it works on any host.
  const logoSrc = await fetch(new URL('../../../../public/img/gym-logo-mark-600.png', import.meta.url)).then((r) =>
    r.arrayBuffer(),
  )

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '72px 88px',
          background: 'linear-gradient(135deg, #0b0a14 0%, #16132a 100%)',
          color: '#ffffff',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 680 }}>
          <div style={{ display: 'flex', fontSize: 22, letterSpacing: 4, color: '#a59cf0', marginBottom: 28 }}>
            {hero.badge}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>
            <span>{hero.titleCreate}</span>
            <span>{hero.titleCollaborate}</span>
            <span style={{ color: '#6657da' }}>{hero.titleGetPaid}</span>
          </div>
          <div style={{ display: 'flex', fontSize: 28, color: '#c9c5dc', marginTop: 32, lineHeight: 1.35 }}>
            {SEO[lang].ogTagline}
          </div>
          <div style={{ display: 'flex', fontSize: 24, color: '#8f8aa8', marginTop: 28 }}>growyourmusic.app</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc as unknown as string} width={300} height={241} alt="" />
      </div>
    ),
    size,
  )
}
