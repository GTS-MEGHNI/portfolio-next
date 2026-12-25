import { notFound } from 'next/navigation'

// Each language has its own root layout, so unknown addresses are caught here to reach its not-found page.
export default function UnknownPage(): never {
  notFound()
}
