'use client'

import { GitMerge } from 'lucide-react'

interface Contribution {
  title: string
  description: string
  repository: string
  link: string
  mergedAt: string
  additions: number
  deletions: number
  changedFiles: number
}

// The largest merged contribution by diff size in each featured repository.
const contributions: Contribution[] = [
  {
    title: 'In-app pull request workspace',
    description: 'Built the session inspector’s PR tab and sidebar, with review threads, checks, merge actions, and stacked PRs inside the workspace.',
    repository: 'OrchestratorInc/agent-orchestrator',
    link: 'https://github.com/OrchestratorInc/agent-orchestrator/pull/7394',
    mergedAt: 'Nov 13, 2026',
    additions: 21547,
    deletions: 662,
    changedFiles: 166,
  },
  {
    title: 'Keep table headers attached during Markdown retrieval',
    description: 'Preserved column labels when Markdown tables split into chunks, with matching Python and TypeScript behavior and conformance tests.',
    repository: 'hydra-db/selfgraph',
    link: 'https://github.com/hydra-db/selfgraph/pull/1504',
    mergedAt: 'Dec 14, 2026',
    additions: 396,
    deletions: 14,
    changedFiles: 8,
  },
  {
    title: 'Keep agent halt requests from being dropped',
    description: 'Fixed steering so queued halt requests survive when a streak ends, including when an entire streak and its end arrive in the same telemetry batch.',
    repository: 'neatlogs/neatroots',
    link: 'https://github.com/neatlogs/neatroots/pull/88',
    mergedAt: 'Oct 15, 2026',
    additions: 174,
    deletions: 12,
    changedFiles: 4,
  },
]

function formatNumber(value: number) {
  return new Intl.NumberFormat('en-US').format(value)
}

export default function OpenSourceContributionsCard() {
  return (
    <div>
      {contributions.slice(0, 3).map((contribution) => (
        <a
          key={contribution.link}
          href={contribution.link}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full touch-manipulation active:opacity-75"
          aria-label={`View ${contribution.title} on GitHub`}
          style={{ WebkitTapHighlightColor: 'transparent' }}
        >
          <article className="cursor-pointer touch-manipulation border-b border-neutral-200 py-5 dark:border-neutral-800 sm:py-6">
            <div className="mb-1 flex flex-wrap items-center gap-x-2 gap-y-1">
              <GitMerge aria-hidden="true" className="size-4 shrink-0 text-purple-500 dark:text-purple-400" />
              <h3 className="text-sm font-medium leading-6 text-black/80 dark:text-white/80 sm:text-[15px]">
                {contribution.title}
              </h3>
            </div>
            <p className="mb-1 text-[11px] text-neutral-500 dark:text-neutral-400">
              {contribution.repository} <span aria-hidden="true">·</span> Merged {contribution.mergedAt}
            </p>
            <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
              {contribution.description}
            </p>
            <p className="mt-2 text-[10px] text-neutral-500 dark:text-neutral-500">
              +{formatNumber(contribution.additions)} / −{formatNumber(contribution.deletions)} lines
              <span aria-hidden="true"> · </span>{contribution.changedFiles} files changed
            </p>
          </article>
        </a>
      ))}
    </div>
  )
}
