'use client'

import Image from 'next/image'
import { track } from '@vercel/analytics'
import styles from '@/app/(site)/[lang]/home.module.css'
import { useLanguage } from '@/i18n/LanguageContext'
import { ROLES, ROLE_SLUGS } from '@/i18n/roles'
import { GUIDES_UI } from '@/i18n/guides'
import { IconInstagram, IconYoutube, IconTiktok } from '@/components/Icons'
import { CONTACT_EMAIL, SOCIAL_PROFILES } from '@/lib/site'

const SOCIAL_LINKS = [
  { href: SOCIAL_PROFILES[0], label: 'Instagram', Icon: IconInstagram },
  { href: SOCIAL_PROFILES[1], label: 'YouTube', Icon: IconYoutube },
  { href: SOCIAL_PROFILES[2], label: 'TikTok', Icon: IconTiktok },
]

// Site footer, shared by the home page and the role pages. Its role column
// is how search engines (and visitors) reach every /for/<role> page.
// `onHome`: the home page links to its own sections; other pages link to
// those sections on the home page. `signupHref`: where Sign up goes (pages
// without a form point it at one).
export default function SiteFooter({
  onHome = false,
  signupHref = '#preregister-form',
}: {
  onHome?: boolean
  signupHref?: string
}) {
  const { t, lang, href } = useLanguage()
  const section = (id: string) => (onHome ? `#${id}` : `${href('/')}#${id}`)

  return (
    <footer className={styles.footer} id="contact">
      <div className={`${styles.container} ${styles.footerGrid}`}>
        <div className={styles.footerBrand}>
          <Image src="/img/gym-logo-glass.png" alt="GrowYourMusic" width={101} height={84} className={styles.footerLogo} />
          <p className={styles.footerBlurb}>{t.landing.heroSubtitle}</p>
        </div>

        <nav className={styles.footerCol} aria-label={t.landing.footerProduct}>
          <span className={styles.footerHeading}>{t.landing.footerProduct}</span>
          <a href={section('features')}>{t.nav.features}</a>
          <a href={section('audience')}>{t.nav.audience}</a>
          <a href={href('/guides')}>{GUIDES_UI[lang].navLabel}</a>
          <a href={signupHref} onClick={() => track('cta_click', { location: 'footer_nav' })}>
            {t.nav.register}
          </a>
        </nav>

        <nav className={styles.footerCol} aria-label={t.nav.audience}>
          <span className={styles.footerHeading}>{t.nav.audience}</span>
          {ROLE_SLUGS.map((slug) => (
            <a key={slug} href={href(`/for/${slug}`)}>
              {ROLES[lang][slug].label}
            </a>
          ))}
        </nav>

        <div className={styles.footerCol}>
          <span className={styles.footerHeading}>{t.landing.footerContact}</span>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <div className={styles.footerSocial}>
            {SOCIAL_LINKS.map(({ href: url, label, Icon }) => (
              <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label}>
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className={`${styles.container} ${styles.footerBottom}`}>
        <div className={styles.footerBottomInner}>
          <p>{t.footer.copyright}</p>
          <a href={href('/privacy')}>{t.landing.privacyLink}</a>
        </div>
      </div>
    </footer>
  )
}
