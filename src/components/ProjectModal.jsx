import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Github, X } from 'lucide-react'
import { useEffect, useRef } from 'react'

export default function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    if (project) {
      document.addEventListener('keydown', onKey)
      document.body.style.overflow = 'hidden'
      closeBtnRef.current?.focus()
    }
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto p-0 sm:items-center sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${project.name} case study`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 min-h-screen w-full max-w-3xl bg-card sm:min-h-0 sm:max-h-[88vh] sm:overflow-y-auto sm:rounded-2xl sm:border sm:border-line sm:shadow-card"
          >
            {project.image && (
              <img
                src={project.image}
                alt={`${project.name} screenshot`}
                 className="h-64 w-full border-b border-line object-cover object-top sm:h-96"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
            )}
            <div
              className={`sticky top-0 z-10 flex items-start justify-between border-b border-line bg-gradient-to-br px-6 py-7 sm:px-9 ${
                project.color === 'forge' ? 'from-forge/15 via-card to-card' : 'from-signal/15 via-card to-card'
              }`}
            >
              <div>
                <span
                  className={`rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${
                    project.color === 'forge'
                      ? 'border-forge/30 bg-forge/10 text-forge'
                      : 'border-signal/30 bg-signal-soft text-signal'
                  }`}
                >
                  {project.category}
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold text-ink sm:text-3xl">{project.name}</h3>
                {project.status === 'upcoming' && (
                  <span className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full border border-forge/30 bg-forge/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-forge">
                    <span className="h-1.5 w-1.5 rounded-full bg-forge" />
                    {project.expectedCompletion}
                  </span>
                )}
                <p className="mt-2 max-w-md text-sm text-muted">{project.tagline}</p>
              </div>
              <button
                ref={closeBtnRef}
                onClick={onClose}
                aria-label="Close case study"
                className="shrink-0 rounded-full border border-line bg-base/80 p-2 text-muted hover:text-ink"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-8 px-6 py-8 sm:px-9">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="eyebrow">The Problem</h4>
                  <p className="mt-2 body-muted">{project.problem}</p>
                </div>
                <div>
                  <h4 className="eyebrow">The Solution</h4>
                  <p className="mt-2 body-muted">{project.solution}</p>
                </div>
              </div>

              <div>
                <h4 className="eyebrow">Key Features</h4>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {project.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-muted">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-signal" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="eyebrow">Tech Stack</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-line bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="eyebrow">Challenge Solved</h4>
                <p className="mt-2 body-muted">{project.challenges}</p>
              </div>

              <div className="rounded-xl border border-mint/20 bg-mint/[0.06] p-5">
                <h4 className="font-mono text-xs uppercase tracking-wider text-mint">Result</h4>
                <p className="mt-2 text-sm leading-relaxed text-ink/90">{project.result}</p>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-white/[0.02] p-5">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-muted">Project tier</h4>
                  <p className="mt-1 text-sm font-medium text-ink">{project.tier}</p>
                </div>
                <p className="max-w-[60%] text-right text-xs text-muted">{project.investment}</p>
              </div>

              <div className="flex flex-wrap gap-3 border-t border-line pt-6">
                {project.demoUrl ? (
                  <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn-primary text-sm">
                    Live Demo <ArrowUpRight size={15} />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-line px-6 py-3 font-mono text-xs uppercase tracking-wider text-muted">
                    Deployment in progress
                  </span>
                )}
                {project.githubUrl ? (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-secondary text-sm">
                    <Github size={15} /> View Code
                  </a>
                ) : (
                  <a
                    href="https://github.com/harishparley"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary text-sm"
                  >
                    <Github size={15} /> See GitHub Profile
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
