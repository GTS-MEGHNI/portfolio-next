import { ExternalLink } from '@/components/ui/external-link'

export function Journey() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="flex flex-col gap-[clamp(36px,4vw,60px)] bg-blue px-gutter py-section text-white"
    >
      <h2 id="journey-heading" className="section-heading">
        My journey
      </h2>
      <div className="flex flex-wrap gap-x-[clamp(40px,7vw,120px)] gap-y-8 text-[clamp(20px,1.75vw,26px)] leading-normal">
        <p className="min-w-0 max-w-[680px] flex-[1_1_340px]">
          I studied computer science at Houari Boumediene University in Algiers, then stayed for a master’s in
          artificial intelligence. My research, at the CERIST research center, used deep learning to predict how often
          scientific articles would be cited.
        </p>
        <p className="min-w-0 max-w-[680px] flex-[1_1_340px]">
          From 2020 to 2022 I also worked as a freelancer, leading the backend of three platforms. One of them,{' '}
          <ExternalLink href="https://sihaclub.com/">Sihaclub</ExternalLink>, offers personalized nutrition programs and
          grew past a thousand users. The other two were Jexury, an online jewelry store, and Numisky, a tourism site
          for Algeria. At the end of 2023 I took a short contract at Felhanout, where I led the backend and guided its
          developers.
        </p>
      </div>
      <p className="max-w-[1240px] text-pretty text-[clamp(28px,3.7vw,58px)] font-[650] leading-[1.2] tracking-[-0.02em]">
        I joined Sadeem in April 2024 to work on full&#8209;stack projects. As they grew, I took on the architecture,
        then the production servers. Today I am the Technical Director, responsible for everything technical.
      </p>
    </section>
  )
}
