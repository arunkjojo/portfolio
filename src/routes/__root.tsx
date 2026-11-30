import { Outlet, createRootRoute, useRouterState } from '@tanstack/react-router'
import { useEffect } from 'react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import WhatsAppPrompt from '../components/WhatsAppPrompt'
import { LanguageProvider, useTranslation } from '../lib/i18n'

export const Route = createRootRoute({
  component: RootDocument,
})

function RootDocument() {
  return (
    <LanguageProvider>
      <RootDocumentContent />
    </LanguageProvider>
  )
}

function RootDocumentContent() {
  const { language } = useTranslation()
  const location = useRouterState({ select: (s) => s.location })

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
  }, [language])

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.replace(/^#/, ''))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [location.pathname, location.hash])

  return (
    <div className="min-h-screen bg-[var(--bg-base)] flex flex-col font-sans transition-colors duration-300">
      <Header />
      <div className="flex-grow">
        <Outlet />
      </div>
      <Footer />
      <WhatsAppPrompt />
    </div>
  )
}