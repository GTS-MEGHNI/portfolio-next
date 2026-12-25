import { LANGUAGE_ALTERNATES, LOCALES, localeUrl } from '@/lib/locales'
import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return LOCALES.map((locale) => ({
    url: localeUrl(locale),
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: locale === 'en' ? 1 : 0.8,
    alternates: { languages: LANGUAGE_ALTERNATES },
  }))
}
