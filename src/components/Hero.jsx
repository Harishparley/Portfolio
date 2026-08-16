import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Download, Github, MapPin } from 'lucide-react'
import NetworkBackground from './NetworkBackground.jsx'
import MagneticButton from './MagneticButton.jsx'


const commandLines = [
  { prompt: '~/harish', cmd: 'stack --primary', output: 'React · Node.js · Express · MongoDB' },
  { prompt: '~/harish', cmd: 'stack --ai', output: 'OpenAI API · Gemini API · OCR pipelines' },
]

function TerminalLine({ line, delay }) {
  const [typed, setTyped] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    let i = 0
    const start = setTimeout(() => {
      const interval = setInterval(() => {
        i += 1
        setTyped(line.cmd.slice(0, i))
        if (i >= line.cmd.length) {
          clearInterval(interval)
          setTimeout(() => setDone(true), 150)
        }
      }, 40)
    }, delay)
    return () => clearTimeout(start)
  }, [line.cmd, delay])

  return (
    <div className="min-h-[1.4rem]">
      <div className="flex items-center gap-2">
        <span className="text-mint">{line.prompt}</span>
        <span className="text-muted">$</span>
        <span className="text-ink">{typed}</span>
        {!done && <span className="inline-block h-3.5 w-[6px] animate-blink bg-signal align-middle" />}
      </div>
      {done && <div className="pl-4 text-muted">→ {line.output}</div>}
    </div>
  )
}

const credibilityItems = [
  // { icon: Download, label: 'Resume', value: 'Download PDF', href: '/resume.pdf', download: true },
  { icon: MapPin, label: 'Location', value: 'India · Remote-friendly' },
  { icon: null, label: 'Availability', value: 'Open to new projects now', highlight: true },
]

function TiltWrapper({ children }) {
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springX = useSpring(rotateX, { stiffness: 150, damping: 20 })
  const springY = useSpring(rotateY, { stiffness: 150, damping: 20 })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    rotateY.set(px * 6)
    rotateX.set(py * -6)
  }

  const handleMouseLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX: springX, rotateY: springY, transformPerspective: 1200 }}
      className="relative"
    >
      {children}
    </motion.div>
  )
}

export default function Hero() {
  return (
     <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-16">
      <NetworkBackground />
 
      <div className="absolute inset-0 bg-radial-glow" />
      <div
        className="absolute inset-0 opacity-[0.3]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #1a1a20 1px, transparent 1px), linear-gradient(to bottom, #1a1a20 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)',
        }}
      />

 <div className="container-px relative z-10 mx-auto grid max-w-7xl items-center gap-16 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:py-0">        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-1.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
            </span>
            <span className="font-mono text-xs uppercase tracking-wider text-muted">
              Open to freelance &amp; full-time roles
            </span>
          </motion.div>

         <motion.h1
  initial="hidden"
  animate="visible"
  variants={{
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  }}
  className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]"
>
  {['Full-stack', 'developer', 'who', 'ships'].map((word, i) => (
    <motion.span
      key={i}
      variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="inline-block mr-3"
    >
      {word}
    </motion.span>
  ))}
  <motion.span
    variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    className="inline-block bg-gradient-to-r from-signal to-forge bg-clip-text text-transparent"
  >
    business-ready products
  </motion.span>
  , with AI built in — not bolted on
</motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg text-muted"
          >
            I'm Harish Parley. I build MERN-stack web applications and business
            websites, and integrate OpenAI/Gemini and OCR where it actually saves a
            business time — not as a gimmick. Four shipped case studies below, with
            the reasoning behind every decision.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <MagneticButton>
            <a
              href="#projects"
              className="btn-primary"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              
              See the Work <ArrowRight size={16} />
            </a>
            </MagneticButton>
            <MagneticButton>
            <a
              href="#contact"
              className="btn-secondary"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Start a Project
            </a>
            </MagneticButton>
            <a
              href="https://github.com/harishparley"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3 py-3 text-sm text-muted hover:text-ink"
            >
              <Github size={16} /> GitHub
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-14 flex max-w-xl flex-wrap gap-x-8 gap-y-4 border-t border-line pt-8"
          >
            {credibilityItems.map((item) => {
              const content = (
                <>
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      item.highlight ? 'bg-mint/10' : 'bg-signal-soft'
                    }`}
                  >
                    {item.icon ? (
                      <item.icon size={14} className={item.highlight ? 'text-mint' : 'text-signal'} />
                    ) : (
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint/60" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
                      </span>
                    )}
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-muted">{item.label}</div>
                    <div className="text-sm font-medium text-ink">{item.value}</div>
                  </div>
                </>
              )
              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  download={item.download}
                  className="flex items-center gap-2.5 rounded-lg transition-colors hover:bg-white/[0.03]"
                >
                  {content}
                </a>
              ) : (
                <div key={item.label} className="flex items-center gap-2.5">
                  {content}
                </div>
              )
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="relative"
        >
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-signal/10 blur-3xl" />
          <TiltWrapper>
            <div className="card-base overflow-hidden">
              <div className="flex items-center gap-1.5 border-b border-line bg-white/[0.02] px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                <span className="ml-3 font-mono text-xs text-muted">harish@dev — zsh</span>
              </div>
              <div className="space-y-4 p-6 font-mono text-sm">
                {commandLines.map((line, i) => (
                  <TerminalLine key={line.cmd} line={line} delay={i * 1300 + 300} />
                ))}
              </div>
              <div className="border-t border-line px-6 py-5">
                <p className="text-xs leading-relaxed text-muted">
                  Full case studies with problem, approach, and results are below —
                  this is just the stack, not the pitch.
                </p>
              </div>
            </div>
          </TiltWrapper>
        </motion.div>
      </div>
    </section>
  )
}
