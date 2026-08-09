import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'

const faqs = [
  {
    q: 'What kind of project budget do you typically work with?',
    a: 'Projects run from ₹20,000 (about $240) for a focused business website up to ₹1,50,000+ (about $1,800+) for a full-stack application with AI integration. See the Investment section above for exact tiers — a ₹20k–50k budget covers a real, complete Starter website, not a stripped-down version of something bigger.',
  },
  {
    q: 'Do you work with clients outside India?',
    a: "Yes. Payment is accepted via PayPal, Wise, or Payoneer for international clients, and pricing above includes a USD estimate alongside INR. Communication happens over whatever you already use — email, Slack, or Zoom — with async updates plus scheduled calls to cover the time zone gap across US, UK, and EU hours.",
  },
  {
    q: 'Will there be extra charges beyond the quoted price?',
    a: "No. The price you're quoted after the discovery call includes everything listed for that tier — design, build, deployment, and the stated number of revision rounds. If you ask for something outside the original scope mid-project, you'll be told the added cost before any extra work starts, never after.",
  },
  {
    q: 'How long does a typical project take?',
    a: 'A Starter business website: 1–2 weeks. A Growth application with a backend: 2–4 weeks. A full-stack product with AI integration: 4–8 weeks. You get a specific timeline in the written scope, not "it depends."',
  },
  {
    q: 'What do you need from me to get started?',
    a: "A clear goal for the project, any existing brand assets (logo, colors, copy if you have it), and 20–30 minutes for the discovery call. If you don't have brand assets yet, I can work with a simple direction instead.",
  },
  {
    q: 'Do you only build with the MERN stack?',
    a: 'MERN (MongoDB, Express, React, Node.js) is my core stack because it lets me own the full application — frontend, backend, and database — without stitching together multiple vendors. For AI features, I integrate directly with OpenAI and Gemini APIs.',
  },
  {
    q: 'What happens after launch?',
    a: 'Every project includes a short post-launch support window to fix anything that comes up. Ongoing maintenance or new features after that are scoped and quoted separately.',
  },
]

function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div className="card-base overflow-hidden">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 p-6 text-left"
      >
        <span className="font-medium text-ink">{item.q}</span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-muted transition-transform duration-200 ${isOpen ? 'rotate-180 text-signal' : ''}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-sm leading-relaxed text-muted">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="section bg-surface/40">
      <div className="container-px mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Before you reach out"
          title="Budget, timeline, and what to expect"
          description="The questions every client asks eventually — answered upfront so we don't waste each other's time."
        />

        <div className="mt-12 flex flex-col gap-4">
          {faqs.map((item, i) => (
            <Reveal key={item.q} delay={i * 0.04}>
              <FaqItem item={item} isOpen={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? -1 : i)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}