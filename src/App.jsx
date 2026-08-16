import { motion } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import About from './components/About.jsx'
// import Pricing from './components/Pricing.jsx'
import Services from './components/Services.jsx'
import Process from './components/Process.jsx'
import Experience from './components/Experience.jsx'
import FAQ from './components/FAQ.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Grain from './components/Grain.jsx'
import CustomCursor from './components/CustomCursor.jsx'

export default function App() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-signal focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Grain />
<CustomCursor />
      <Navbar />
      <main id="main-content">
        <Hero />
        <Projects />
        <About />
        {/* <Pricing /> */}
        <Services />
        <Process />
        <Experience />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </motion.div>
  )
}
