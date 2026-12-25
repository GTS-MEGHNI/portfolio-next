import type { SiteContent } from '@/lib/content'

export function Journey({ content }: { content: SiteContent }) {
  const { heading, studies, freelance, sadeem } = content.journey
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="flex flex-col gap-[clamp(36px,4vw,60px)] bg-blue px-gutter py-section text-white"
    >
      <h2 id="journey-heading" className="section-heading">
        {heading}
      </h2>
      <div className="flex flex-wrap gap-x-[clamp(40px,7vw,120px)] gap-y-8 text-[clamp(20px,1.75vw,26px)] leading-normal">
        <p className="min-w-0 max-w-[680px] flex-[1_1_340px]">{studies}</p>
        <p className="min-w-0 max-w-[680px] flex-[1_1_340px]">{freelance}</p>
      </div>
      <p className="max-w-[1240px] text-pretty text-[clamp(28px,3.7vw,58px)] font-[650] leading-[1.2] rtl:leading-[1.55]! tracking-[-0.02em]">{sadeem}</p>
    </section>
  )
}
