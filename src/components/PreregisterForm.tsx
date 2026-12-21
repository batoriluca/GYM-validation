'use client'

import { useEffect, useState, FormEvent } from 'react'
import styles from './PreregisterForm.module.css'
import ValidationQuiz from './ValidationQuiz'
import { useLanguage } from '@/i18n/LanguageContext'
import { ROLE_VALUES } from '@/i18n/translations'
import { IconMail, IconPin } from '@/components/Icons'
import { GlyphTile } from '@/components/FeatureGlyphs'
import { ROLE_GLYPHS } from '@/components/RoleGlyphs'
import { supabase } from '@/lib/supabaseClient'
import { track } from '@vercel/analytics'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Status = 'idle' | 'loading' | 'error'
type Stage = 'form' | 'quiz' | 'done'

function getSource(): string {
  if (typeof window === 'undefined') return 'direct'
  const params = new URLSearchParams(window.location.search)
  return params.get('utm_source') || 'direct'
}

// `defaultRoles` pre-selects roles (canonical values), e.g. on /for/producers.
export default function PreregisterForm({ id, defaultRoles = [] }: { id?: string; defaultRoles?: string[] }) {
  const { t, href, lang } = useLanguage()
  const [email, setEmail] = useState('')
  const [roles, setRoles] = useState<string[]>(defaultRoles)
  const [city, setCity] = useState('')
  const [consent, setConsent] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [stage, setStage] = useState<Stage>('form')
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; role?: string; consent?: string }>({})
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (status !== 'loading') return

    setProgress(0)
    const interval = setInterval(() => {
      setProgress((p) => (p >= 90 ? p : p + (90 - p) * 0.1))
    }, 150)

    return () => clearInterval(interval)
  }, [status])

  const validate = () => {
    const errors: { email?: string; role?: string; consent?: string } = {}
    if (!email.trim()) {
      errors.email = t.form.errorEmailRequired
    } else if (!EMAIL_REGEX.test(email.trim())) {
      errors.email = t.form.errorEmailInvalid
    }
    if (roles.length === 0) {
      errors.role = t.form.errorRoleRequired
    }
    if (!consent) {
      errors.consent = t.form.errorConsentRequired
    }
    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const toggleRole = (value: string) => {
    setRoles((prev) => (prev.includes(value) ? prev.filter((r) => r !== value) : [...prev, value]))
    setFieldErrors((prev) => ({ ...prev, role: undefined }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (!validate()) return

    setStatus('loading')

    const payload = {
      email: email.trim().toLowerCase(),
      // `role` keeps the first pick for older exports; `roles` has them all.
      role: roles[0],
      roles,
      city: city.trim() || null,
      source: getSource(),
      // Always true here (validate() blocks submission without it); stored so
      // each signup has its own consent record. consent_at is set by the DB.
      consent_launch_email: consent,
    }

    try {
      const { error } = await supabase.from('preregistrations').insert(payload)

      if (!error) {
        track('waitlist_signup', {
          roles: roles.join(','),
          roles_count: roles.length,
          has_city: Boolean(payload.city),
          source: payload.source,
          // Which page (home, a role page) and language the signup came from.
          page: window.location.pathname,
          lang,
        })
        setProgress(100)
        await new Promise((resolve) => setTimeout(resolve, 250))
        setStatus('idle')
        setStage('quiz')
      } else if (error.code === '23505') {
        // Unique index on the email (supabase/preregistrations_unique_email.sql):
        // this address is already on the list.
        track('waitlist_signup_error', { reason: 'duplicate' })
        setFieldErrors({ email: t.form.errorEmailExists })
        setStatus('idle')
      } else {
        track('waitlist_signup_error', { reason: 'supabase' })
        setStatus('error')
      }
    } catch (err) {
      track('waitlist_signup_error', { reason: 'network' })
      setStatus('error')
    }
  }

  const handleRetry = () => {
    setStatus('idle')
  }

  if (stage === 'quiz') {
    return (
      <ValidationQuiz id={id} email={email.trim()} onDone={() => setStage('done')} />
    )
  }

  if (stage === 'done') {
    return (
      <div id={id} className={styles.card}>
        <div className={styles.successBadge}>{t.form.successBadge}</div>
        <h3 className={`${styles.successTitle} glass-text`}>{t.form.successTitle}</h3>
        <p className={styles.successText}>{t.form.successText1}</p>
        <p className={styles.successText}>{t.form.successText2}</p>
      </div>
    )
  }

  return (
    <form id={id} className={styles.card} onSubmit={handleSubmit} noValidate>
      <div className={styles.fieldGroup}>
        <label className={styles.label} htmlFor="pg-email">
          {t.form.emailLabel}
        </label>
        <div className={styles.inputWrap}>
          <IconMail className={styles.inputIcon} />
          <input
            id="pg-email"
            type="email"
            className={styles.input}
            placeholder={t.form.emailPlaceholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={status === 'loading'}
          />
        </div>
        {fieldErrors.email ? <p className={styles.fieldError}>{fieldErrors.email}</p> : null}
      </div>

      <fieldset className={styles.fieldset} aria-describedby={fieldErrors.role ? 'pg-role-error' : undefined}>
        <legend className={styles.label}>
          {t.form.roleLabel} <span className={styles.labelHint}>{t.form.roleHint}</span>
        </legend>
        <div className={styles.roleTiles}>
          {ROLE_VALUES.map((r) => {
            const selected = roles.includes(r)
            return (
              <label key={r} className={`${styles.roleTile} ${selected ? styles.roleTileOn : ''}`}>
                <input
                  type="checkbox"
                  className={styles.roleTileInput}
                  checked={selected}
                  onChange={() => toggleRole(r)}
                  disabled={status === 'loading'}
                />
                <span className={styles.roleTileGlyph}>
                  <GlyphTile draw={ROLE_GLYPHS[r]} size="xl" />
                </span>
                <span className={styles.roleTileLabel}>{t.form.roleLabels[r]}</span>
                <span className={styles.roleTileBadge} aria-hidden="true">
                  <svg viewBox="0 0 12 10">
                    <path d="M1.5 5.2L4.5 8L10.5 1.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </label>
            )
          })}
        </div>
        {fieldErrors.role ? (
          <p id="pg-role-error" className={styles.fieldError}>
            {fieldErrors.role}
          </p>
        ) : null}
      </fieldset>

      <div className={styles.fieldGroup}>
        <label className={styles.label} htmlFor="pg-city">
          {t.form.cityLabel}
        </label>
        <div className={styles.inputWrap}>
          <IconPin className={styles.inputIcon} />
          <input
            id="pg-city"
            type="text"
            className={styles.input}
            placeholder={t.form.cityPlaceholder}
            value={city}
            onChange={(e) => setCity(e.target.value)}
            disabled={status === 'loading'}
          />
        </div>
      </div>

      <div className={styles.fieldGroup}>
        <label className={styles.consent} htmlFor="pg-consent">
          <input
            id="pg-consent"
            type="checkbox"
            className={styles.checkbox}
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked)
              if (e.target.checked) setFieldErrors((prev) => ({ ...prev, consent: undefined }))
            }}
            disabled={status === 'loading'}
            aria-invalid={Boolean(fieldErrors.consent)}
            aria-describedby={fieldErrors.consent ? 'pg-consent-error' : undefined}
          />
          <span>{t.form.consentLabel}</span>
        </label>
        {fieldErrors.consent ? (
          <p id="pg-consent-error" className={styles.fieldError}>
            {fieldErrors.consent}
          </p>
        ) : null}
      </div>

      <p className={styles.privacyNote}>
        {t.form.privacyPre}{' '}
        <a href={href('/privacy')} target="_blank" rel="noopener">
          {t.form.privacyLink}
        </a>
        .
      </p>

      {status === 'error' ? (
        <div className={styles.errorBox}>
          <p>{t.form.errorSubmitFailed}</p>
          <button type="button" className={styles.retryButton} onClick={handleRetry}>
            {t.form.retryButton}
          </button>
        </div>
      ) : null}

      <button type="submit" className={styles.submitButton} disabled={status === 'loading'}>
        {status === 'loading' ? t.form.submitButtonLoading : t.form.submitButton}
      </button>

      {status === 'loading' ? (
        <div
          className={styles.progressBar}
          role="progressbar"
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={t.form.submitButtonLoading}
        >
          <span className={styles.progressBarFill} style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
      ) : null}
    </form>
  )
}
