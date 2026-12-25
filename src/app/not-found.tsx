import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE } from '@/lib/constants'

export const metadata: Metadata = { title: `Page not found | ${SITE.name}` }

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col justify-center gap-7 bg-navy px-gutter py-section text-white">
      <h1 className="text-balance text-[clamp(44px,7.8vw,112px)] font-extrabold leading-[0.94] tracking-[-0.035em]">
        Page not found
      </h1>
      <p className="max-w-[560px] text-xl leading-normal">This page does not exist, or it has moved.</p>
      <Link href="/" className="link self-start py-2.5 text-xl font-semibold">
        Go to the home page
      </Link>
    </main>
  )
}
