import type { ReactNode } from 'react'
import type { ROLE_VALUES } from '@/i18n/translations'

// Role marks drawn to the FeatureGlyphs recipe: 100×100 grid, one solid hero
// shape in the white→lilac gradient, translucent supporting shapes, cut-outs
// in #2a1f55. Rendered through <GlyphTile>.

type Paint = { g: string }
type Role = (typeof ROLE_VALUES)[number]

const CUT = '#2a1f55'

export const ROLE_GLYPHS: Record<Role, (p: Paint) => ReactNode> = {
  // Microphone: solid capsule with grille cut-outs, translucent holder and stand
  Artist: ({ g }) => (
    <>
      <path d="M22 46 A28 28 0 0 0 78 46" fill="none" stroke={g} strokeWidth="7" strokeLinecap="round" opacity="0.35" />
      <rect x="45" y="74" width="10" height="16" rx="4" fill={g} opacity="0.35" />
      <rect x="30" y="86" width="40" height="8" rx="4" fill={g} opacity="0.35" />
      <rect x="34" y="6" width="32" height="58" rx="16" fill={g} />
      <rect x="40" y="22" width="20" height="4" rx="2" fill={CUT} />
      <rect x="40" y="31" width="20" height="4" rx="2" fill={CUT} />
      <rect x="40" y="40" width="20" height="4" rx="2" fill={CUT} />
    </>
  ),
  // Faders: three translucent tracks, solid caps at different levels
  'Producător': ({ g }) => (
    <>
      {[20, 50, 80].map((x) => (
        <rect key={x} x={x - 4} y="8" width="8" height="84" rx="4" fill={g} opacity="0.28" />
      ))}
      <rect x="8" y="52" width="24" height="16" rx="6" fill={g} />
      <rect x="38" y="22" width="24" height="16" rx="6" fill={g} />
      <rect x="68" y="62" width="24" height="16" rx="6" fill={g} />
      <rect x="14" y="58" width="12" height="4" rx="2" fill={CUT} />
      <rect x="44" y="28" width="12" height="4" rx="2" fill={CUT} />
      <rect x="74" y="68" width="12" height="4" rx="2" fill={CUT} />
    </>
  ),
  // Drum pads: a 2×2 bank, one pad hit
  Beatmaker: ({ g }) => (
    <>
      <rect x="6" y="6" width="40" height="40" rx="11" fill={g} opacity="0.3" />
      <rect x="54" y="6" width="40" height="40" rx="11" fill={g} />
      <rect x="6" y="54" width="40" height="40" rx="11" fill={g} opacity="0.3" />
      <rect x="54" y="54" width="40" height="40" rx="11" fill={g} opacity="0.55" />
      <circle cx="74" cy="26" r="7" fill={CUT} />
    </>
  ),
  // Headphones: translucent band, solid cups
  'Inginer audio': ({ g }) => (
    <>
      <path d="M14 62 V50 A36 36 0 0 1 86 50 V62" fill="none" stroke={g} strokeWidth="8" strokeLinecap="round" opacity="0.35" />
      <rect x="6" y="52" width="26" height="40" rx="11" fill={g} />
      <rect x="68" y="52" width="26" height="40" rx="11" fill={g} />
      <rect x="15" y="62" width="8" height="20" rx="4" fill={CUT} />
      <rect x="77" y="62" width="8" height="20" rx="4" fill={CUT} />
    </>
  ),
  // Camera: solid body, lens cut-out with a lit inner glass
  'Creator vizual': ({ g }) => (
    <>
      <rect x="30" y="12" width="30" height="16" rx="6" fill={g} opacity="0.35" />
      <rect x="4" y="22" width="92" height="66" rx="16" fill={g} />
      <circle cx="50" cy="55" r="22" fill={CUT} />
      <circle cx="50" cy="55" r="13" fill={g} opacity="0.55" />
      <circle cx="80" cy="36" r="5" fill={CUT} />
    </>
  ),
  // Studio monitor: a translucent speaker behind a solid one
  Studio: ({ g }) => (
    <>
      <rect x="44" y="4" width="50" height="78" rx="12" fill={g} opacity="0.28" />
      <rect x="10" y="16" width="52" height="80" rx="12" fill={g} />
      <circle cx="36" cy="36" r="7" fill={CUT} />
      <circle cx="36" cy="68" r="16" fill={CUT} />
      <circle cx="36" cy="68" r="6" fill={g} opacity="0.5" />
    </>
  ),
  // Briefcase with a schedule card behind it
  'Manager artiști': ({ g }) => (
    <>
      <rect x="40" y="6" width="54" height="44" rx="10" fill={g} opacity="0.28" />
      <path d="M32 34 V28 Q32 20 40 20 H56 Q64 20 64 28 V34" fill="none" stroke={g} strokeWidth="7" />
      <rect x="6" y="34" width="84" height="58" rx="13" fill={g} />
      <rect x="6" y="56" width="84" height="6" fill={CUT} />
      <rect x="40" y="52" width="16" height="14" rx="4" fill={g} />
    </>
  ),
  // Something else: a solid plus over a translucent disc
  Altul: ({ g }) => (
    <>
      <circle cx="50" cy="50" r="44" fill={g} opacity="0.25" />
      <rect x="42" y="18" width="16" height="64" rx="8" fill={g} />
      <rect x="18" y="42" width="64" height="16" rx="8" fill={g} />
    </>
  ),
}
