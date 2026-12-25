import Link from 'next/link'
import { CONTENT } from '@/lib/content'
import { LOCALE_INFO, type Locale } from '@/lib/locales'

export function NotFoundPage({ locale }: { locale: Locale }) {
  const { title, text, link } = CONTENT[locale].notFound
  return (
    <main className="flex min-h-dvh flex-col justify-center gap-7 bg-navy px-gutter py-section text-white">
      <h1 className="text-balance text-[clamp(44px,7.8vw,112px)] font-extrabold leading-[0.94] tracking-[-0.035em]">
        {title}
      </h1>
      <p className="max-w-[560px] text-xl leading-normal">{text}</p>
      <Link href={LOCALE_INFO[locale].path} className="link self-start py-2.5 text-xl font-semibold">
        {link}
      </Link>
    </main>
  )
}
