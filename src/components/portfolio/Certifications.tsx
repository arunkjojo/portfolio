import { Award } from 'lucide-react'
import { useTranslation } from '../../lib/i18n'
import { certifications } from '../../data/portfolio'

export default function Certifications() {
  const { t } = useTranslation()

  return (
    <section id="certifications" className="mb-16 scroll-mt-20">
      <div className="flex items-center gap-2 mb-8">
        <Award className="h-6 w-6 text-[var(--lagoon-deep)]" />
        <h2 className="text-2xl font-bold tracking-tight text-[var(--sea-ink)]">{t.certifications.title}</h2>
      </div>

      <div className="island-shell rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="demo-table text-left">
            <thead>
              <tr>
                <th>{t.certifications.headers.name}</th>
                <th>{t.certifications.headers.issuer}</th>
              </tr>
            </thead>
            <tbody>
              {certifications.map((cert) => (
                <tr key={cert.title} lang="en">
                  <td className="font-bold text-[var(--sea-ink)] text-sm">{cert.title}</td>
                  <td className="text-[var(--sea-ink-soft)] text-sm">{cert.issuer}
                    {cert.status && (
                      <span className="ml-2 rounded-full border border-[var(--chip-line)] bg-[var(--chip-bg)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--lagoon-deep)]">
                        {t.certifications.pursuing}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
