// Single source of truth for profile content. Consumed by `/` and `/about`.
// Facts mirror public/docs/Arun_Jojo_Senior_DevOps_Engineer_Cloud_CICD_Resume.pdf.
// UI chrome (nav labels, section titles, bio prose) stays in src/lib/i18n.tsx.

export const RESUME_PATH = '/docs/Arun_Jojo_Senior_DevOps_Engineer_Cloud_CICD_Resume.pdf'

export const profile = {
  name: 'Arun Jojo',
  headline: 'Senior DevOps Engineer | Cloud Infrastructure, CI/CD & Release Automation',
  positioning:
    '1+ year of dedicated DevOps, Cloud Infrastructure & Release Engineering experience, backed by 5+ years of enterprise full-stack software engineering.',
  location: 'Ernakulam, Kerala, India',
  email: 'arunkjojo@gmail.com',
  phone: '+91 94002 47717',
  linkedin: 'https://www.linkedin.com/in/arunkjojo',
  github: 'https://github.com/arunkjojo',
  site: 'https://arunkjojo.vercel.app',
} as const

export const metrics = [
  { value: '5+ Yrs', label: 'Engineering Experience', desc: '1+ yr DevOps, 5+ yrs Full-Stack' },
  { value: '35%', label: 'Less Manual Toil', desc: 'CI/CD, GitOps & Python/Bash automation' },
  { value: '99.5%', label: 'Production Uptime', desc: 'Sustained across production systems' },
  { value: '25–30%', label: 'Higher Delivery Velocity', desc: 'Automation & AI-augmented workflows' },
] as const

export interface Certification {
  title: string
  issuer: string
  status?: 'Pursuing'
  /** Shown in the highlight card on `/`. */
  highlight?: boolean
  url?: string
  button?: string
}

export const certifications: Certification[] = [
  {
    title: 'Microsoft Certified: DevOps Engineer Expert (AZ-400)',
    issuer: 'Microsoft',
    status: 'Pursuing',
    highlight: true,
    url: 'https://learn.microsoft.com/credentials/certifications/devops-engineer/',
    button: 'Microsoft AZ-400'
  },
  {
    title: 'Kubernetes and Cloud Native Security Associate (KCSA)',
    issuer: 'The Linux Foundation (CNCF)',
    status: 'Pursuing',
    highlight: true,
    url: 'https://training.linuxfoundation.org/certification/kubernetes-and-cloud-native-security-associate-kcsa/',
    button: 'Linux Foundation'
  },
  { title: 'DevOps Engineer', issuer: 'KodeKloud' },
  { title: 'Introduction to DevOps', issuer: 'IBM' },
  { title: 'AI Infrastructure: Introduction to AI Hypercomputer', issuer: 'Google Cloud' },
  { title: 'CI/CD DevOps with GitHub & GitHub Copilot', issuer: 'GitHub / Microsoft' },
  { title: 'ASP.NET Core 9 Web API & Back-End Development with .NET', issuer: 'Microsoft' },
  { title: 'Claude Code in Action / Claude Agentic Skill / Claude on Google Cloud', issuer: 'Anthropic' },
  { title: 'Claude Code: Software Engineering with Generative AI Agents', issuer: 'Vanderbilt University' },
]

export interface Role {
  title: string
  company: string
  location: string
  period: string
  highlights: string[]
}

export const experience: Role[] = [
  {
    title: 'Senior Software Engineer (DevOps & Release Engineering)',
    company: 'Gesher Technologies',
    location: 'Ernakulam (Remote)',
    period: 'Aug 2026 – Present',
    highlights: [
      'Designed and maintained automated CI/CD and GitOps release pipelines using Azure DevOps, GitHub Actions, Docker, and Helm, with Canary, Blue-Green, and rollback workflows behind automated approval gates.',
      'Provisioned and managed Kubernetes/K3s workloads (namespaces, services, deployments, ingress, auto-scaling) alongside repeatable Terraform infrastructure, enforcing RBAC least-privilege access.',
      'Implemented Prometheus monitoring, logging, and alerting plus Python and Bash automation for scheduled database maintenance, cutting manual deployment toil by 35% and speeding up incident RCA.',
      'Embedded unit, integration, and E2E quality gates in CI/CD while building ASP.NET Core v9 Web API microservices, PostgreSQL schemas, and Next.js / TypeScript frontends.',
    ],
  },
  {
    title: 'Independent DevOps & Cloud-Native Engineering',
    company: 'Self-Employed (Upskilling & Production Lab)',
    location: 'Remote',
    period: 'Sep 2025 – Jul 2026',
    highlights: [
      'Architected and operated a GitOps-driven, multi-tenant virtual-domain platform on a self-managed Linux VPS running K3s and Helm, secured with Kubernetes RBAC and hardened SSH access.',
      "Automated wildcard and custom-domain SSL/TLS issuance and renewal with cert-manager and Let's Encrypt, with Prometheus metrics for cluster and workload observability.",
      'Completed hands-on AZ-400, KCSA, Terraform, Docker, and Linux administration labs (KodeKloud) while benchmarking Claude Code and GitHub Copilot workflows for a 30% velocity boost.',
    ],
  },
  {
    title: 'Senior Developer (Release & Deployment Operations)',
    company: 'BCT Consulting & IKM',
    location: 'Thiruvananthapuram (Hybrid)',
    period: 'Jun 2024 – Aug 2025',
    highlights: [
      'Owned release engineering, application onboarding, and multi-environment deployments for K-smart and K-suite (Information Kerala Mission), enforcing multi-tenant isolation, access controls, and high availability.',
      'Built staging and production deployment gates in GitHub Actions with DevSecOps controls: SAST, container vulnerability scanning, and secrets management.',
      'Standardized GitHub Copilot and AI-assisted practices across teams, lifting delivery velocity by 25% while keeping enterprise SDLC compliance.',
    ],
  },
  {
    title: 'Full-Stack Developer',
    company: 'Inlux Intelligence',
    location: 'Kasaragod (Hybrid)',
    period: 'Oct 2022 – Jun 2024',
    highlights: [
      'Streamlined trunk-based branching, automated CI validation checks, and pull request governance to reduce release defects.',
      'Optimized PostgreSQL and MongoDB schemas and Node.js / Express / PHP services, cutting complex query latency by 40%.',
      'Engineered high-concurrency WebSockets layers and troubleshot cross-layer bottlenecks for real-time synchronization.',
    ],
  },
  {
    title: 'Jr. React Developer',
    company: '2Hats Logic Solutions',
    location: 'Ernakulam (Hybrid)',
    period: 'Apr 2022 – Sep 2022',
    highlights: [
      'Managed production health, incident troubleshooting, and client-side monitoring for real-time speech translation and e-commerce platforms.',
      'Shipped cross-platform PWAs and Trusted Web Activities (TWA) with React, driving a 40% increase in mobile user retention.',
    ],
  },
  {
    title: 'React-PHP Developer',
    company: 'Inlux Intelligence',
    location: 'Kasaragod (Remote)',
    period: 'Jan 2020 – Mar 2022',
    highlights: [
      'Owned end-to-end SDLC delivery through Firebase and Google Play Store (TWA) deployments for React.js, PHP REST API, and MySQL systems, maintaining 99.5% production uptime.',
    ],
  },
]

export interface SkillCategory {
  category: string
  items: string[]
}

export const skills: SkillCategory[] = [
  {
    category: 'Cloud, Infrastructure & IaC',
    items: ['Microsoft Azure', 'AWS', 'Self-Managed Linux VPS', 'Hybrid Cloud', 'Terraform (Modules, Remote State, Workspaces)'],
  },
  {
    category: 'CI/CD, GitOps & Release Management',
    items: [
      'Azure DevOps Pipelines',
      'GitHub Actions',
      'GitOps Workflows',
      'Deployment Gates & Approvals',
      'Canary & Blue-Green',
      'Rollback Strategies',
      'Application Onboarding',
      'Trunk-Based Development',
    ],
  },
  {
    category: 'Containers & Orchestration',
    items: [
      'Docker (Multi-Stage Builds)',
      'Kubernetes (K8s / K3s)',
      'Helm Charts',
      'Ingress & HPA Auto-Scaling',
      'Multi-Tenant Virtual-Domain Routing',
      'High Availability',
    ],
  },
  {
    category: 'Monitoring, Observability & SRE',
    items: ['Prometheus', 'Datadog', 'Logging/Metrics/Alerting', 'Incident Response', 'Root Cause Analysis (RCA)', 'SLO/SLA Awareness'],
  },
  {
    category: 'DevSecOps & Cloud Security',
    items: [
      'Kubernetes RBAC',
      'SSH Hardening',
      "cert-manager & Let's Encrypt (SSL/TLS)",
      'Secrets Management',
      'Container Vulnerability Scanning',
      'SAST',
      'IAM Least-Privilege',
      'Network Policies',
    ],
  },
  {
    category: 'OS, Scripting & Automation',
    items: ['Linux Administration & Troubleshooting', 'Bash / Shell Scripting', 'Python', 'Go', 'YAML / JSON', 'Git Workflows'],
  },
  {
    category: 'Application Stack & Databases',
    items: [
      'ASP.NET Core v9 Web API',
      'Node.js',
      'Express.js',
      'Next.js',
      'React.js',
      'TypeScript',
      'Core PHP',
      'RESTful APIs',
      'WebSockets',
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Firebase',
    ],
  },
  {
    category: 'AI-Augmented Engineering',
    items: [
      'GitHub Copilot',
      'Claude Code',
      'Cursor AI',
      'Google Gemini',
      'Spec-Driven Development (SDD)',
      'Automated Pipeline & Test Scaffolding',
    ],
  },
]

export interface CaseStudy {
  name: string
  problem: string
  architecture: string[]
  outcome: string
  stack: string[]
  link?: string
}

export const projects: CaseStudy[] = [
  {
    name: 'GitOps Multi-Tenant Virtual-Domain Platform',
    problem: 'Host many tenant domains on one self-managed server without per-tenant manual setup, certificate toil, or shared-access risk.',
    architecture: [
      'Linux VPS with hardened SSH',
      'K3s cluster, Helm releases via GitOps',
      'Ingress routes each virtual domain to its tenant namespace',
      "cert-manager + Let's Encrypt issue and renew SSL/TLS",
      'Kubernetes RBAC isolates tenants; Prometheus observes workloads',
    ],
    outcome: 'Repeatable tenant onboarding with automated certificate lifecycles and least-privilege access.',
    stack: ['Linux VPS', 'K3s', 'Helm', "cert-manager / Let's Encrypt", 'RBAC', 'SSH', 'Prometheus'],
  },
  {
    name: 'Enterprise Zero-Downtime CI/CD & DevSecOps Pipelines',
    problem: 'Releases were manual and regression-prone across multiple environments.',
    architecture: [
      'Commit triggers Azure DevOps / GitHub Actions build and test',
      'SAST and container scanning gate the pipeline',
      'Docker images deployed with Helm; Terraform provisions infrastructure',
      'Approval gates, Canary / Blue-Green rollout, automated rollback',
    ],
    outcome: '35% less manual toil and 99.5% production uptime.',
    stack: ['Azure DevOps', 'GitHub Actions', 'Docker', 'Terraform', 'Helm', 'SAST', 'Container Scanning'],
  },
  {
    name: 'helplineKerala — Multi-Tenant Marketplace PWA',
    problem: 'Connect people with local help services through one installable app serving multiple tenants.',
    architecture: [
      'React.js PWA client, packaged for Google Play as a TWA',
      'PHP REST API',
      'MySQL multi-tenant data model',
    ],
    outcome: 'Production marketplace PWA built and shipped end to end.',
    stack: ['React.js', 'PHP REST API', 'MySQL'],
    link: 'https://github.com/arunkjojo/helplineKerala',
  },
  {
    name: 'IIoT Live Telemetry & Monitoring Dashboard',
    problem: 'Show high-frequency industrial telemetry live without slow historical queries.',
    architecture: [
      'Devices stream events into a Node.js service',
      'WebSockets push updates to the React.js dashboard',
      'PostgreSQL stores readings behind optimized queries',
      'Docker packages the services',
    ],
    outcome: '40% lower query latency.',
    stack: ['Node.js', 'WebSockets', 'PostgreSQL', 'React.js', 'Docker'],
  },
]

export const education = {
  degree: 'B.Sc. Computer Science',
  school: 'Kannur University (College of Applied Science IHRD Manjeshwar), Kasaragod',
  period: '2018 – 2021',
  score: '67.24%',
  bullets: ['Score: 67.24%', 'Winner, "Best Coder" at ZEITGEIST'],
}

/** Capabilities listed on /about, derived from the skill categories. */
export const capabilities = skills.map((s) => `${s.category}: ${s.items.slice(0, 4).join(', ')}`)

export const pursuing = certifications.filter((c) => c.highlight)
