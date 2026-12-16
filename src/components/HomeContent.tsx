'use client'

import Link from 'next/link'
import DiagonalPattern from './DiagonalPattern'
import BannerSection from './BannerSection'
import ProfileHeader from './ProfileHeader'
import ContentSection from './ContentSection'
import ContentParagraph from './ContentParagraph'
import SectionBorder from './SectionBorder'
import ExperienceContent from './ExperienceContent'
import Reachout from './Reachout'
import Footer from './Footer'
import CallToAction from './CallToAction'
// import ContributionsDisplay from './ContributionsDisplay'
import OpenSourceContributionsCard from './ContributionCard'
import TechStackMarquee from './TechStackMarquee'
import { Reveal } from './Reveal'
import { projects } from '@/data/projects'
import { ArrowUpRight } from 'lucide-react'
import { blogs } from '@/data/blogs'
import { BlogCard } from './BlogCard'
import NeumorphButton from './NeumorphButton'
// import SpotifyPlayer from './SpotifyPlayer'

export default function NewHeroSection() {
  return (
    <div className="min-h-screen transition-colors duration-300 relative" style={{ fontFamily: 'var(--font-hk-grotesk)' }}>
      <div className="relative mx-auto max-w-4xl">
        {/* Diagonal Patterns */}
        <DiagonalPattern side="left" />
        <DiagonalPattern side="right" />
        
        {/* Main Content */}
        <div className="mx-auto sm:w-[calc(100%-120px)] w-full max-w-4xl sm:px-0">
          {/* Banner Section */}
          <Reveal delay={0.1}>
            <BannerSection 
              bannerImage="/pixel-mountain-lake.png"
              quote="Build what you wish existed."
            />
          </Reveal>
          
          {/* Profile Header */}
          <Reveal delay={0.2}>
            <ProfileHeader
              name="Md Meraj Alam"
              age=""
              title="AI & full-stack engineer • Former Amazon SDE Intern"
              profileImage="/pfp.jpg"
              socialLinks={{
                github: "https://github.com/Meraj-08",
                linkedin: "https://www.linkedin.com/in/md-meraj-alam-4670272a6/",
                resume: "https://drive.google.com/file/d/1lPVbKG472Oq7L0KhmkvXJpppgVzfAGjQ/view?usp=sharing",
              }}
            />
          </Reveal>
          
          {/* Content Prose */}
          <div className="prose dark:prose-invert max-w-none">
            <div className="text-base">
              {/* Current Role Section */}
              <Reveal delay={0.1}>
                <ContentSection
                  subtitle="Core open-source contributor to Agent Orchestrator"
                  title=''
                  className="mt-6"
                >
                  <div></div>
                </ContentSection>
              </Reveal>
              
              <Reveal delay={0.05}>
                <SectionBorder className="mt-6" />
              </Reveal>
              
              {/* About Section */}
              <Reveal delay={0.1}>
                <ContentSection className="pb-6 sm:pb-8 pt-4 sm:pt-6 px-2 sm:px-0">
                  <ContentParagraph className="mb-2 text-base sm:text-lg">
                    <span className="font-medium dark:text-white text-black">I build tools for coding agents.</span> I’m a core open-source contributor to Agent Orchestrator, working on agent integrations, in-app code review, and automation. Previously, as an SDE intern at Amazon, I built backend services and AWS infrastructure with CDK and ECS.
                  </ContentParagraph>
                </ContentSection>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-6" />
              </Reveal>

               {/* Experience Section */}
              <Reveal delay={0.1}>
                <div className="sm:px-12 py-2">
                  <h2 className="text-base sm:text-xl mb-3 opacity-70 mt-4 sm:mt-6 px-4 font-[family-name:var(--font-instrument-serif)]">Professional Experience</h2>
                  <div className="px-4">
                    <ExperienceContent />
                  </div>
                </div>
              </Reveal>

                <Reveal delay={0.05}>
                  <SectionBorder className="mt-4" />
                </Reveal>
              
              {/* Proof of Work */}
              <Reveal delay={0.1}>
                <section id="proof-of-work" aria-labelledby="proof-of-work-title" className="sm:px-12 py-2 scroll-mt-6">
                  <div className="mx-4 mb-3 mt-4 flex items-baseline justify-between gap-4 sm:mt-6">
                    <h2 id="proof-of-work-title" className="text-base sm:text-xl opacity-70 font-[family-name:var(--font-instrument-serif)]">Proof of Work</h2>
                    <a href="https://github.com/Meraj-08?tab=repositories" className="text-xs text-neutral-600 underline-offset-4 hover:underline focus-visible:underline dark:text-neutral-400">
                      All projects
                    </a>
                  </div>
                  <ul className="mx-4 mb-6 divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
                    {projects.filter((project) => project.githubLink).slice(0, 4).map((project) => (
                      <li key={project.id}>
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between gap-4 py-3.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-500 sm:py-4"
                        >
                          <div className="min-w-0">
                            <h3 className="text-sm font-semibold leading-snug text-neutral-900 underline-offset-4 group-hover:underline dark:text-neutral-100 sm:text-base">
                              {project.title}
                            </h3>
                            <p className="mt-1 max-w-[62ch] text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                              {project.description}
                            </p>
                          </div>
                          <span className="sr-only">Open on GitHub (opens in a new tab)</span>
                          <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-neutral-500 transition-transform group-hover:translate-x-0.5 dark:text-neutral-400 motion-reduce:transition-none" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>


              
              {/* Sponsors Section */}
              {/* <Reveal delay={0.1}>
                <div className="sm:px-12 py-2">
                  <div className="px-4 mb-4 sm:mb-6 mt-4 sm:mt-6 flex items-center justify-between">
                  <h2 className="text-base sm:text-xl opacity-60 font-[family-name:var(--font-instrument-serif)]">Sponsors</h2>
                    <SponsorButton 
                      href="https://github.com/sponsors/KartikLabhshetwar"
                      tooltipText="Support my open source work"
                    />
                  </div>
                  <div className="px-4 mb-4 sm:mb-6">
                    <SponsorShowcase sponsors={sponsors} showEmptySlot={false} />
                  </div>
                  <div className="px-4 flex justify-center mt-6 sm:mt-8 mb-4 sm:mb-6">
                    <Link href="/sponsors">
                      <NeumorphButton className="inline-flex items-center gap-1 px-4 py-2 text-xs sm:text-sm text-neutral-800 dark:text-white/80 hover:text-neutral-900 dark:hover:text-white">
                        <span>View All</span>
                        <span>→</span>
                      </NeumorphButton>
                    </Link>
                  </div>
                </div>
              </Reveal>
              
              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal> */}
              
              {/* GitHub Contributions section removed */}
              {/*
              <Reveal delay={0.1}>
                <div className="sm:px-12 px-0 mt-4">
                  <h2 className="text-base font-[family-name:var(--font-instrument-serif)] sm:text-xl opacity-40 leading-relaxed -tracking-[0.01em] mb-4 px-4">
                    GitHub Contributions <span className="opacity-40">●</span> @Meraj-08
                  </h2>
                  <div className="mb-4 sm:mb-6">
                    <ContributionsDisplay
                      username="Meraj-08"
                      variant="compact"
                      className="w-full"
                    />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>
              */}

              {/* Tech Stack Section */}
              <Reveal delay={0.1}>
                <div className="sm:px-12 mt-4 sm:mt-6 mb-4 sm:mb-6">
                  <div className="px-4">
                    <TechStackMarquee className="w-full" />
                  </div>
                </div>
              </Reveal>
              
              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              {/* Open Source Contributions */}
              <Reveal delay={0.1}>
                <div id="open-source" className="sm:px-12 py-2">
                  <div className="px-4 mb-4 sm:mb-6 mt-4 sm:mt-6">
                    <h2 className="text-base sm:text-xl opacity-70 font-[family-name:var(--font-instrument-serif)]">Open Source Contributions</h2>
                  </div>
                  <div className="px-4">
                    <OpenSourceContributionsCard />
                  </div>
                  <div className="px-4 flex justify-center mt-6 sm:mt-8 mb-4 sm:mb-6">
                    <a
                      href="https://github.com/pulls?q=is%3Apr+author%3AMeraj-08+is%3Amerged"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <NeumorphButton className="inline-flex items-center gap-1 px-4 py-2 text-xs sm:text-sm text-neutral-800 dark:text-white/80 hover:text-neutral-900 dark:hover:text-white">
                        <span>View All</span>
                        <span aria-hidden="true">→</span>
                      </NeumorphButton>
                    </a>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              {/* Thoughts Section */}
              <Reveal delay={0.1}>
                <div className="sm:px-12 py-2">
                  <div className="px-4 mb-4 sm:mb-6 mt-4 sm:mt-6">
                    <h2 className="text-base sm:text-xl opacity-50 font-[family-name:var(--font-instrument-serif)]">Writing</h2>
                  </div>
                  <div className="px-4">
                    <div className="space-y-0 group">
                      {blogs.slice(0, 3).map((blog) => (
                        <BlogCard key={blog.id} blog={blog} />
                      ))}
                    </div>
                  </div>
                  <div className="px-4 flex justify-center mt-6 sm:mt-8 mb-4 sm:mb-6">
                    <Link href="/blogs">
                      <NeumorphButton className="inline-flex items-center gap-1 px-4 py-2 text-xs sm:text-sm text-neutral-800 dark:text-white/80 hover:text-neutral-900 dark:hover:text-white">
                        <span>View All</span>
                        <span>→</span>
                        
                      </NeumorphButton>
                    </Link>

                  </div>
                </div>
              </Reveal>
              
              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>
              
              {/* call to action*/}
              <Reveal delay={0.1}>
                <div className="px-4 sm:px-12">
                  <CallToAction/>
                </div>
              </Reveal>
              
              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>
              
              {/* Reachout Section */}
              <Reveal delay={0.1}>
                <div className="mt-4 sm:mt-6">
                  <Reachout
                    title="Let's connect"
                    subtitle="Find me on these platforms"
                  />
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-4" />
              </Reveal>

              {/* Footer */}
              <Reveal delay={0.1}>
                <Footer />
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
