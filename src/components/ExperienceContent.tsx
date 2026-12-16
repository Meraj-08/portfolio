'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronDown } from 'lucide-react'
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip'

interface ExperienceItem {
  company: string;
  position: string;
  duration: string;
  description: string;
  achievements?: string[];
  href?: string;
  logoUrl?: string;
}

export default function ExperienceContent() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})

  const experiences: ExperienceItem[] = [
    {
      company: "Orchestrator.inc",
      position: "Software Engineer",
      duration: "Sep 2026 – Nov 2026",
      description: "Built tooling for AI coding agents in the Agent Orchestrator desktop app and backend.",
      achievements: [
        "In-app PR review. Built a workspace for reviewing diffs, checks, and comments without leaving the agent session. Added merge queue support and rebase alerts for stacked PRs.",
        "Agent integrations. Integrated Antigravity and GitHub Copilot via ACP and added live steering across six agents, so users could redirect tasks mid-run.",
        "Performance. Cut idle daemon wakeups by 23% in a local benchmark without slowing active previews.",
        "Chat context and continuity. Built Ask in chat and Add to chat to pass code and review comments with file and line context, and Continue turn to pick up stopped work. Added shared skills across agents and fixed Hermes to restore the right conversation.",
        "Open-source review. Reviewed 100+ PRs across the project, including local testing of OpenCode model overrides and requesting regression coverage for shared skills.",
      ],
      href: "https://github.com/OrchestratorInc/agent-orchestrator",
    },
    {
      company: "Amazon",
      position: "Software Development Engineer Intern",
      duration: "Jan 2026 – June 2026",
      description: "Built cloud infrastructure and launch tooling for marketplace and delivery services, using AWS CDK, ECS Fargate, and AppConfig.",
      achievements: [
        "Designed and built a scalable AWS AppConfig-based launch management framework that replaced Weblab-driven marketplace rollouts, enabling configuration-only onboarding of new marketplaces, eliminating code deployments for launches, reducing launch lead time from weeks to hours, and removing 25µs p99 checkout latency.",
        "Migrated the Delivery Signal Recommendation Service from HEX (EC2) to AWS ECS Fargate, architecting the complete cloud infrastructure with AWS CDK — container orchestration, load balancing, TLS re-encryption, PrivateLink connectivity, metrics/logging, auto-scaling, and cross-account DNS management.",
        "Built a dedicated AWS CDK-based DNS management platform and deployment pipeline for centralized DNS ownership and cross-account delegation across Prod and Non-Prod accounts, executing a zero-downtime production migration while reducing infrastructure costs by 20%.",
      ],
      href: "https://www.amazon.com/",
    },
  ]

  const toggleExpanded = (company: string) => {
    setExpanded(prev => ({
      ...prev,
      [company]: !prev[company]
    }))
  }

  return (
    <div className="divide-y divide-neutral-200 pb-4 text-black/70 dark:divide-neutral-800 dark:text-white/70">
      {experiences.map((exp) => {
        const isExpanded = expanded[exp.company]
        
        return (
          <div key={exp.company} className="p-4 sm:p-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
              <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center overflow-hidden shrink-0">
                  {exp.logoUrl ? (
                    <Image 
                      src={exp.logoUrl} 
                      alt={exp.company}
                      width={48}
                      height={48}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-sm sm:text-lg font-medium dark:text-white text-black">
                      {exp.company.charAt(0)}
                    </span>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium dark:text-white text-black text-sm sm:text-lg">
                    {exp.href ? (
                      <Link 
                        href={exp.href} 
                        target="_blank" 
                        className="hover:text-[#006FEE] transition-colors"
                      >
                        {exp.company}
                      </Link>
                    ) : (
                      exp.company
                    )}
                  </h3>
                  <p className="text-xs sm:text-sm opacity-70">
                    {exp.position}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 sm:gap-4 pl-[3.25rem] sm:pl-0">
                <div className="sm:text-right shrink-0">
                  <p className="text-xs sm:text-sm opacity-50">
                    {exp.duration}
                  </p>
                </div>
                
                {exp.achievements && exp.achievements.length > 0 && (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        onClick={() => toggleExpanded(exp.company)}
                        className="shrink-0 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                        aria-expanded={isExpanded}
                        aria-label={isExpanded ? 'Collapse details' : 'Expand details'}
                      >
                        <ChevronDown 
                          className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                        />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>
                      {isExpanded ? 'Collapse details' : 'Expand details'}
                    </TooltipContent>
                  </Tooltip>
                )}
              </div>
            </div>
            
            {exp.achievements && exp.achievements.length > 0 && (
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  isExpanded ? 'max-h-[1000px] opacity-100 mt-4' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
                  <ul className="space-y-2.5 text-xs sm:text-sm opacity-80">
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span className="text-[#006FEE] shrink-0 mt-1.5">•</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
