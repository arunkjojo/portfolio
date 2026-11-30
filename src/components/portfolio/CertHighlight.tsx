import { useRef } from 'react'
import type { PointerEvent } from 'react'
import { ArrowUpRight, ShieldCheck } from 'lucide-react'
import { useTranslation } from '../../lib/i18n'
import { pursuing } from '../../data/portfolio'

const MAX_TILT_DEG = 6

export default function CertHighlight() {
  const { t } = useTranslation()
  const cardRef = useRef<HTMLDivElement>(null)

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    el.style.setProperty('--tilt-x', `${(-y * MAX_TILT_DEG * 2).toFixed(2)}deg`)
    el.style.setProperty('--tilt-y', `${(x * MAX_TILT_DEG * 2).toFixed(2)}deg`)
  }

  const onPointerLeave = () => {
    cardRef.current?.style.setProperty('--tilt-x', '0deg')
    cardRef.current?.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <section aria-labelledby="pursuing-title" className="cert-3d-scene mb-16">
      <div ref={cardRef} className="cert-3d-card" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
        <div className="cert-3d-inner flex flex-col gap-5 p-6 md:p-8">
          <p id="pursuing-title" className="island-kicker m-0">{t.certifications.pursuing}</p>
          <ul className="m-0 grid list-none gap-5 p-0 md:grid-cols-2">
            {pursuing.map((cert) => (
              <li key={cert.title} className="flex items-start gap-4" lang="en">
                <div className="cert-3d-icon flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl">
                  <ShieldCheck className="h-7 w-7 text-[var(--lagoon-deep)]" aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <h2 className="mb-1 text-lg font-bold leading-snug text-[var(--sea-ink)] md:text-xl">{cert.title}</h2>
                  <p className="m-0 mb-2 text-sm text-[var(--sea-ink-soft)]">{cert.issuer}</p>
                  {cert.url && (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--chip-line)] bg-[var(--chip-bg)] px-3 py-1.5 text-xs font-bold text-[var(--lagoon-deep)] no-underline transition hover:bg-[var(--link-bg-hover)]"
                    >
                      {cert?.button ?? 'View'}
                      <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
