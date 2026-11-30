import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  RESUME_PATH,
  certifications,
  education,
  experience,
  metrics,
  profile,
  projects,
  skills,
} from './portfolio'

const everything = JSON.stringify({ profile, metrics, certifications, experience, skills, projects, education })

describe('portfolio data', () => {
  it('points the resume link at a file in public/docs', () => {
    expect(existsSync(resolve(__dirname, '../../public', RESUME_PATH.slice(1)))).toBe(true)
  })

  it('uses the Senior DevOps headline and resume metrics', () => {
    expect(profile.headline).toBe('Senior DevOps Engineer | Cloud Infrastructure, CI/CD & Release Automation')
    expect(metrics.map((m) => m.value)).toEqual(['5+ Yrs', '35%', '99.5%', '25–30%'])
  })

  it('has exactly 8 skill categories', () => {
    expect(skills).toHaveLength(8)
  })

  it.each(['Istio', 'FluxCD', 'ArgoCD', 'Ansible', 'GCP', 'Grafana', 'B2B Testing', 'SSD Development'])(
    'does not claim %s',
    (banned) => {
      expect(everything).not.toContain(banned)
    },
  )

  it('lists the experience timeline in resume order', () => {
    expect(experience.map((r) => r.period)).toEqual([
      'Aug 2026 – Present',
      'Sep 2025 – Jul 2026',
      'Jun 2024 – Aug 2025',
      'Oct 2022 – Jun 2024',
      'Apr 2022 – Sep 2022',
      'Jan 2020 – Mar 2022',
    ])
  })

  it('attributes certifications to the right issuers', () => {
    const issuer = (needle: string) => certifications.find((c) => c.title.includes(needle))?.issuer
    expect(issuer('AZ-400')).toBe('Microsoft')
    expect(issuer('KCSA')).toBe('The Linux Foundation (CNCF)')
    expect(issuer('Back-End Development with .NET')).toBe('Microsoft')
  })

  it('has four case studies including helplineKerala', () => {
    expect(projects).toHaveLength(4)
    expect(projects.find((p) => p.name.startsWith('helplineKerala'))?.link).toBe(
      'https://github.com/arunkjojo/helplineKerala',
    )
  })

  it('describes the degree', () => {
    expect(education.score).toBe('67.24%')
  })
})
