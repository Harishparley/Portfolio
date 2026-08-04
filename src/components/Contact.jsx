import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { motion } from 'framer-motion'
import { Github, Linkedin, Loader2, Mail, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'

// Replace with your own EmailJS service, template, and public key.
// https://www.emailjs.com/docs/sdk/installation/
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'

const initialForm = { name: '', email: '', budget: '₹20,000 – ₹40,000', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.email.trim()) next.email = 'Please enter your email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address.'
    if (!form.message.trim()) next.message = 'Tell me a little about the project.'
    else if (form.message.trim().length < 10) next.message = 'A few more details would help (10+ characters).'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setStatus('loading')
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          budget: form.budget,
          message: form.message,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      )
      setStatus('success')
      setForm(initialForm)
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something worth shipping"
          description="Have a project in mind, or an opening on your team? Send a message and I'll reply within 24–48 hours."
        />
        {/* <p className="mt-3 max-w-2xl text-sm text-muted">
          Client testimonials will appear here as current projects wrap up — in the
          meantime, the case studies above show the reasoning behind every result.
        </p> */}

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="flex flex-col gap-5">
            <a
              href="mailto:harishparleyhp@gmail.com"
              className="card-base flex items-center gap-4 p-6 transition-colors hover:border-white/20"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-signal-soft text-signal">
                <Mail size={18} />
              </div>
              <div>
                <div className="text-sm text-muted">Email</div>
                <div className="font-medium text-ink">harishparleyhp@gmail.com</div>
              </div>
            </a>

            <a
              href="https://linkedin.com/in/harishparley"
              target="_blank"
              rel="noreferrer"
              className="card-base flex items-center gap-4 p-6 transition-colors hover:border-white/20"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-signal-soft text-signal">
                <Linkedin size={18} />
              </div>
              <div>
                <div className="text-sm text-muted">LinkedIn</div>
                <div className="font-medium text-ink">/in/harishparley</div>
              </div>
            </a>

            <a
              href="https://github.com/harishparley"
              target="_blank"
              rel="noreferrer"
              className="card-base flex items-center gap-4 p-6 transition-colors hover:border-white/20"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-signal-soft text-signal">
                <Github size={18} />
              </div>
              <div>
                <div className="text-sm text-muted">GitHub</div>
                <div className="font-medium text-ink">/harishparley</div>
              </div>
            </a>

            <div className="card-base flex items-center gap-4 p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-signal-soft text-signal">
                <MapPin size={18} />
              </div>
              <div>
                <div className="text-sm text-muted">Location</div>
                <div className="font-medium text-ink">India · Remote-friendly</div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="card-base p-7 sm:p-9">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-ink">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={`w-full rounded-lg border bg-white/[0.02] px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-signal ${
                    errors.name ? 'border-red-500/60' : 'border-line'
                  }`}
                />
                {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className={`w-full rounded-lg border bg-white/[0.02] px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-signal ${
                    errors.email ? 'border-red-500/60' : 'border-line'
                  }`}
                />
                {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="budget" className="mb-2 block text-sm font-medium text-ink">
                  Project budget
                </label>
                <select
                  id="budget"
                  name="budget"
                  value={form.budget}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-line bg-white/[0.02] px-4 py-3 text-sm text-ink focus:border-signal"
                >
                  <option className="bg-[#0A0A0A] text-white">$250 – $500</option>
                  <option className="bg-[#0A0A0A] text-white">$550 – $950</option>
                  <option className="bg-[#0A0A0A] text-white">$1,000 – $1,800+</option>
                  <option className="bg-[#0A0A0A] text-white">Not sure yet</option>
                </select>
                <p className="mt-1.5 text-xs text-muted">
                  Every range gets a real, honest answer — there's no minimum project size.
                </p>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or role..."
                  className={`w-full resize-none rounded-lg border bg-white/[0.02] px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-signal ${
                    errors.message ? 'border-red-500/60' : 'border-line'
                  }`}
                />
                {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
              </div>

              <button type="submit" disabled={status === 'loading'} className="btn-primary w-full disabled:opacity-70">
                {status === 'loading' ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    Send Message <Send size={16} />
                  </>
                )}
              </button>

              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 rounded-lg border border-mint/30 bg-mint/10 px-4 py-3 text-sm text-mint"
                >
                  <CheckCircle2 size={16} /> Message sent — I'll get back to you within 24–48 hours.
                </motion.div>
              )}
              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400"
                >
                  <AlertCircle size={16} /> Something went wrong. Please try again or email me directly.
                </motion.div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
