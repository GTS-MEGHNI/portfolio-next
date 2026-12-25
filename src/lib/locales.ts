import { SITE } from '@/lib/constants'

export const LOCALES = ['en', 'fr', 'ar'] as const

export type Locale = (typeof LOCALES)[number]

interface LocaleInfo {
  /** The language's name in that language. */
  label: string
  path: string
  dir: 'ltr' | 'rtl'
  openGraph: string
}

export const LOCALE_INFO: Record<Locale, LocaleInfo> = {
  en: { label: 'English', path: '/', dir: 'ltr', openGraph: 'en_US' },
  fr: { label: 'Français', path: '/fr', dir: 'ltr', openGraph: 'fr_FR' },
  ar: { label: 'العربية', path: '/ar', dir: 'rtl', openGraph: 'ar_DZ' },
}

export function localeUrl(locale: Locale): string {
  return locale === 'en' ? SITE.url : `${SITE.url}${LOCALE_INFO[locale].path}`
}

/** Tells search engines that the pages are translations of each other. */
export const LANGUAGE_ALTERNATES: Record<string, string> = {
  ...Object.fromEntries(LOCALES.map((locale) => [locale, localeUrl(locale)])),
  'x-default': SITE.url,
}
