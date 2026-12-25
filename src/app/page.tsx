import { Contact } from '@/components/sections/contact'
import { Hero } from '@/components/sections/hero'
import { Journey } from '@/components/sections/journey'
import { WhatIDo } from '@/components/sections/what-i-do'

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-10 focus:bg-white focus:px-4 focus:py-3 focus:text-ink"
      >
        Skip to main content
      </a>
      <Hero />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <WhatIDo />
        <Journey />
      </main>
      <Contact />
    </>
  )
}
