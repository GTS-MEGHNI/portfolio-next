import { Archivo, Noto_Kufi_Arabic } from 'next/font/google'
import '@/app/globals.css'
import { COMPANY, SITE, SOCIAL } from '@/lib/constants'
import { CONTENT } from '@/lib/content'
import { LOCALE_INFO, localeUrl, type Locale } from '@/lib/locales'
import { cn } from '@/lib/utils'

const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo',
  display: 'swap',
})

const kufi = Noto_Kufi_Arabic({
  subsets: ['arabic'],
  variable: '--font-kufi',
  display: 'swap',
  // Only the Arabic page uses it. The other pages show one Arabic word, in a system font.
  preload: false,
})

const personId = `${SITE.url}/#person`
const websiteId = `${SITE.url}/#website`

/** Arabic spellings people search for: with and without the hamza. */
const ARABIC_NAMES = [CONTENT.ar.name, CONTENT.ar.name.replaceAll('أ', 'ا')]

function profileSchema(locale: Locale): object {
  const { name, role, title, description, schema } = CONTENT[locale]
  const url = localeUrl(locale)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: SITE.url,
        name: SITE.name,
        inLanguage: ['en', 'fr', 'ar'],
      },
      {
        '@type': 'ProfilePage',
        '@id': `${url}/#profile`,
        url,
        name: title,
        inLanguage: locale,
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name,
        alternateName: [SITE.name, ...ARABIC_NAMES].filter((other) => other !== name),
        jobTitle: role,
        worksFor: { '@type': 'Organization', name: COMPANY.name, url: COMPANY.url },
        alumniOf: { '@type': 'CollegeOrUniversity', name: schema.university },
        description,
        url: SITE.url,
        image: `${SITE.url}/portrait.webp`,
        email: SITE.email,
        sameAs: [SOCIAL.linkedin],
        knowsAbout: schema.knowsAbout,
        knowsLanguage: ['ar', 'fr', 'en'],
        homeLocation: { '@type': 'Place', name: schema.location },
      },
    ],
  }
}

interface SiteDocumentProps {
  locale: Locale
  children: React.ReactNode
}

export function SiteDocument({ locale, children }: SiteDocumentProps) {
  return (
    <html
      lang={locale}
      dir={LOCALE_INFO[locale].dir}
      className={cn(archivo.variable, locale === 'ar' && kufi.variable)}
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema(locale)) }}
        />
        {children}
      </body>
    </html>
  )
}
