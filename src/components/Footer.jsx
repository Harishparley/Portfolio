import { Github, Linkedin, Mail } from 'lucide-react'

const quickLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
]

const serviceLinks = [
  'Business Websites',
  'MERN Applications',
  'AI-Powered Applications',
  'API Integrations',
]

export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="border-t border-line bg-surface/60">
      <div className="container-px mx-auto max-w-7xl py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <button onClick={() => scrollTo('home')} className="font-display text-lg font-semibold text-ink">
              Harish<span className="text-signal">.</span>Parley
            </button>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              Full Stack &amp; AI Integration Developer building modern, business-focused web applications.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a href="https://github.com/harishparley" target="_blank" rel="noreferrer" className="rounded-lg border border-line p-2 text-muted hover:text-ink hover:border-white/20">
                <Github size={16} />
              </a>
              <a href="https://linkedin.com/in/harishparley" target="_blank" rel="noreferrer" className="rounded-lg border border-line p-2 text-muted hover:text-ink hover:border-white/20">
                <Linkedin size={16} />
              </a>
              <a href="mailto:harishparleyhp@gmail.com" className="rounded-lg border border-line p-2 text-muted hover:text-ink hover:border-white/20">
                <Mail size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-muted">Quick Links</h4>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.id}>
                  <button onClick={() => scrollTo(l.id)} className="text-sm text-muted hover:text-ink">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-muted">Services</h4>
            <ul className="mt-4 space-y-2.5">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <button onClick={() => scrollTo('services')} className="text-sm text-muted hover:text-ink">
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-muted">Get in Touch</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li>harishparleyhp@gmail.com</li>
              <li>India · Remote-friendly</li>
              <li>
                <button onClick={() => scrollTo('contact')} className="mt-1 text-signal hover:underline">
                  Start a project →
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 sm:flex-row">
          <p className="text-xs text-muted">© {new Date().getFullYear()} Harish Parley. All rights reserved.</p>
          {/* <p className="font-mono text-xs text-muted">Built with React, Tailwind CSS &amp; Framer Motion</p> */}
        </div>
      </div>
    </footer>
  )
}
