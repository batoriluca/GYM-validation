'use client'

import Image from 'next/image'
import { track } from '@vercel/analytics'
import home from '../../home.module.css'
import styles from './role.module.css'
import Transport from '@/components/Transport'
import FeatureStack from '@/components/FeatureStack'
import PreregisterForm from '@/components/PreregisterForm'
import SiteFooter from '@/components/SiteFooter'
import { IconArrowRight } from '@/components/Icons'
import { MockupThemeContext } from '@/components/PlatformMockups'
import { useLanguage } from '@/i18n/LanguageContext'
import { ROLES, ROLE_CONFIG, ROLE_PAGE_UI, ROLE_SLUGS, type RoleSlug } from '@/i18n/roles'

export default function RolePage({ slug }: { slug: RoleSlug }) {
  const { t, lang, href } = useLanguage()
  const copy = ROLES[lang][slug]
  const ui = ROLE_PAGE_UI[lang]
  const config = ROLE_CONFIG[slug]
  const faq = [...copy.faq, ...ui.sharedFaq]

  return (
    <MockupThemeContext.Provider value="landing">
      <main className={home.page} data-theme="landing">
        <Transport homeHref={href('/')} />

        <section className={styles.hero} id="top" aria-labelledby="role-title">
          <div className={home.container}>
            <ol className={styles.crumbs} aria-label="Breadcrumb">
              <li>
                <a href={href('/')}>GrowYourMusic</a>
              </li>
              <li aria-current="page">{copy.label}</li>
            </ol>
            <h1 id="role-title" className={`${styles.title} glass-text`}>
              {copy.h1}
            </h1>
            <p className={styles.lead}>{copy.lead}</p>
            <a
              className={home.ctaButton}
              href="#preregister-form"
              onClick={() => track('cta_click', { location: 'role_hero', role: slug })}
            >
              {t.cta.button}
              <IconArrowRight className={home.ctaButtonIcon} />
            </a>
          </div>
        </section>

        <section className={`${home.section} ${home.features}`} id="features" aria-labelledby="features-title">
          <div className={`${home.container} ${home.featuresInner}`}>
            <div className={home.sectionHeader}>
              <h2 id="features-title" className={`${home.sectionTitle} glass-text`}>
                {copy.featuresTitle}
              </h2>
            </div>
            <FeatureStack features={config.features} />
          </div>
        </section>

        <section className={`${home.join} ${styles.join}`} id="preregister-form" aria-labelledby="join-title">
          <Image src="/img/el1.png" alt="" aria-hidden="true" width={3840} height={821} sizes="100vw" className={home.joinWave} />
          <div className={`${home.container} ${home.joinGrid}`}>
            <div className={home.joinCopy}>
              <h2 id="join-title" className={`${home.sectionTitle} glass-text`}>
                {t.landing.joinTitle}
              </h2>
              <p className={home.sectionLead}>{t.landing.joinSubtitle}</p>

              <div className={home.founder}>
                <h3 className={`${home.founderTitle} glass-text`}>{t.landing.founderTitle}</h3>
                <p className={home.founderText}>
                  {t.landing.founderPre} <strong>{t.landing.founderAccent}</strong>
                  {t.landing.founderPost}
                </p>
              </div>
            </div>

            <div className={home.formWrap}>
              <div className={home.formPanel}>
                <PreregisterForm defaultRoles={config.formRoles} />
              </div>
            </div>
          </div>
        </section>

        <section className={home.section} aria-labelledby="faq-title">
          <div className={home.container}>
            <div className={home.sectionHeader}>
              <h2 id="faq-title" className={`${home.sectionTitle} glass-text`}>
                {ui.faqTitle}
              </h2>
            </div>
            <ul className={styles.faqList}>
              {faq.map((item) => (
                <li key={item.q}>
                  <details className={styles.faqItem}>
                    <summary className={styles.faqQuestion}>
                      {item.q}
                      <svg className={styles.faqChevron} viewBox="0 0 12 8" aria-hidden="true">
                        <path
                          d="M1 1.5l5 5 5-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </summary>
                    <p className={styles.faqAnswer}>{item.a}</p>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <nav className={styles.others} aria-labelledby="others-title">
          <div className={home.container}>
            <h2 id="others-title" className={`${styles.othersTitle} glass-text`}>
              {ui.otherRolesTitle}
            </h2>
            <ul className={styles.othersList}>
              {ROLE_SLUGS.filter((other) => other !== slug).map((other) => (
                <li key={other}>
                  <a href={href(`/for/${other}`)}>
                    {ROLES[lang][other].label}
                    <IconArrowRight className={styles.othersArrow} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <SiteFooter />
      </main>
    </MockupThemeContext.Provider>
  )
}
