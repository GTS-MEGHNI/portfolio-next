import { ExternalLink } from '@/components/ui/external-link'
import { COMPANY } from '@/lib/constants'

const RESPONSIBILITIES = [
  {
    title: 'I agree the requirements with the client',
    detail:
      'I go through the technical needs with the client before development starts, then write the specifications the developers build from.',
  },
  {
    title: 'I design the architecture',
    detail:
      'I decide how the system is built and where it runs, so that it stays reliable and can grow with the client’s business.',
  },
  {
    title: 'I guide the team through to production',
    detail:
      'I help the developers with technical decisions, review their code, and have mentored more than five juniors. I also set up the servers and automate how new versions go live.',
  },
] as const

export function WhatIDo() {
  return (
    <section
      id="role"
      aria-labelledby="role-heading"
      className="flex flex-wrap gap-x-[clamp(40px,7vw,120px)] gap-y-12 bg-pale px-gutter py-section"
    >
      <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-6">
        <h2 id="role-heading" className="section-heading">
          What I do
        </h2>
        <p className="max-w-[420px] text-xl leading-normal">
          I lead the technical side of projects at{' '}
          <ExternalLink href={COMPANY.url} className="whitespace-nowrap">
            {COMPANY.name}
          </ExternalLink>
          , which builds websites, mobile apps and business software for companies and startups in Algeria.
        </p>
      </div>
      <div className="flex min-w-[min(100%,300px)] flex-[1.9_1_420px] flex-col gap-[clamp(44px,5vw,76px)]">
        {RESPONSIBILITIES.map(({ title, detail }) => (
          <div key={title} className="flex flex-col gap-3.5">
            <h3 className="text-balance text-[clamp(28px,3.3vw,48px)] font-[750] leading-[1.08] tracking-[-0.025em]">
              {title}
            </h3>
            <p className="max-w-[640px] text-xl leading-normal">{detail}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
