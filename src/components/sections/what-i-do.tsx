import type { SiteContent } from '@/lib/content'

export function WhatIDo({ content }: { content: SiteContent }) {
  const { heading, intro, responsibilities } = content.whatIDo
  return (
    <section
      id="role"
      aria-labelledby="role-heading"
      className="flex flex-wrap gap-x-[clamp(40px,7vw,120px)] gap-y-12 bg-pale px-gutter py-section"
    >
      <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-6">
        <h2 id="role-heading" className="section-heading">
          {heading}
        </h2>
        <p className="max-w-[420px] text-xl leading-normal">
          {intro}
        </p>
      </div>
      <div className="flex min-w-[min(100%,300px)] flex-[1.9_1_420px] flex-col gap-[clamp(44px,5vw,76px)]">
        {responsibilities.map(({ title, detail }) => (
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
