import { SiteDocument } from '@/components/site-document'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata('fr')

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteDocument locale="fr">{children}</SiteDocument>
}
