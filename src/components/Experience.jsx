import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import { timeline } from '../data/experience.js'

const typeStyles = {
  Education: 'border-signal/30 bg-signal-soft text-signal',
  Project: 'border-forge/30 bg-forge/10 text-forge',
  Milestone: 'border-mint/30 bg-mint/10 text-mint',
  Achievement: 'border-white/20 bg-white/[0.04] text-ink',
}

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Journey"
          title="From first line of code to shipped products"
          description="Education, projects, and milestones — the path that shaped how I build today."
        />

        <div className="relative mt-12 pl-8 sm:pl-10">
          <div className="absolute left-[7px] top-1 bottom-1 w-px bg-line sm:left-[9px]" />
          <div className="flex flex-col gap-10">
            {timeline.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06} className="relative">
                <span className="absolute -left-8 top-1 h-3.5 w-3.5 rounded-full border-2 border-base bg-signal sm:-left-10" />
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-sm text-muted">{item.year}</span>
                  <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider ${typeStyles[item.type]}`}>
                    {item.type}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
