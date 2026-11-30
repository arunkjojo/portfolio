import { createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react'
import Hero from '../components/portfolio/Hero'
import Stats from '../components/portfolio/Stats'
import CertHighlight from '../components/portfolio/CertHighlight'
import Experience from '../components/portfolio/Experience'
import Projects from '../components/portfolio/Projects'
import Skills from '../components/portfolio/Skills'
import Certifications from '../components/portfolio/Certifications'
import Education from '../components/portfolio/Education'
import Contact from '../components/portfolio/Contact'
import { profile } from '../data/portfolio'

export const Route = createFileRoute('/')({ component: App })

function App() {
  useEffect(() => {
    document.title = `Arun Jojo | ${profile.headline.replace('|', '-')}`
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', 'https://arunkjojo.vercel.app/')
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', 'https://arunkjojo.vercel.app/')
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )
    document.querySelectorAll('.scroll-fade-in').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <main className="page-wrap px-4 pb-16 pt-16 overflow-x-hidden">
      <div className="scroll-fade-in">
        <Hero />
      </div>
      <div className="scroll-fade-in">
        <Stats />
      </div>
      <div className="scroll-fade-in">
        <CertHighlight />
      </div>
      <div className="scroll-fade-in">
        <Experience />
      </div>
      <div className="scroll-fade-in">
        <Skills />
      </div>
      <div className="scroll-fade-in">
        <Certifications />
      </div>
      <div className="scroll-fade-in">
        <Projects />
      </div>
      <div className="scroll-fade-in">
        <Education />
      </div>
      <div className="scroll-fade-in">
        <Contact />
      </div>
    </main>
  )
}