import type { Locale } from '@/lib/locales'
import { cn } from '@/lib/utils'

const NEW_TAB_NOTE: Record<Locale, string> = {
  en: '(opens in new tab)',
  fr: '(nouvel onglet)',
  ar: '(يفتح في علامة تبويب جديدة)',
}

interface ExternalLinkProps {
  locale: Locale
  href: string
  children: React.ReactNode
  className?: string
}

export function ExternalLink({ locale, href, children, className }: ExternalLinkProps) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cn('link', className)}>
      {children}
      <span className="sr-only"> {NEW_TAB_NOTE[locale]}</span>
    </a>
  )
}
