import CardShell from '@/components/CardShell'
import PageShell from '@/components/PageShell'
import ProjectGrid from '@/components/ProjectGrid'
import SectionShell from '@/components/SectionShell'

export const metadata = {
  alternates: { canonical: '/projects' },
  title: 'Syfernetics Projects | AI, Websites & Workflow Software',
  description:
    'Explore Syfernetics AI prototypes, business websites, dashboards and workflow software projects.',
  openGraph: {
    title: 'Syfernetics Projects | AI, Websites & Workflow Software',
    description:
      'Explore Syfernetics AI prototypes, business websites, dashboards and workflow software projects.',
    type: 'website',
    url: 'https://www.syfernetics.com/projects',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Syfernetics Projects | AI, Websites & Workflow Software',
    description:
      'Explore Syfernetics AI prototypes, business websites, dashboards and workflow software projects.',
  },
}


export default function ProjectsPage() {
  return (
    <PageShell>
      <SectionShell
        eyebrow="Projects"
        title="Syfernetics project proof built around practical business problems"
        description="Explore selected Syfernetics projects focused on small business websites, workflow tools, dashboards, brand direction, and practical technology solutions."
        headingAs="h1"
      >
        <ProjectGrid />

        <CardShell className="mt-6 p-6">
          <h2 className="mb-3 text-2xl font-bold text-white">What these projects show</h2>
          <p className="leading-8 text-slate-300">
            Our portfolio includes prototypes, demonstrations and business websites at different stages of development. The focus is solving practical problems, not adding complexity for its own sake.
          </p>
        </CardShell>
      </SectionShell>
    </PageShell>
  )
}
