import type { Metadata } from 'next'
import { type ReactNode } from 'react'
import SocialFonts from '@/components/SocialFonts'

// Internal render route for social-media images: keep it out of search results.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function SocialRouteLayout({ children }: { children: ReactNode }) {
  return <SocialFonts>{children}</SocialFonts>
}
