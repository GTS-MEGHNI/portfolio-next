import type { Metadata } from 'next'
import { Archivo } from 'next/font/google'
import './globals.css'
import { COMPANY, SITE, SOCIAL } from '@/lib/constants'

const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo',
  display: 'swap',
})

const personId = `${SITE.url}/#person`

const profileSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      inLanguage: 'en',
    },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE.url}/#profile`,
      url: SITE.url,
      name: SITE.title,
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE.url}/#website` },
      mainEntity: { '@id': personId },
    },
    {
      '@type': 'Person',
      '@id': personId,
      name: SITE.name,
      jobTitle: SITE.role,
      worksFor: { '@type': 'Organization', name: COMPANY.name, url: COMPANY.url },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'University of Science and Technology Houari Boumediene (USTHB)',
      },
      description: SITE.description,
      url: SITE.url,
      image: `${SITE.url}/portrait.webp`,
      email: SITE.email,
      sameAs: [SOCIAL.linkedin],
      knowsAbout: ['Software architecture', 'Technical specifications', 'Technical leadership', 'Backend development', 'CI/CD', 'Linux servers'],
      knowsLanguage: ['Arabic', 'French', 'English'],
      homeLocation: { '@type': 'Place', name: 'Algiers, Algeria' },
    },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  authors: [{ name: SITE.name }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    title: SITE.title,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    locale: 'en_US',
    firstName: 'Mohamed El Amine',
    lastName: 'Meghni',
  },
  twitter: {
    card: 'summary_large_image',
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
