import type { SiteContent } from '@/lib/content'

export function WhatIDo({ content }: { content: SiteContent }) {
  const { heading, intro, responsibilities, prompt, promptDetail } = content.whatIDo
  return (
    <section
      id="role"
      aria-labelledby="role-heading"
      className="flex flex-col gap-[clamp(36px,4vw,60px)] bg-white px-gutter py-section"
    >
      <div className="flex flex-col gap-6">
        <h2 id="role-heading" className="section-heading">
          {heading}
        </h2>
        <p className="max-w-[640px] text-pretty text-xl leading-normal">{intro}</p>
      </div>
      {/* The 1px gaps show the grid's own colour, which draws the lines between the cells. */}
      <div className="grid gap-px border border-navy/20 bg-navy/20 sm:grid-cols-2 lg:grid-cols-3">
        {responsibilities.map(({ title, detail }) => (
          <div key={title} className="flex flex-col gap-3.5 bg-white p-[clamp(24px,2.6vw,40px)]">
            <h3 className="text-balance text-[clamp(24px,2vw,30px)] font-[750] leading-[1.15] tracking-[-0.02em]">
              {title}
            </h3>
            <p className="text-pretty text-lg leading-normal">{detail}</p>
          </div>
        ))}
        {/* Sixth cell: completes both the two-column and the three-column grid. */}
        <div className="flex flex-col justify-between gap-7 bg-white p-[clamp(24px,2.6vw,40px)]">
          <div className="flex flex-col gap-3.5">
            <p className="text-balance text-[clamp(24px,2vw,30px)] font-[750] leading-[1.15] tracking-[-0.02em] rtl:leading-[1.4]!">
              {prompt}
            </p>
            <p className="text-pretty text-lg leading-normal">{promptDetail}</p>
          </div>
          <a href="#contact" className="bg-navy px-7 py-4 text-center text-xl font-bold text-white hover:bg-blue focus-visible:outline-navy">
            {content.contactCta}
          </a>
        </div>
      </div>
    </section>
  )
}
