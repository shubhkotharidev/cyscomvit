import { useEffect, useRef } from 'react'

const LINK_DIST = 150

export default function Background() {
  const ref = useRef(null)

  useEffect(() => {
    const c = ref.current
    const ctx = c.getContext('2d')
    const reduce = false
    let w, h, pts = [], raf

    const init = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2)
      w = innerWidth; h = innerHeight
      c.width = w * dpr; c.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(90, (w * h) / 22000))
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.3 + 0.8, a: Math.random() * Math.PI * 2,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.lineWidth = 0.6
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i]
        if (!reduce) {
          p.a += 0.006
p.x += p.vx + Math.cos(p.a) * 0.08
p.y += p.vy + Math.sin(p.a) * 0.08
          if (p.x < 0 || p.x > w) p.vx *= -1
          if (p.y < 0 || p.y > h) p.vy *= -1
        }
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d2 = dx * dx + dy * dy
          if (d2 < LINK_DIST * LINK_DIST) {
            ctx.strokeStyle = `rgba(115,159,200,${(1 - Math.sqrt(d2) / LINK_DIST) * 0.2})`
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke()
          }
        }
      }
      ctx.fillStyle = '#739FC8'
      for (const p of pts) { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill() }
      ctx.shadowBlur = 0
      if (!reduce) raf = requestAnimationFrame(draw)
    }

    const start = () => { cancelAnimationFrame(raf); init(); draw() }
    const onVis = () => (document.hidden ? cancelAnimationFrame(raf) : !reduce && draw())
    start()
    addEventListener('resize', start)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', start)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return (
    <div aria-hidden className="fixed inset-0 z-0 bg-black pointer-events-none">
      <div
        className="absolute inset-0 animate-[grid-drift_6s_linear_infinite]"
        style={{
          backgroundImage:
  'linear-gradient(rgba(25,65,110,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(25,65,110,0.12) 1px, transparent 1px)',
backgroundSize: '32px 32px',
        }}
      />
      <canvas ref={ref} className="absolute inset-0 w-full h-full" />
    </div>
  )
}
