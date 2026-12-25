import { SiteDocument } from '@/components/site-document'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata('ar')

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteDocument locale="ar">{children}</SiteDocument>
}
