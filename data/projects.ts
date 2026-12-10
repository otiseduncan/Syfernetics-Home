export type Project = {
  slug: string
  title: string
  category: string
  description: string
  stack: string[]
  href?: string
  liveUrl?: string
  repoUrl?: string
  ctaLabel?: string
  liveLabel?: string
  repoLabel?: string
  imageSrc?: string
  imageAlt?: string
  imageFit?: 'cover' | 'contain'
  showVisualPlaceholder?: boolean
}

export const projects: Project[] = [
  {slug:'x',title:'X / Conductor',category:'AI Research',description:'The evolution of our local-first assistant and digital human research.',stack:['Local AI','Voice','Agent Orchestration'],href:'/projects/x',imageSrc:'/images/conductor-cyra-production.webp',imageAlt:'CYRA in the Conductor desktop interface',ctaLabel:'Meet X'},
  {
    slug: 'calibration-iq',
    title: 'Calibration IQ',
    category: 'Automotive Operations / Workflow Engineering',
    description: 'A repair-order workflow for production schedules, vehicle documents and ADAS calibration planning.',
    stack: ['Repair Operations', 'Document Workflows', 'ADAS'],
    href: '/projects/calibration-iq',
    imageSrc: '/images/archive/calibration-iq.svg',
    imageAlt: 'Illustrated Calibration IQ workflow',
    imageFit: 'contain',
    ctaLabel: 'Explore Calibration IQ',
  },
  {
    slug: 'axiom',
    title: 'AXIOM',
    category: 'Artificial Intelligence / Research & Development',
    description: 'An earlier experimental local-first AI assistant that explored voice interaction, persistent memory, research tools and computer-assisted workflows on consumer hardware.',
    stack: ['Local AI', 'Agent Workflows', 'Voice', 'Research'],
    href: '/projects/axiom', imageSrc: '/images/x-full-body.webp', imageAlt: 'AXIOM X avatar research render',
    ctaLabel: 'Explore AXIOM →',
  },
  {
    slug: 'baldwin-minute-watch',
    title: 'Baldwin Minute Watch',
    category: 'Civic Technology / Digital Journalism',
    description: 'A regional digital news platform focused on public records, community reporting and accessible local government information in Middle Georgia.',
    stack: ['Digital Publishing', 'Cloudflare', 'Public Information'],
    href: '/projects/baldwin-minute-watch', imageSrc:'/images/editorial/baldwin-minute-watch-newsroom.webp', imageAlt:'Authentic Baldwin and Putnam editions of Baldwin Minute Watch',
    ctaLabel: 'Explore the platform →',
  },
  {
    slug: '1776-forge',
    title: '1776 FORGE',
    category: 'Civic Technology / Data Systems',
    description: 'Fellowship for Open Records and Government Examination: a public-records research system supporting document organization, retrieval and evidence-based reporting.',
    stack: ['Cloudflare Workers', 'D1', 'Document Research'],
    href: '/projects/1776-forge', imageSrc:'/images/editorial/1776-forge-records-desk.webp', imageAlt:'Public Baldwin County budget and millage documents',
    ctaLabel: 'Explore FORGE →',
  },
  {
    slug: 'xoduz-ai-avatar-console',
    title: 'Xoduz AI Avatar Console',
    category: 'Local AI / Web App / Workflow System',
    description:
      'An early local-first AI assistant console prototype with chat, voice/avatar presentation, memory planning, runtime checks, and workflow automation architecture — built as a Syfernetics proof-of-capability project.',
    stack: ['Local AI', 'Web App', 'Workflow Automation', 'UI/UX'],
    href: '/projects/xoduz-ai-avatar-console',
    ctaLabel: 'View project details →',
    imageSrc: '/images/projects/xoduz-ai-avatar-console.png',
    imageAlt: 'Xoduz AI Avatar Console interface preview',
    imageFit: 'contain',
  },
  {
    slug: 'syfernetics-website-rebuild',
    title: 'Syfernetics Website Rebuild',
    category: 'Business Website / SEO',
    description:
      'A complete business-site rebuild focused on service clarity, local SEO structure, pricing visibility, contact flow, and customer-facing credibility for a practical technology brand.',
    stack: [
      'Next.js',
      'React',
      'Tailwind CSS',
      'Local SEO',
      'Service Positioning',
    ],
    liveUrl: 'https://www.syfernetics.com/',
    repoUrl: 'https://github.com/otiseduncan/Syfernetics-Home',
    liveLabel: 'Open live site ↗',
    repoLabel: 'Open repo ↗',
    imageSrc: '/images/projects/syfernetics-website.png',
    imageAlt: 'Syfernetics website project preview',
    imageFit: 'contain',
  },
  {
    slug: 'soggy-doggy-grooming',
    title: 'Soggy Doggy Grooming',
    category: 'Small Business Website',
    description:
      'A small business website project focused on friendly branding, clear service information, customer booking flow, and an affordable path to getting a professional web presence online.',
    stack: ['Web Design', 'Responsive Layout', 'Forms', 'GitHub Pages'],
    liveUrl: 'https://otiseduncan.github.io/soggydoggy/',
    repoUrl: 'https://github.com/otiseduncan/soggydoggy',
    liveLabel: 'Open live site ↗',
    repoLabel: 'Open repo ↗',
    imageSrc: '/images/projects/soggy-doggy-website.png',
    imageAlt: 'Soggy Doggy Grooming website project preview',
    imageFit: 'contain',
  },
  {
    slug: 'fuze-boxx-website',
    title: 'FUZE Boxx Website',
    category: 'Mobile ADAS / Diagnostics Website',
    description:
      'A website project for FUZE Boxx focused on practical service communication, stronger visual credibility, and cleaner customer-facing structure.',
    stack: ['Web Design', 'Responsive Layout', 'Service Messaging', 'GitHub Pages'],
    liveUrl: 'https://otiseduncan.github.io/fuze-boxx-website/',
    repoUrl: 'https://github.com/otiseduncan/fuze-boxx-website',
    liveLabel: 'Open live site ↗',
    repoLabel: 'Open repo ↗',
    imageSrc: '/images/projects/fuze-boxx-website.png',
    imageAlt: 'Fuze Boxx website project preview',
    imageFit: 'contain',
  },
  {
    slug: 'katiebugs-country-kitchen',
    title: "Katie Bug's Country Kitchen",
    category: 'Restaurant / Product Website Mockup',
    description:
      'A restaurant-style small business website project focused on local branding, menu and service clarity, warm visual presentation, and a cleaner online presence for customers browsing before they visit.',
    stack: [
      'Web Design',
      'Responsive Layout',
      'Local Business Branding',
      'GitHub Pages',
    ],
    liveUrl: 'https://otiseduncan.github.io/katiebugs-country-kitchen/',
    repoUrl: 'https://github.com/otiseduncan/katiebugs-country-kitchen',
    liveLabel: 'Open live site ↗',
    repoLabel: 'Open repo ↗',
    imageSrc: '/images/projects/katiebugs-country-kitchen.png',
    imageAlt: "Katie Bug's Country Kitchen website project preview",
    imageFit: 'contain',
  },
  {
    slug: 'financial-tracker',
    title: 'Financial Tracker App',
    category: 'Dashboard / GitHub Repo',
    description:
      'A finance-focused app project built around clear data flow, practical dashboard views, API integration planning, and a user interface designed to make financial information easier to understand.',
    stack: ['React', 'Dashboard UI', 'Data Modeling', 'API Planning'],
    repoUrl: 'https://github.com/otiseduncan/Financial-Tracker',
    repoLabel: 'Open repo ↗',
  },
  {
    slug: 'fieldops-iq-mvp',
    title: 'FieldOps-IQ MVP',
    category: 'Workflow Platform / GitHub Repo',
    description:
      'A workflow MVP focused on field-service operations with role-aware status flow, request handling, and practical coordination visibility.',
    stack: [
      'Workflow Design',
      'Role-Based Views',
      'Job Tracking',
      'MVP Delivery',
    ],
    repoUrl: 'https://github.com/otiseduncan/fieldops-iq-mvp',
    repoLabel: 'Open repo ↗',
  },
]

