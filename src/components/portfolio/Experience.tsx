import { Briefcase } from 'lucide-react'
import { useTranslation } from '../../lib/i18n'
import { experience } from '../../data/portfolio'
import SpeakButton from './SpeakButton'

export default function Experience() {
  const { t } = useTranslation()

  return (
    <section id="experience" className="mb-16 scroll-mt-20">
      <div className="flex items-center gap-2 mb-8">
        <Briefcase className="h-6 w-6 text-[var(--lagoon-deep)]" />
        <h2 className="text-2xl font-bold tracking-tight text-[var(--sea-ink)]">{t.experience.title}</h2>
      </div>

      <div className="relative border-l border-[var(--line)] ml-4 pl-6 md:pl-8 space-y-12">
        {experience.map((role) => (
          <div key={`${role.company}-${role.period}`} className="relative" lang="en">
            <div className="absolute -left-[31px] md:-left-[39px] top-1.5 h-4 w-4 rounded-full bg-[var(--lagoon)] border-4 border-[var(--bg-base)] shadow-sm" />

            <div className="island-shell p-6 rounded-2xl animate-fade-in">
              <div className="flex justify-between items-start gap-4 mb-3">
                <div>
                  <span className="text-xs font-bold text-[var(--lagoon-deep)] uppercase tracking-wider block mb-1">
                    {role.period}
                  </span>
                  <h3 className="text-lg font-bold text-[var(--sea-ink)] leading-tight">
                    {role.title}{' '}
                    <span className="text-[var(--sea-ink-soft)] text-sm font-normal">&mdash;</span>{' '}
                    <span className="text-[var(--lagoon-deep)] font-semibold">{role.company}</span>
                  </h3>
                </div>
                <div className="flex-shrink-0">
                  <SpeakButton
                    text={`${role.title} at ${role.company}. ${role.highlights.join(' ')}`}
                    lang="en"
                  />
                </div>
              </div>
              <span className="text-xs text-[var(--sea-ink-soft)] block mb-4">{role.location}</span>
              <ul className="list-disc pl-5 space-y-2 text-sm text-[var(--sea-ink-soft)]">
                {role.highlights.map((hl) => (
                  <li key={hl}>{hl}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
