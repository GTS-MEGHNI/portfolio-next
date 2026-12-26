import type { SiteContent } from '@/lib/content'

export function Journey({ content }: { content: SiteContent }) {
  const { heading, chapters } = content.journey
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      // Same ground as the section above, so a full top padding would double the gap.
      className="flex flex-col gap-[clamp(44px,6vw,96px)] bg-white px-gutter pb-section pt-[clamp(24px,3vw,44px)]"
    >
      <h2 id="journey-heading" className="section-heading">
        {heading}
      </h2>
      <ol className="flex flex-col gap-[clamp(64px,9vw,144px)]">
        {chapters.map(({ period, title, text }) => (
          // One third and two thirds, in line with the columns of the grid above.
          <li key={title} className="grid gap-x-12 gap-y-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <div className="flex flex-col gap-1.5">
              <h3 className="text-balance text-[clamp(24px,2vw,30px)] font-[750] leading-[1.15] tracking-[-0.02em]">
                {title}
              </h3>
              <p className="text-lg leading-normal">{period}</p>
            </div>
            <div className="flex max-w-[760px] flex-col gap-5 text-pretty text-[clamp(18px,1.5vw,22px)] leading-[1.6]">
              {text.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
