import { cn } from '@/lib/utils'

interface ExternalLinkProps {
  href: string
  children: React.ReactNode
  className?: string
}

export function ExternalLink({ href, children, className }: ExternalLinkProps) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cn('link', className)}>
      {children}
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  )
}
