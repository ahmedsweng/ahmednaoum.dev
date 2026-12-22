import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Instrument_Serif, Inter } from 'next/font/google'
import type { ReactNode } from 'react'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { LineBoil, MarkerSelection } from '@/features/ink-effects'
import { InkScrollbar } from '@/features/ink-scrollbar'
import { Intro } from '@/features/intro'
import { PointerLight } from '@/features/pointer-light'
import { SmoothScroll } from '@/features/smooth-scroll'
import { ThemeProvider } from '@/features/theme'
import { site } from '@/lib/site'
import { FaceCanvas } from '@/modules/profile'
import '@/styles/globals.css'

const heading = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-heading',
})
const body = Inter({ subsets: ['latin'], variable: '--font-body' })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.role}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: 'website', locale: 'en_US' },
  twitter: { card: 'summary_large_image', creator: site.xHandle },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${heading.variable} ${body.variable}`}
      data-intro="playing"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider>
          <Intro>
            <FaceCanvas />
          </Intro>
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-70 focus:bg-surface focus:p-3"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="content" className="pt-14">
            {children}
          </main>
          <SiteFooter />
        </ThemeProvider>
        <SmoothScroll />
        <PointerLight />
        <InkScrollbar />
        <MarkerSelection />
        <LineBoil />
        <Analytics />
      </body>
    </html>
  )
}
