import { Zap } from 'lucide-react'
import { metrics } from '../../data/portfolio'

export default function Stats() {
  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-16" lang="en">
      {metrics.map((stat) => (
        <div
          key={stat.label}
          className="island-shell feature-card rounded-2xl p-6 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-3 opacity-10">
            <Zap className="h-12 w-12 text-[var(--lagoon-deep)]" />
          </div>
          <div className="text-3xl font-black text-[var(--lagoon-deep)] mb-1">{stat.value}</div>
          <div className="text-sm font-bold text-[var(--sea-ink)] mb-1">{stat.label}</div>
          <div className="text-xs text-[var(--sea-ink-soft)]">{stat.desc}</div>
        </div>
      ))}
    </section>
  )
}
