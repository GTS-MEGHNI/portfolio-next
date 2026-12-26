import Image from 'next/image'
import Link from 'next/link'
import { SOCIAL } from '@/lib/constants'
import type { SiteContent } from '@/lib/content'
import { LOCALE_INFO, LOCALES, type Locale } from '@/lib/locales'
import { cn } from '@/lib/utils'

interface HeroProps {
  locale: Locale
  content: SiteContent
}

const NAV_LINK = 'py-2.5 decoration-2 underline-offset-[5px] hover:underline'

export function Hero({ locale, content }: HeroProps) {
  const nav = [
    { href: '#role', label: content.whatIDo.heading },
    { href: '#journey', label: content.journey.heading },
    { href: '#contact', label: content.contact.heading },
  ]
  return (
    <header className="grid bg-navy text-white md:grid-cols-2">
      <div className="flex min-w-0 flex-col justify-between gap-9 px-gutter pb-[clamp(36px,4.4vw,72px)] pt-[clamp(16px,2vw,32px)]">
        {/* When both do not fit on one line, the languages go above the section links, in the corner. */}
        <div className="flex flex-wrap-reverse items-center justify-between gap-x-[clamp(24px,3vw,48px)] text-[clamp(16px,1.3vw,18px)] font-semibold">
          <nav aria-label={content.navLabel} className="flex flex-wrap gap-x-[clamp(14px,2.2vw,30px)]">
            {nav.map(({ href, label }) => (
              <a key={href} href={href} className={NAV_LINK}>
                {label}
              </a>
            ))}
          </nav>
          <nav
            aria-label={content.languagesLabel}
            className="-me-2.5 ms-auto flex divide-x divide-sky/50"
          >
            {LOCALES.map((other) => (
              <Link
                key={other}
                href={LOCALE_INFO[other].path}
                hrefLang={other}
                aria-label={`${LOCALE_INFO[other].code}, ${LOCALE_INFO[other].label}`}
                aria-current={other === locale ? 'page' : undefined}
                className={cn(
                  'my-2.5 px-2.5 leading-none decoration-2 underline-offset-[5px] hover:underline',
                  'relative after:absolute after:inset-x-0 after:-inset-y-3.5',
                  other === locale && 'underline',
                )}
              >
                {LOCALE_INFO[other].code}
              </Link>
            ))}
          </nav>
        </div>
        <div className="my-auto flex flex-col gap-[clamp(20px,2vw,30px)]">
          <p className="-mb-2 text-[clamp(22px,2vw,32px)] font-medium leading-[1.3]">
            {content.greeting}
          </p>
          {/* The negative margin lines the M's stem up with the text below it. */}
          <h1 className="ltr:-ml-[0.055em] text-[clamp(44px,6vw,116px)] font-extrabold leading-[0.95] tracking-[-0.035em]">
            {content.nameLines.map((line) => (
              <span key={line} className="block">
                {line}{' '}
              </span>
            ))}
          </h1>
          <p className="max-w-[560px] text-pretty text-[clamp(20px,1.6vw,26px)] leading-[1.45]">
            {content.intro}
          </p>
          <div className="mt-1 flex flex-wrap gap-3 text-center text-lg font-bold">
            <a href="#contact" className="border-2 border-white bg-white px-6 py-3 text-navy hover:border-pale hover:bg-pale focus-visible:outline-white">
              {content.contactCta}
            </a>
            <a href={SOCIAL.resume} download={SOCIAL.resumeFileName} className="border-2 border-white px-6 py-3 hover:bg-white hover:text-navy focus-visible:outline-white">
              {content.contact.resume}
            </a>
          </div>
        </div>
      </div>
      <Image
        src="/portrait.webp"
        alt={content.portraitAlt}
        width={1312}
        height={1199}
        priority
        quality={92}
        // Wider than the column: object-cover scales the photo up to fill the height.
        sizes="(min-width: 768px) 55vw, 110vw"
        className="min-h-[clamp(400px,47vw,860px)] h-full w-full min-w-0 object-cover object-[46%_8%]"
      />
    </header>
  )
}
