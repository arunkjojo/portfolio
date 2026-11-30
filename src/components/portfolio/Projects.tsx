import { Github, Terminal } from 'lucide-react'
import { useTranslation } from '../../lib/i18n'
import { projects } from '../../data/portfolio'
import SpeakButton from './SpeakButton'

export default function Projects() {
  const { t } = useTranslation()

  return (
    <section id="projects" className="mb-16 scroll-mt-20">
      <div className="flex items-center gap-2 mb-8">
        <Terminal className="h-6 w-6 text-[var(--lagoon-deep)]" />
        <h2 className="text-2xl font-bold tracking-tight text-[var(--sea-ink)]">{t.projects.title}</h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((proj) => (
          <article key={proj.name} lang="en" className="island-shell feature-card rounded-2xl p-6 flex flex-col justify-between gap-4 animate-fade-in">
            <div>
              <div className="flex justify-between items-start gap-4 mb-3">
                <h3 className="text-lg font-bold leading-snug text-[var(--sea-ink)]">{proj.name}</h3>
                <div className="flex-shrink-0">
                  <SpeakButton
                    text={`${proj.name}. ${proj.problem} ${proj.architecture.join('. ')}. ${proj.outcome}`}
                    lang="en"
                  />
                </div>
              </div>

              <p className="text-sm text-[var(--sea-ink-soft)] mb-3 leading-relaxed">
                <strong className="text-[var(--sea-ink)]">{t.projects.problem}: </strong>
                {proj.problem}
              </p>

              <p className="mb-1 text-sm font-bold text-[var(--sea-ink)]">{t.projects.architecture}</p>
              <ol className="mb-3 list-decimal space-y-1 pl-5 text-sm leading-relaxed text-[var(--sea-ink-soft)]">
                {proj.architecture.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>

              <p className="text-sm text-[var(--sea-ink-soft)] leading-relaxed">
                <strong className="text-[var(--sea-ink)]">{t.projects.outcome}: </strong>
                {proj.outcome}
              </p>
            </div>

            <div>
              <div className="flex flex-wrap gap-1.5">
                <span className="sr-only">{t.projects.stack}:</span>
                {proj.stack.map((tag) => (
                  <span key={tag} className="text-[10px] font-bold text-[var(--sea-ink-soft)] bg-[var(--chip-bg)] border border-[var(--chip-line)] px-2 py-0.5 rounded-full uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
              {proj.link && (
                <a
                  href={proj.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-[var(--lagoon-deep)]"
                >
                  <Github className="h-4 w-4" /> {t.projects.viewSource}
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
