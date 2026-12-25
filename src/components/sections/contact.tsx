import { ExternalLink } from '@/components/ui/external-link'
import { COMPANY, SITE, SOCIAL } from '@/lib/constants'

export function Contact() {
  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="flex flex-col gap-10 bg-navy px-gutter pb-8 pt-section text-white"
    >
      <h2 id="contact-heading" className="section-heading">
        Contact
      </h2>
      <div className="flex flex-col gap-3">
        <p className="max-w-[620px] text-[clamp(20px,1.7vw,24px)] leading-[1.45]">
          Write to me about a project you want to discuss with Sadeem, or about a technical question.
        </p>
        <a
          href={`mailto:${SITE.email}`}
          className="link max-w-full self-start py-2.5 text-[clamp(24px,5.2vw,84px)] font-[750] leading-[1.2] tracking-[-0.03em] wrap-anywhere"
        >
          {SITE.email}
        </a>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1 border-t border-sky pt-5 text-base font-semibold">
        <p>
          {SITE.name}, {SITE.role} at {COMPANY.name}
        </p>
        <div className="flex flex-wrap gap-x-7">
          <a href={SOCIAL.resume} download="Mohamed-El-Amine-Meghni-CV.pdf" className="link py-2.5">
            Download my CV (PDF)
          </a>
          <ExternalLink href={SOCIAL.linkedin} className="py-2.5">
            LinkedIn
          </ExternalLink>
        </div>
      </div>
    </footer>
  )
}
