import { useState } from 'react'
import { Code2, Target, Users } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { skillGroups } from '../data/skills.js'

const highlights = [
  { icon: Code2, stat: 3, suffix: '+', label: 'Years Learning & Building' },
  { icon: Target, stat: 8, suffix: '+', label: 'Projects Completed' },
  { icon: Users, stat: 15, suffix: '+', label: 'Technologies Mastered' },
]

function ProfilePhoto() {
  const [failed, setFailed] = useState(false)

  return (
    <div className="relative mx-auto w-full max-w-[280px] sm:mx-0">
      <div className="absolute -inset-3 -z-10 rounded-3xl bg-signal/10 blur-2xl" />
      <div className="aspect-square overflow-hidden rounded-2xl border border-line bg-card shadow-card">
        {!failed ? (
          <img
            src="/profile/harish.jpg"
            alt="Harish Parley — Full Stack & AI Integration Developer"
            className="h-full w-full object-cover"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-signal/15 via-card to-forge/10">
            <span className="font-display text-6xl font-semibold text-white/20">HP</span>
          </div>
        )}
      </div>
      <div className="absolute -bottom-3 -right-3 flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1.5 shadow-card">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint/60" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint" />
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted">Available now</span>
      </div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-[280px_1fr] sm:items-start sm:gap-12">
          <Reveal>
            <ProfilePhoto />
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-4">
            <span className="eyebrow">About</span>
            <h2 className="h2">A developer who thinks in business outcomes, not just code</h2>
            <p className="body-muted text-base sm:text-lg">
              I'm Harish Parley, a Full Stack (MERN) and AI Integration Developer.
              I build web applications and business websites that are fast,
              well-structured, and designed to move a real metric — signups,
              inquiries, or time saved.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          <Reveal delay={0.05} className="card-base p-8 lg:col-span-2">
            <h3 className="font-display text-xl font-semibold text-ink">What I do</h3>
            <p className="mt-3 body-muted">
              I design and build complete web products — from database schema to
              deployed frontend — using the MERN stack. Where it adds real value, I
              integrate AI directly into the product: document intelligence with OCR,
              conversational features with the OpenAI and Gemini APIs, and workflow
              automation that removes manual work.
            </p>
            <h3 className="mt-6 font-display text-xl font-semibold text-ink">Problems I solve</h3>
            <p className="mt-3 body-muted">
              Slow, outdated business websites. Manual workflows that should be
              automated. Ideas that need a working full-stack product, not just a
              landing page. I turn those into applications that are reliable enough to
              run a business on and polished enough to show a client on day one.
            </p>
            <h3 className="mt-6 font-display text-xl font-semibold text-ink">Why work with me</h3>
            <p className="mt-3 body-muted">
              I communicate clearly, scope realistically, and ship code that the next
              developer can actually read. Every project starts from your business
              goal, not a template.
            </p>
          </Reveal>

          <div className="flex flex-col gap-6">
            {highlights.map((item, i) => (
              <Reveal key={item.label} delay={0.1 + i * 0.06} className="card-base card-lift flex items-center gap-4 p-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-signal-soft text-signal">
                  <item.icon size={22} />
                </div>
                <div>
                  <div className="font-display text-2xl font-semibold text-ink">
                    {item.stat}{item.suffix}
                  </div>
                  <div className="text-sm text-muted">{item.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.15} className="card-base mt-6 p-8">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-xl font-semibold text-ink">Core stack</h3>
            <span className="hidden font-mono text-xs text-muted sm:inline">Tied to real shipped projects, not a percentage guess</span>
          </div>
          <div className="mt-5 flex flex-col gap-5">
            {skillGroups.map((group) => (
              <div key={group.id} className="flex flex-col gap-2.5 sm:flex-row sm:gap-6">
                <span className="w-36 shrink-0 font-mono text-xs uppercase tracking-wider text-muted">{group.label}</span>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      title={`Used in: ${skill.usedIn}`}
                      className="rounded-full border border-line bg-white/[0.02] px-3 py-1 text-xs text-ink/90 transition-colors hover:border-signal/40 hover:text-signal"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
