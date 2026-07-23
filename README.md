# Harish Parley — Portfolio

## v3 — density, reorder & depth pass

Fixed a real bug where project card images fell back to a solid black box
instead of the gradient placeholder (was using a fragile JS classList hack —
now a clean React state fallback). Cut sections from 13 to 9 by merging
Credibility into the Hero, Skills into a compact "Core Stack" block in About,
and folding Why-Work-With-Me and the Testimonials note into sections that
already covered the same ground. Moved Projects to the #2 slot, right after
Hero. Reduced section padding and tightened scroll-reveal timing so content
doesn't sit invisible mid-scroll. Added a layered shadow system (`card-lift`)
for real depth on hover, plus a subtle cursor-following 3D tilt on the hero
terminal card.

## v2 — conversion-audit rebuild

This version replaced: fake skill percentages (now proof-of-use tied to real
projects), dead "#" demo/GitHub links (now conditional — shows "deployment in
progress" honestly instead of a broken link), unverifiable vanity stats (now a
checkable credibility bar: GitHub, resume, availability), and a skeleton-style
testimonials placeholder (now an honest, confident statement). Added: full
case-study project modals (problem/solution/challenges/result), a "How I Work"
process section, and an FAQ answering budget/timeline for freelance clients.
See the in-chat audit for the full reasoning behind each change.


A premium, dark-themed portfolio for a Full Stack (MERN) & AI Integration Developer, built with React, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Build

```bash
npm run build
npm run preview
```

## Configure the contact form (EmailJS)

The contact form uses [EmailJS](https://www.emailjs.com/) so it can send real emails from the browser with no backend.

1. Create a free account at emailjs.com.
2. Create an **Email Service** (e.g. Gmail) — copy the **Service ID**.
3. Create an **Email Template** with `from_name`, `from_email`, `budget`, and `message` variables — copy the **Template ID**.
4. Copy your **Public Key** from Account → API Keys.
5. Open `src/components/Contact.jsx` and set:

```js
const EMAILJS_SERVICE_ID = 'your_service_id'
const EMAILJS_TEMPLATE_ID = 'your_template_id'
const EMAILJS_PUBLIC_KEY = 'your_public_key'
```

## Content to personalize

- `src/data/projects.js` — project details, demo & GitHub URLs
- `src/data/services.js` — services offered
- `src/data/skills.js` — skills & proficiency levels
- `src/data/experience.js` — timeline entries
- `src/components/Contact.jsx` — email, LinkedIn, GitHub, location
- `public/resume.pdf` — replace with your actual resume file (the Resume button downloads this path)

## Structure

```
src/
  components/    # One component per section, all self-contained
  data/          # Editable content, kept out of the components
  App.jsx        # Assembles the page
  index.css      # Design tokens as Tailwind utilities (see tailwind.config.js)
```

## Design system

- Background: near-black (#0A0A0A) with subtle radial glow + grid
- Accent: Electric Blue (#2E6BFF) paired with Premium Orange (#FF8A3C) for AI-related highlights
- Type: Space Grotesk (display) + Inter (body) + JetBrains Mono (labels/data)
- Motion: page fade-in, scroll reveals, hover micro-interactions, animated counters, typed terminal in the hero
