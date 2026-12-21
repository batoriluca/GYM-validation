import '@/app/globals.css'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { LanguageProvider } from '@/i18n/LanguageContext'
import GrainOverlay from '@/components/GrainOverlay'

// Root layout for the internal social-media render routes (/carousel, /story,
// /story-card). They sit outside the per-language site and are never indexed.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function SocialRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <GrainOverlay />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
