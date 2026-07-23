export const projects = [
  {
    id: 'quicksell',
    index: '01',
    name: 'QuickSell',
    category: 'Hyper-Local P2P Marketplace',
    tagline: 'A two-sided marketplace with real-time negotiation, built like a real product.',
    problem:
      'Local second-hand selling in most cities still runs through unstructured WhatsApp groups and classifieds — no location filtering, no in-app negotiation, no trust layer between buyer and seller.',
    solution:
      'Built a full MERN marketplace where sellers list items with photos and location, buyers discover listings nearby, and both sides negotiate in a real-time chat thread tied to that specific listing — not a generic inbox.',
    features: [
      'Location-based listing discovery with filters',
      'Real-time buyer–seller chat scoped per listing (Socket.io)',
      'Image uploads and optimization via Cloudinary',
      'Auth, listing management, and status tracking (available/sold)',
    ],
    challenges:
      'Chat needed to survive reconnects and stay isolated per conversation. Solved with a room-per-listing socket architecture and optimistic UI updates, so a dropped connection on mobile data doesn\'t lose or duplicate messages.',
    result:
      'A working two-sided marketplace loop — list, discover, negotiate, transact — the same core mechanic behind products like OLX or Facebook Marketplace, built solo end to end.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Cloudinary'],
    tier: 'Full Product',
    investment: 'Projects like this typically run ₹70,000–₹1,20,000 depending on features.',
    image: '/projects/quicksell.png',
    demoUrl: '',
    githubUrl: '',
    color: 'forge',
  },
  {
    id: 'ai-project',
    index: '02',
    name: 'AI Document Intelligence',
    category: 'AI-Powered Application',
    tagline: 'OCR plus LLM reasoning, turning scanned paperwork into structured, usable data.',
    problem:
      'Businesses still process scanned invoices, forms, and receipts by hand. Raw OCR text alone is too noisy and unstructured to use directly in a workflow.',
    solution:
      'Layered prompt-engineered OpenAI/Gemini passes on top of raw OCR output — one pass corrects and structures the extracted text, a second validates it against expected fields — before handing a clean, editable result to the user.',
    features: [
      'OCR extraction on uploaded/scanned documents',
      'LLM-based structuring and field validation',
      'Prompt pipelines tuned for consistent, repeatable output',
      'Human-in-the-loop review before data is finalized',
    ],
    challenges:
      'Raw OCR output is inconsistent across document formats. Fixed with a two-pass prompt design: extract-and-correct, then structure-and-validate, instead of asking one prompt to do everything at once.',
    result:
      'A repeatable pattern for the AI integration work businesses actually pay for — unstructured documents in, structured data out — cutting manual entry effort significantly on repetitive document types.',
    stack: ['React', 'Node.js', 'OpenAI API', 'Gemini API', 'OCR'],
    tier: 'Full Product + AI',
    investment: 'AI-integrated builds like this typically run ₹60,000–₹1,00,000+, scoped to which AI feature you need.',
    image: '/projects/ai-document-intelligence.png',
    demoUrl: '',
    githubUrl: '',
    color: 'signal',
  },
  {
    id: 'wanderlust',
    index: '03',
    name: 'Wanderlust',
    category: 'Full-Stack Booking Platform',
    tagline: 'An Airbnb-style booking platform covering the full listing-to-review loop.',
    problem:
      'Demonstrating full MERN capability needs more than CRUD — it needs a realistic, multi-entity data model (listings, bookings, reviews, users) handled cleanly under one UI.',
    solution:
      'Built a complete stay-booking platform: hosts create and manage listings, guests search and book, and a review system closes the loop — all on a normalized MongoDB schema instead of a flattened, single-collection shortcut.',
    features: [
      'Full CRUD listing management for hosts',
      'Review and rating system',
      'Map-based location search',
      'Session-based authentication and authorization',
    ],
    challenges:
      'Keeping the UI uncluttered against a genuinely relational data model. Solved by normalizing the schema in MongoDB and only ever surfacing the fields a given screen actually needs.',
    result:
      'A production-shaped reference for full-stack ability: real data modeling, real auth, and a UI that doesn\'t buckle once the data gets complex.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    tier: 'Full Product',
    investment: 'Full-stack platforms with this much data complexity typically run ₹70,000–₹1,10,000.',
    image: '/projects/wanderlust.png',
    demoUrl: '',
    githubUrl: '',
    color: 'signal',
  },
  {
    id: 'premium-gym',
    index: '04',
    name: 'Premium Gym Website',
    category: 'Business Website',
    tagline: 'A conversion-first business site built around one job: get the trial sign-up.',
    problem:
      'Most local fitness businesses run on outdated, slow, template-based websites that don\'t convert visitors into trial members.',
    solution:
      'Designed and built a fast, mobile-first site structured around a single funnel — plans, trainers, and schedule all leading to one clear trial sign-up path, instead of competing calls-to-action.',
    features: [
      'Membership plan comparison',
      'Trainer profiles and class schedule',
      'Lead-capture form wired for follow-up',
      'Sub-2-second load time on mobile',
    ],
    challenges:
      'The brief wanted a strong visual identity without sacrificing speed. Kept animation to entrance reveals only and optimized/lazy-loaded every image so the heavy visual direction didn\'t cost load time.',
    result:
      'A credible, agency-grade web presence for a local business, built to be judged on trial sign-ups rather than just visual polish.',
    stack: ['React', 'Tailwind CSS', 'Framer Motion'],
    tier: 'Starter Business Website',
    investment: 'This is the tier a ₹20,000–₹50,000 budget typically covers — a focused, single-funnel business site, not a full application.',
    image: '/projects/premium-gym.png',
    demoUrl: '',
    githubUrl: '',
    color: 'forge',
  },
  {
    id: 'cafe-website',
    index: '05',
    name: 'Cafe Website',
    category: 'Business Website · Food & Beverage',
    tagline: 'A warm, visual-first site built to get a cafe found on Google and walked into.',
    problem:
      'Most neighborhood cafes are discovered by word of mouth or Instagram alone — no dedicated site means no Google presence, no easy way to check the menu or hours before visiting, and no professional first impression for a new customer.',
    solution:
      'Building a single-page site centered on what a customer actually checks before visiting: menu highlights, ambience photos, hours, and location — with the ordering/reservation path (via WhatsApp or a contact form) as the one clear action on every screen.',
    features: [
      'Visual menu section with categories',
      'Photo gallery for ambience and food',
      'Hours, location, and map embed',
      'One-tap WhatsApp / contact-form ordering path',
    ],
    challenges:
      'Cafes live and die on visual appeal, but image-heavy pages are usually slow. Solving this with lazy-loaded, compressed imagery so the site stays fast on mobile data without losing the visual warmth that sells the place.',
    result:
      'In progress — full case study and live link will be added once the project ships.',
    stack: ['React', 'Tailwind CSS', 'Framer Motion'],
    tier: 'Starter Business Website',
    investment: 'This is the tier a ₹20,000–₹50,000 budget typically covers — a focused, single-funnel business site, not a full application.',
    image: '/projects/cafe-website.png',
    status: 'upcoming',
    expectedCompletion: 'Launching this week',
    demoUrl: '',
    githubUrl: '',
    color: 'forge',
  },
  {
    id: 'spicecraft-restaurant',
    index: '06',
    name: 'SpiceCraft Restaurant',
    category: 'Business Website · Restaurant',
    tagline: 'A full-service restaurant site built to handle menu, reservations, and first impressions in one place.',
    problem:
      'SpiceCraft needed a professional web presence that matches the quality of the dining experience — one that lets customers browse the full menu, understand the restaurant\'s identity, and reach out for reservations without relying on phone calls alone.',
    solution:
      'Building a multi-section site — menu, about/story, gallery, and reservations — structured so a first-time visitor to the site can go from "discovering the restaurant" to "sending a reservation inquiry" in a few clicks.',
    features: [
      'Full menu with categories and pricing',
      'Reservation / inquiry form',
      'Restaurant story and photo gallery',
      'Mobile-first, fast-loading design',
    ],
    challenges:
      'Restaurant sites often try to do too much at once. Keeping the structure disciplined — one primary action (reservation inquiry) per page, everything else supporting that goal instead of competing with it.',
    result:
      'In progress — full case study and live link will be added once the project ships.',
    stack: ['React', 'Tailwind CSS', 'Framer Motion'],
    tier: 'Starter Business Website',
    investment: 'This is the tier a ₹20,000–₹50,000 budget typically covers — a focused, single-funnel business site, not a full application.',
    image: '/projects/spicecraft-restaurant.png',
    status: 'upcoming',
    expectedCompletion: 'Launching this week',
    demoUrl: '',
    githubUrl: '',
    color: 'signal',
  },
]
