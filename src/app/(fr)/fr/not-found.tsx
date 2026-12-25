import type { Metadata } from 'next'
import { NotFoundPage } from '@/components/not-found-page'
import { CONTENT } from '@/lib/content'

export const metadata: Metadata = { title: CONTENT.fr.notFound.metaTitle }

export default function NotFound() {
  return <NotFoundPage locale="fr" />
}
