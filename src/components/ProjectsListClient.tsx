import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import DiagonalPattern from '@/components/DiagonalPattern'
import PageNavigation from '@/components/Navigation'
import type { Project } from '@/types/project'

const headingFont = 'font-[family-name:var(--font-instrument-serif)]'
const focusRing = 'focus-visible:ring-2 focus-visible:ring-neutral-500 focus-visible:ring-offset-4 focus-visible:ring-offset-background'

function ProjectLink({ href, label, project }: { href: string; label: string; project: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} for ${project} (opens in a new tab)`}
      className={`glass-control inline-flex min-h-8 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-neutral-600 underline-offset-4 hover:text-neutral-950 hover:underline dark:text-neutral-400 dark:hover:text-white ${focusRing}`}
    >
      {label}
      <ArrowUpRight size={13} aria-hidden="true" />
    </a>
  )
}

export default function ProjectsListClient({ projects }: { projects: Project[] }) {
  return (
    <div className="min-h-screen font-[family-name:var(--font-hk-grotesk)] text-neutral-950 dark:text-neutral-100">
      <div className="relative mx-auto max-w-4xl">
        <DiagonalPattern side="left" />
        <DiagonalPattern side="right" />
        <main className="mx-auto px-5 pb-12 pt-6 sm:mx-[60px] sm:px-8 sm:pb-16 sm:pt-8">
          <PageNavigation />

          <header className="mb-6 mt-9 border-b border-neutral-200 pb-5 dark:border-neutral-800 sm:mb-8 sm:mt-12 sm:pb-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
              <h1 className={`${headingFont} text-4xl italic leading-none tracking-tight sm:text-5xl`}>
                Proof of work
              </h1>
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-neutral-600 dark:text-neutral-400">
                {projects.length} projects
              </p>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
              A collection of tools, applications, and experiments I’ve built.
            </p>
          </header>

          <ul aria-label="Projects" className="grid list-none gap-4 md:auto-rows-fr md:grid-cols-2 md:gap-5">
            {projects.map((project) => (
              <li key={project.id} className="flex min-w-0 flex-col rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900/45">
                <Link
                  href={`/projects/${project.id}`}
                  className={`group block rounded-t-xl ${focusRing}`}
                >
                  <div className="relative aspect-[2/1] overflow-hidden rounded-t-[11px] border-b border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt=""
                        fill
                        sizes="(min-width: 896px) 346px, (min-width: 768px) 44vw, (min-width: 640px) 75vw, calc(100vw - 42px)"
                        className={`${project.id === 'crosshold' ? 'bg-neutral-950 object-contain' : 'object-cover object-top'} motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.025]`}
                      />
                    ) : (
                      <span aria-hidden="true" className={`grid h-full place-items-center text-5xl italic text-neutral-500 ${headingFont}`}>
                        {project.title.slice(0, 1)}
                      </span>
                    )}
                  </div>
                  <h2 className={`flex items-start justify-between gap-3 px-4 pt-4 text-[1.45rem] leading-[1.1] underline-offset-4 group-hover:underline ${headingFont}`}>
                    <span>{project.title}</span>
                    <ArrowUpRight className="mt-0.5 shrink-0 text-neutral-500" size={17} aria-hidden="true" />
                  </h2>
                </Link>

                <div className="flex flex-1 flex-col px-4 pb-4 pt-2">
                  <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{project.description}</p>
                  <ul aria-label="Technologies" className="mb-4 mt-3 flex list-none flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {project.tags.slice(0, 3).map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                  {(project.githubLink || project.liveLink) && (
                    <div className="mt-auto flex flex-wrap gap-2 border-t border-neutral-200 pt-3 dark:border-neutral-800">
                      {project.githubLink && <ProjectLink href={project.githubLink} label="GitHub" project={project.title} />}
                      {project.liveLink && <ProjectLink href={project.liveLink} label="Live demo" project={project.title} />}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </main>
      </div>
    </div>
  )
}
