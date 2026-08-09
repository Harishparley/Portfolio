import { Check, Clock, CreditCard, MessageCircle } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'

const tiers = [
  {
    name: 'Starter Website',
    price: '₹20,000 – ₹40,000',
    priceUSD: '≈ $240 – $480',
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
    priceUSD: '≈ $540 – $960',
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
    priceUSD: '≈ $1,020 – $1,800+',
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

const internationalPoints = [
  {
    icon: CreditCard,
    label: 'Payment',
    value: 'PayPal, Wise, or Payoneer',
  },
  {
    icon: MessageCircle,
    label: 'Communication',
    value: 'Email, Slack, or Zoom — whatever you already use',
  },
  {
    icon: Clock,
    label: 'Time zones',
    value: 'Flexible overlap with US, UK & EU hours via async updates + scheduled calls',
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="section">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Investment"
          title="What a project actually costs"
          description="Priced by scope, not by the hour. If your budget is on the smaller end, the Starter tier is a real, complete offering — not a downsell. USD estimates shown for clients paying internationally."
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
                <div className="mt-0.5 font-mono text-xs text-muted">{tier.priceUSD}</div>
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

        <Reveal delay={0.2} className="card-base mt-8 p-6 sm:p-7">
          <h3 className="font-mono text-xs uppercase tracking-wider text-muted">Working with clients outside India</h3>
          <div className="mt-4 grid gap-5 sm:grid-cols-3">
            {internationalPoints.map((point) => (
              <div key={point.label} className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-signal-soft text-signal">
                  <point.icon size={16} />
                </div>
                <div>
                  <div className="text-sm font-medium text-ink">{point.label}</div>
                  <div className="mt-0.5 text-xs leading-relaxed text-muted">{point.value}</div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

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