import { Contact } from '@/components/sections/contact'
import { Hero } from '@/components/sections/hero'
import { Journey } from '@/components/sections/journey'
import { WhatIDo } from '@/components/sections/what-i-do'
import { CONTENT } from '@/lib/content'
import type { Locale } from '@/lib/locales'

export function HomePage({ locale }: { locale: Locale }) {
  const content = CONTENT[locale]
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-10 focus:bg-white focus:px-4 focus:py-3 focus:text-ink"
      >
        {content.skipLink}
      </a>
      <Hero locale={locale} content={content} />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <WhatIDo content={content} />
        <Journey content={content} />
      </main>
      <Contact locale={locale} content={content} />
    </>
  )
}
