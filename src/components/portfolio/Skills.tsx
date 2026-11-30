import { Cloud, GitBranch, Boxes, Activity, ShieldCheck, Terminal, Database, Sparkles, Wrench } from 'lucide-react'
import type { ReactNode } from 'react'
import { useTranslation } from '../../lib/i18n'
import { skills } from '../../data/portfolio'
import SpeakButton from './SpeakButton'

const ICON_CLASS = 'h-5 w-5 text-[var(--lagoon-deep)]'
// One icon per category, in the same order as `skills` in data/portfolio.ts.
const ICONS: ReactNode[] = [
  <Cloud key="cloud" className={ICON_CLASS} />,
  <GitBranch key="cicd" className={ICON_CLASS} />,
  <Boxes key="containers" className={ICON_CLASS} />,
  <Activity key="monitoring" className={ICON_CLASS} />,
  <ShieldCheck key="security" className={ICON_CLASS} />,
  <Terminal key="scripting" className={ICON_CLASS} />,
  <Database key="stack" className={ICON_CLASS} />,
  <Sparkles key="ai" className={ICON_CLASS} />,
]

export default function Skills() {
  const { t } = useTranslation()

  const speakText = `${t.skills.title}. ${skills.map((g) => `${g.category}: ${g.items.join(', ')}`).join('. ')}`

  return (
    <section id="skills" className="mb-16 scroll-mt-20">
      <div className="flex items-center gap-3 mb-8">
        <Wrench className="h-6 w-6 text-[var(--lagoon-deep)]" />
        <h2 className="text-2xl font-bold tracking-tight text-[var(--sea-ink)]">{t.skills.title}</h2>
        <SpeakButton text={speakText} lang="en" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" lang="en">
        {skills.map((group, idx) => (
          <div key={group.category} className="island-shell p-6 rounded-2xl">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-[var(--line)]">
              {ICONS[idx]}
              <h3 className="text-base font-bold text-[var(--sea-ink)]">{group.category}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span key={skill} className="text-xs font-medium text-[var(--sea-ink)] bg-[var(--chip-bg)] border border-[var(--chip-line)] px-2.5 py-1 rounded-lg">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
