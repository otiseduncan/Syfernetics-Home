import ClickableCard from '@/components/ClickableCard'
import { projects } from '@/data/projects'
import Image from 'next/image'
import ServiceBlueprint from '@/components/ServiceBlueprint'

type ProjectGridProps = {
  limit?: number
}

export default function ProjectGrid({ limit }: ProjectGridProps) {
  const shownProjects = limit ? projects.slice(0, limit) : projects

  return (
    <div className="grid auto-rows-fr gap-6 md:grid-cols-2 xl:grid-cols-3">
      {shownProjects.map((project) => {
        const href = project.href || project.liveUrl || project.repoUrl || null
        const isExternal = Boolean(href?.startsWith('http'))
        const linkText = project.ctaLabel
          ? project.ctaLabel
          : project.liveUrl
            ? project.liveLabel ?? 'Open live site ↗'
            : project.repoLabel ?? 'Open repo ↗'

        return (
          <ClickableCard
            key={project.slug}
            href={href}
            external={isExternal}
            ariaLabel={`Open project: ${project.title}`}
            className="flex h-full flex-col p-6"
          >
            {project.imageSrc ? (
              <div className="mb-5 overflow-hidden rounded-xl border border-white/10 bg-slate-950/60 p-2">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={project.imageSrc}
                    alt={project.imageAlt ?? `${project.title} project visual`}
                    fill
                    className={project.imageFit === 'contain' ? 'object-contain p-1' : 'object-cover'}
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                </div>
              </div>
            ) : <ServiceBlueprint kind={project.slug === 'fieldops-iq-mvp' ? 'workflow-automation' : 'finance-dashboard'} compact className="mb-5" />}
            <p className="mb-3 text-sm font-semibold text-cyan-300 transition-colors group-hover:text-cyan-100">
              {project.category}
            </p>
            <h3 className="mb-3 text-2xl font-bold text-white transition-colors group-hover:text-cyan-100">
              {project.title}
            </h3>
            <p className="mb-5 leading-7 text-slate-300">{project.description}</p>
            <div className="mb-6 flex flex-wrap gap-2">
              {project.stack.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-cyan-300/20 bg-cyan-400/10 px-3 py-1 text-sm font-medium text-cyan-200 transition-colors group-hover:border-cyan-300/50 group-hover:text-cyan-100"
                >
                  {skill}
                </span>
              ))}
            </div>
            <div className="mt-auto pt-3 text-sm font-semibold text-cyan-300 transition-colors group-hover:text-cyan-100">
              {linkText}
            </div>
          </ClickableCard>
        )
      })}
    </div>
  )
}