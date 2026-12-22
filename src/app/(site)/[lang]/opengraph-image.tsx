import { ImageResponse } from 'next/og'
import { TRANSLATIONS } from '@/i18n/translations'
import { DEFAULT_LANGUAGE, isLanguage } from '@/i18n/routing'

// Link preview shown when the site is shared on social media, messaging apps
// and in search results: one image per language. Next 14.0 cannot prerender
// image routes that take params, so it runs on the edge and is cached by the
// CDN (ImageResponse sends a one-year immutable cache header).
export const runtime = 'edge'
export const alt = 'GrowYourMusic – Here, your music grows.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Assets live in src/assets/og and are bundled with the route (not read from
// disk), so it works on any host. Each path is written out in full so the
// bundler picks the file up.
// - Fonts: static Geist 400/600 made from public/fonts (the renderer reads
//   TTF, not WOFF2 or variable fonts), latin + latin-ext merged into one file
//   and subset to Latin, so ă î ș ț ä ö ü render in the same face.
// - waves.jpg: public/img/el1.png baked onto the card colour at 90% and
//   cropped to the part that shows. logo-glass.png: the 3D logo, 256 colours.
// Kept small because edge functions have a size cap (about 880 kB gzipped
// with the renderer, under Vercel's 1 MB Hobby limit).
const load = (url: URL) => fetch(url).then((r) => r.arrayBuffer())

// Two lines of roughly equal length, whatever the language.
function twoLines(text: string): [string, string] {
  const words = text.split(' ')
  let best: [string, string] = [text, '']
  let bestScore = Infinity
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(' ')
    const b = words.slice(i).join(' ')
    const score = Math.max(a.length, b.length)
    if (score < bestScore) {
      bestScore = score
      best = [a, b]
    }
  }
  return best
}

export default async function OpengraphImage({ params }: { params: { lang: string } }) {
  const lang = isLanguage(params.lang) ? params.lang : DEFAULT_LANGUAGE
  const [line1, line2] = twoLines(TRANSLATIONS[lang].hero.headline)
  const fontSize = Math.max(line1.length, line2.length) > 12 ? 80 : 88

  const [logo, waves, g400, g600] = await Promise.all([
    load(new URL('../../../assets/og/logo-glass.png', import.meta.url)),
    load(new URL('../../../assets/og/waves.jpg', import.meta.url)),
    load(new URL('../../../assets/og/geist-400.ttf', import.meta.url)),
    load(new URL('../../../assets/og/geist-600.ttf', import.meta.url)),
  ])

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 80px 0 88px',
          background: '#0b0a14',
          color: '#f2f0fa',
          fontFamily: 'Geist',
          position: 'relative',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={waves as unknown as string}
          width={1700}
          height={243}
          alt=""
          style={{ position: 'absolute', left: -250, bottom: 0 }}
        />
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 620 }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontSize,
              fontWeight: 600,
              letterSpacing: -fontSize * 0.05,
              lineHeight: 1,
            }}
          >
            <span>{line1}</span>
            <span>{line2}</span>
          </div>
          <div style={{ display: 'flex', fontSize: 26, fontWeight: 400, color: '#b4aed1', marginTop: 28 }}>
            growyourmusic.app
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo as unknown as string} width={420} height={350} alt="" />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Geist', data: g400, weight: 400, style: 'normal' },
        { name: 'Geist', data: g600, weight: 600, style: 'normal' },
      ],
    },
  )
}
