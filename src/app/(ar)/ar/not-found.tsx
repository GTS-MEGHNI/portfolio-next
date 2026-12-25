import type { Metadata } from 'next'
import { NotFoundPage } from '@/components/not-found-page'
import { CONTENT } from '@/lib/content'

export const metadata: Metadata = { title: CONTENT.ar.notFound.metaTitle }

export default function NotFound() {
  return <NotFoundPage locale="ar" />
}
