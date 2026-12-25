import { SiteDocument } from '@/components/site-document'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata('en')

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteDocument locale="en">{children}</SiteDocument>
}
