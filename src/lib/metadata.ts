import type { Metadata } from 'next'
import { SITE } from '@/lib/constants'
import { CONTENT } from '@/lib/content'
import { LANGUAGE_ALTERNATES, LOCALE_INFO, LOCALES, localeUrl, type Locale } from '@/lib/locales'

export function pageMetadata(locale: Locale): Metadata {
  const { name, givenName, familyName, title, description } = CONTENT[locale]
  return {
    metadataBase: new URL(SITE.url),
    title,
    description,
    authors: [{ name }],
    alternates: { canonical: LOCALE_INFO[locale].path, languages: LANGUAGE_ALTERNATES },
    openGraph: {
      type: 'profile',
      title,
      description,
      url: localeUrl(locale),
      siteName: name,
      locale: LOCALE_INFO[locale].openGraph,
      alternateLocale: LOCALES.filter((other) => other !== locale).map((other) => LOCALE_INFO[other].openGraph),
      firstName: givenName,
      lastName: familyName,
    },
    twitter: { card: 'summary_large_image' },
  }
}
