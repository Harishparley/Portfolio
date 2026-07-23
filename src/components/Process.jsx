import { MessageSquare, PenTool, Rocket, Wrench } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'

const steps = [
  {
    icon: MessageSquare,
    step: '01',
    title: 'Discovery Call',
    description:
      'A short call (or async over email/WhatsApp) to understand your goal, users, and constraints — budget and timeline included, upfront.',
  },
  {
    icon: PenTool,
    step: '02',
    title: 'Scope & Timeline',
    description:
      'You get a written scope, a realistic timeline, and a fixed or milestone-based price before any code is written — no surprise changes mid-project.',
  },
  {
    icon: Wrench,
    step: '03',
    title: 'Build & Check-ins',
    description:
      'Regular progress updates at agreed milestones, with a staging link so you can see real progress, not just status messages.',
  },
  {
    icon: Rocket,
    step: '04',
    title: 'Launch & Handover',
    description:
      'Deployment, a walkthrough of the codebase, and a short support window after launch to catch anything that needs adjusting.',
  },
]

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="How I work"
          title="A process built to remove the risk of hiring a freelancer"
          description="The biggest fear in hiring a freelance developer isn't skill — it's disappearing timelines and scope creep. Here's how that's avoided."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={Math.min(i * 0.08, 0.16)} className="card-base card-lift relative p-7">
              <span className="font-mono text-xs text-line">{step.step}</span>
              <div className="mt-3 flex h-11 w-11 items-center justify-center rounded-xl bg-signal-soft text-signal">
                <step.icon size={20} />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
