'use client'

import home from '../../home.module.css'
import styles from '../guides.module.css'
import Transport from '@/components/Transport'
import SiteFooter from '@/components/SiteFooter'
import { IconArrowRight } from '@/components/Icons'
import { useLanguage } from '@/i18n/LanguageContext'
import { GUIDES, GUIDES_UI, GUIDE_META, readingMinutes, type GuideSlug } from '@/i18n/guides'

export default function GuideArticle({ slug }: { slug: GuideSlug }) {
  const { lang, href } = useLanguage()
  const guide = GUIDES[lang][slug]
  const ui = GUIDES_UI[lang]
  const { updated } = GUIDE_META[slug]
  const updatedText = new Date(updated).toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric' })
  const signup = `${href('/')}#preregister-form`

  return (
    <main className={home.page} data-theme="landing">
      <Transport homeHref={href('/')} signupHref={signup} />

      <article className={styles.wrap} id="top">
        <ol className={styles.crumbs} aria-label="Breadcrumb">
          <li>
            <a href={href('/')}>GrowYourMusic</a>
          </li>
          <li>
            <a href={href('/guides')}>{ui.indexTitle}</a>
          </li>
        </ol>

        <h1 className={`${styles.title} glass-text`}>{guide.title}</h1>
        <p className={styles.meta}>
          <span>{ui.byline}</span>
          <span>
            {ui.updatedLabel}: <time dateTime={updated}>{updatedText}</time>
          </span>
          <span>{ui.readingTime(readingMinutes(guide))}</span>
        </p>
        <p className={styles.intro}>{guide.intro}</p>

        {guide.sections.map((section) => (
          <section key={section.heading} className={styles.section}>
            <h2 className={styles.heading}>{section.heading}</h2>
            {section.paragraphs?.map((text) => (
              <p key={text} className={styles.text}>
                {text}
              </p>
            ))}
            {section.list ? (
              <ul className={styles.list}>
                {section.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
            {section.after?.map((text) => (
              <p key={text} className={styles.text}>
                {text}
              </p>
            ))}
          </section>
        ))}

        <aside className={styles.next} aria-labelledby="guide-next">
          <h2 id="guide-next" className={styles.nextHeading}>
            {guide.next.heading}
          </h2>
          <ul className={styles.nextList}>
            {guide.next.links.map((link) => (
              <li key={link.role}>
                <a href={href(`/for/${link.role}`)}>
                  {link.text}
                  <IconArrowRight className={styles.arrow} />
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </article>

      <SiteFooter signupHref={signup} />
    </main>
  )
}
