import Image from 'next/image'
import { ExternalLink } from '@/components/ui/external-link'
import { COMPANY, SITE } from '@/lib/constants'

const NAV = [
  { href: '#role', label: 'What I do' },
  { href: '#journey', label: 'My journey' },
  { href: '#contact', label: 'Contact' },
] as const

export function Hero() {
  return (
    <header className="flex flex-wrap items-stretch bg-navy text-white">
      <div className="flex min-w-0 flex-[1.2_1_360px] flex-col justify-between gap-9 px-gutter pb-[clamp(36px,4.4vw,72px)] pt-[clamp(16px,2vw,32px)]">
        <nav
          aria-label="Main navigation"
          className="flex flex-wrap gap-x-[clamp(14px,2.2vw,30px)] text-[clamp(16px,1.3vw,18px)] font-semibold"
        >
          {NAV.map(({ href, label }) => (
            <a key={href} href={href} className="py-2.5 decoration-2 underline-offset-[5px] hover:underline">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex flex-col gap-[clamp(24px,2.4vw,36px)]">
          {/* The negative margin lines the M's stem up with the text below it. */}
          <h1 className="-ml-[0.055em] text-[clamp(56px,9.4vw,168px)] font-extrabold leading-[0.9] tracking-[-0.035em]">
            <span className="block">Mohamed </span>
            <span className="block">El Amine </span>
            <span className="block">Meghni</span>
          </h1>
          <p className="text-balance text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.3]">
            {SITE.role} at{' '}
            <ExternalLink href={COMPANY.url} className="whitespace-nowrap">
              {COMPANY.name}
            </ExternalLink>
            , Algiers.
          </p>
        </div>
      </div>
      <Image
        src="/portrait.webp"
        alt="Portrait of Mohamed El Amine Meghni"
        width={1312}
        height={1199}
        priority
        quality={92}
        // Wider than the column: object-cover scales the photo up to fill the height.
        sizes="(min-width: 700px) 55vw, 110vw"
        className="min-h-[clamp(400px,47vw,860px)] w-full min-w-0 flex-[1_1_300px] object-cover object-[46%_8%]"
      />
    </header>
  )
}
