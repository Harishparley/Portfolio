import { motion } from 'framer-motion'

export default function Reveal({ children, delay = 0, y = 14, className = '', once = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '0px 0px -10% 0px', amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(delay, 0.25), ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
