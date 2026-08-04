import { useState } from 'react'
import { ArrowUpRight, Github } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import ProjectModal from './ProjectModal.jsx'
import { projects } from '../data/projects.js'

function ProjectThumb({ project }) {
  const [failed, setFailed] = useState(false)
  const showImage = project.image && !failed
  const tint = project.color === 'forge' ? 'from-forge/20 via-card to-card' : 'from-signal/20 via-card to-card'
  const badgeTone =
    project.color === 'forge'
      ? 'border-forge/30 bg-forge/10 text-forge'
      : 'border-signal/30 bg-signal-soft text-signal'

  return (
    <div className={`relative flex h-64 items-start justify-between overflow-hidden border-b border-line bg-gradient-to-br p-5 ${tint}`}>
      {showImage && (
        <>
          <img
            src={project.image}
            alt={`${project.name} screenshot`}
            className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            onError={() => setFailed(true)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card/95 via-card/10 to-transparent" />
        </>
      )}
      <span className={`relative rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${badgeTone} ${showImage ? 'backdrop-blur-sm' : ''}`}>
        {project.category}
      </span>
      {!showImage && (
        <span className="relative font-mono text-6xl font-semibold text-white/[0.06]">{project.index}</span>
      )}
    </div>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="projects" className="section bg-surface/40">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Proof of work"
          title="Case studies, not a screenshot gallery"
          description="Every project below is framed the way an engineering review would: the problem, the decisions made, and what it actually produced — not just a feature list."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={(i % 2) * 0.06} y={16}>
              <button
                onClick={() => setSelected(project)}
                aria-label={`Open case study: ${project.name}`}
                className="card-base card-lift group flex w-full flex-col overflow-hidden text-left"
              >
                <ProjectThumb project={project} />

                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-ink">{project.name}</h3>
                    <span className="shrink-0 rounded-md border border-line px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-muted">
                      {project.tier}
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    {project.label && (
                      <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted">
                        <span className="h-1.5 w-1.5 rounded-full bg-muted" />
                        {project.label}
                      </span>
                    )}
                    {project.status === 'upcoming' && (
                      <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-forge/30 bg-forge/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-forge">
                        <span className="h-1.5 w-1.5 rounded-full bg-forge" />
                        {project.expectedCompletion}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-muted">{project.tagline}</p>

                  {/* <div className="mt-4 rounded-lg border border-line bg-white/[0.015] p-3.5">
                    <p className="text-xs leading-relaxed text-muted">
                      <span className="font-medium text-ink/80">Problem: </span>
                      {project.problem.length > 110 ? project.problem.slice(0, 110) + '…' : project.problem}
                    </p>
                  </div> */}

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-line bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] text-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* <p className="mt-4 text-xs text-muted">
                    <span className="text-mint">$</span> {project.investment}
                  </p> */}

                  <div className="mt-6 flex items-center gap-4 border-t border-line pt-5 font-mono text-xs uppercase tracking-wider">
                    <span className="inline-flex items-center gap-1 text-signal">
                      Read Case Study <ArrowUpRight size={13} />
                    </span>
                    <span className="inline-flex items-center gap-1 text-muted">
                      <Github size={13} /> Code
                    </span>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}