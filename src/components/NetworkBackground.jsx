import { useEffect, useRef } from 'react'

/**
 * NetworkBackground
 * A subtle animated node/constellation network — nodes drift slowly and
 * draw a connecting line when they're near each other. Reads as "systems
 * being built" rather than a generic gradient blob.
 *
 * Usage: drop this as the FIRST child inside any relatively-positioned
 * section (e.g. your Hero section), then make sure your actual content
 * has a higher z-index (e.g. add `relative z-10` to the content wrapper).
 *
 *   <section className="relative ...">
 *     <NetworkBackground />
 *     <div className="relative z-10">...your existing hero content...</div>
 *   </section>
 */
export default function NetworkBackground({
  nodeColor = '46, 107, 255', // rgb for your `signal` blue — change to match your palette
  lineColor = '255, 138, 60', // rgb for your `forge` orange
  density = 0.00009, // nodes per pixel of canvas area — tune for more/fewer dots
  maxDistance = 140, // px — how close two nodes must be to draw a connecting line
}) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let nodes = []
    let animationId = null

    function resize() {
      const parent = canvas.parentElement
      width = canvas.width = parent.offsetWidth
      height = canvas.height = parent.offsetHeight
      const count = Math.min(Math.floor(width * height * density), 90)
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.5 + 0.5,
      }))
    }

    function step() {
      ctx.clearRect(0, 0, width, height)

      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy
        if (n.x < 0 || n.x > width) n.vx *= -1
        if (n.y < 0 || n.y > height) n.vy *= -1
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i]
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < maxDistance) {
            const opacity = (1 - dist / maxDistance) * 0.35
            ctx.strokeStyle = `rgba(${lineColor}, ${opacity})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      for (const n of nodes) {
        ctx.fillStyle = `rgba(${nodeColor}, 0.6)`
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()
      }

      animationId = requestAnimationFrame(step)
    }

    resize()
    window.addEventListener('resize', resize)

    if (prefersReducedMotion) {
      // Draw a single static frame instead of animating continuously
      step()
      cancelAnimationFrame(animationId)
    } else {
      step()
    }

    return () => {
      window.removeEventListener('resize', resize)
      if (animationId) cancelAnimationFrame(animationId)
    }
  }, [nodeColor, lineColor, density, maxDistance])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-60"
    />
  )
}