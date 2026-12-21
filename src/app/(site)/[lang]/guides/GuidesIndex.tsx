'use client'

import home from '../home.module.css'
import styles from './guides.module.css'
import Transport from '@/components/Transport'
import SiteFooter from '@/components/SiteFooter'
import { IconArrowRight } from '@/components/Icons'
import { useLanguage } from '@/i18n/LanguageContext'
import { GUIDES, GUIDES_UI, GUIDE_SLUGS } from '@/i18n/guides'

export default function GuidesIndex() {
  const { lang, href } = useLanguage()
  const ui = GUIDES_UI[lang]
  const signup = `${href('/')}#preregister-form`

  return (
    <main className={home.page} data-theme="landing">
      <Transport homeHref={href('/')} signupHref={signup} />

      <div className={styles.wrap} id="top">
        <ol className={styles.crumbs} aria-label="Breadcrumb">
          <li>
            <a href={href('/')}>GrowYourMusic</a>
          </li>
          <li aria-current="page">{ui.indexTitle}</li>
        </ol>
        <h1 className={`${styles.title} glass-text`}>{ui.indexTitle}</h1>
        <p className={styles.lead}>{ui.indexLead}</p>

        <ul className={styles.cards}>
          {GUIDE_SLUGS.map((slug) => {
            const guide = GUIDES[lang][slug]
            return (
              <li key={slug}>
                <a className={styles.card} href={href(`/guides/${slug}`)}>
                  <h2 className={styles.cardTitle}>{guide.title}</h2>
                  <p className={styles.cardText}>{guide.description}</p>
                  <span className={styles.cardMore}>
                    {ui.readGuide}
                    <IconArrowRight className={styles.arrow} />
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>

      <SiteFooter signupHref={signup} />
    </main>
  )
}
