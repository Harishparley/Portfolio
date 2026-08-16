import { Check } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import { services } from '../data/services.js'

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Services"
          title="What I build, and who it's for"
          description="Founders who need a working product, businesses replacing a dated site, and teams who need AI wired into a real workflow. Every engagement starts from your goal and works backward to the right scope."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={Math.min((i % 3) * 0.06, 0.18)} className="group card-base card-lift p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-signal-soft text-signal transition-colors group-hover:bg-signal/20 group-hover:text-signal">
                <service.icon size={20} />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-ink">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
              <ul className="mt-5 space-y-2 border-t border-line pt-4">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-muted">
                    <Check size={14} className="mt-0.5 shrink-0 text-mint" />
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
