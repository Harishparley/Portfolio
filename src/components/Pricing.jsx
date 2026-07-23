import { Check } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'

const tiers = [
  {
    name: 'Starter Website',
    price: '₹20,000 – ₹40,000',
    tagline: 'A focused, professional site for a local business or personal brand.',
    bestFor: 'Shops, clinics, salons, consultants, personal portfolios',
    includes: [
      'Up to 5 pages, custom-designed',
      'Fully mobile-responsive',
      'Contact form wired to your email',
      'Basic on-page SEO setup',
      '1 round of revisions',
      'Deployed and handed over',
    ],
    timeline: '1–2 weeks',
    highlight: false,
  },
  {
    name: 'Growth Application',
    price: '₹45,000 – ₹80,000',
    tagline: 'A custom site or small application with real backend logic.',
    bestFor: 'Businesses needing bookings, listings, dashboards, or a database',
    includes: [
      'Everything in Starter',
      'Custom backend (Node.js/Express + MongoDB)',
      'Admin dashboard or CMS for your content',
      'User accounts / authentication if needed',
      '2 rounds of revisions',
    ],
    timeline: '2–4 weeks',
    highlight: true,
  },
  {
    name: 'Full Product + AI',
    price: '₹85,000 – ₹1,50,000+',
    tagline: 'A complete MERN application, with AI integrated where it earns its place.',
    bestFor: 'Startups, full products, workflow automation with OpenAI/Gemini/OCR',
    includes: [
      'Everything in Growth',
      'Full-stack architecture, built to scale',
      'OpenAI / Gemini / OCR integration',
      'API integrations with third-party services',
      'Codebase walkthrough and documentation',
    ],
    timeline: '4–8 weeks',
    highlight: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="section">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Investment"
          title="What a project actually costs"
          description="Priced by scope, not by the hour. If your budget is on the smaller end, the Starter tier is a real, complete offering — not a downsell."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {tiers.map((tier, i) => (
            <Reveal key={tier.name} delay={Math.min(i * 0.08, 0.16)}>
              <div
                className={`card-base card-lift flex h-full flex-col p-7 ${
                  tier.highlight ? 'border-signal/40 shadow-glow' : ''
                }`}
              >
                {tier.highlight && (
                  <span className="mb-3 w-fit rounded-full bg-signal-soft px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-signal">
                    Most requested
                  </span>
                )}
                <h3 className="font-display text-lg font-semibold text-ink">{tier.name}</h3>
                <div className="mt-2 font-display text-2xl font-semibold text-ink">{tier.price}</div>
                <p className="mt-2 text-sm text-muted">{tier.tagline}</p>

                <div className="mt-4 rounded-lg border border-line bg-white/[0.015] p-3">
                  <p className="text-xs text-muted">
                    <span className="font-medium text-ink/80">Best for: </span>
                    {tier.bestFor}
                  </p>
                </div>

                <ul className="mt-5 flex-1 space-y-2.5 border-t border-line pt-5">
                  {tier.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2 text-sm text-muted">
                      <Check size={14} className="mt-0.5 shrink-0 text-mint" />
                      {inc}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex items-center justify-between border-t border-line pt-4 font-mono text-xs uppercase tracking-wider text-muted">
                  <span>Timeline</span>
                  <span className="text-ink">{tier.timeline}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3} className="mt-8 text-center">
          <p className="text-sm text-muted">
            Not sure which tier fits your project? Tell me your budget on the contact form below
            and you'll get an honest answer about what's realistic — not a pitch to upsell you.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
