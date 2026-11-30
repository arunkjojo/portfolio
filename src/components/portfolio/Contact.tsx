import { Globe, Mail, MessageSquareMore, Linkedin } from 'lucide-react'
import { useTranslation } from '../../lib/i18n'
import { profile } from '../../data/portfolio'
import { whatsappUrl } from '../../lib/redirects'

export default function Contact() {
  const { t } = useTranslation()

  const contactItems = [
    {
      label: t.contact.website,
      icon: <Linkedin className="h-5 w-5 text-[var(--lagoon-deep)] flex-shrink-0" />,
      link: profile.linkedin,
      external: true,
      value: <span className="group-hover:underline text-[var(--sea-ink)] font-bold">arunkjojo</span>,
    },
    {
      label: t.contact.email,
      icon: <Mail className="h-5 w-5 text-[var(--lagoon-deep)] flex-shrink-0" />,
      link: `mailto:${profile.email}`,
      external: false,
      value: <span className="group-hover:underline text-[var(--sea-ink)] font-bold break-all">{profile.email}</span>,
    },
    {
      label: t.contact.phone,
      icon: <MessageSquareMore className="h-5 w-5 text-[var(--lagoon-deep)] flex-shrink-0" />,
      link: whatsappUrl(),
      external: true,
      value: (
        <span className="group-hover:underline text-[var(--sea-ink)] font-bold whitespace-nowrap">{profile.phone}</span>
      ),
    },
    {
      label: t.contact.location,
      icon: <Globe className="h-5 w-5 text-[var(--lagoon-deep)] flex-shrink-0" />,
      link: null,
      external: false,
      value: <span className="text-[var(--sea-ink)] font-bold">{t.contact.locationVal}</span>,
    },
  ]

  return (
    <section id="contact" className="scroll-mt-20">
      <div className="flex items-center gap-2 mb-8">
        <Mail className="h-6 w-6 text-[var(--lagoon-deep)]" />
        <h2 className="text-2xl font-bold tracking-tight text-[var(--sea-ink)]">{t.contact.title}</h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {contactItems.map((item) => {
          const cardContent = (
            <>
              <div className="flex items-center gap-2 overflow-hidden">
                {item.icon}
                <span className="text-sm overflow-hidden text-ellipsis">{item.value}</span>
              </div>
              <span className="text-[10px] font-bold text-[var(--sea-ink-soft)] uppercase tracking-wider block">
                {item.label}
              </span>
            </>
          )

          if (!item.link) {
            return (
              <div
                key={item.label}
                className="island-shell p-5 rounded-2xl flex flex-col items-center justify-center text-center gap-2"
              >
                {cardContent}
              </div>
            )
          }

          return (
            <a
              key={item.label}
              href={item.link}
              {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group island-shell p-5 rounded-2xl flex flex-col items-center justify-center text-center gap-2 no-underline"
            >
              {cardContent}
            </a>
          )
        })}
      </div>
    </section>
  )
}