import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const SEL = 'a, button, [data-cursor]'
const PAD = 10
const corners = [
  'top-0 left-0 border-t-2 border-l-2',
  'top-0 right-0 border-t-2 border-r-2',
  'bottom-0 left-0 border-b-2 border-l-2',
  'bottom-0 right-0 border-b-2 border-r-2',
]

export default function Cursor() {
  const frame = useRef(null)
  const dot = useRef(null)

  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const f = frame.current, d = dot.current
    f.style.display = d.style.display = 'block'

    const m = { x: innerWidth / 2, y: innerHeight / 2 }
    const s = { x: m.x - 19, y: m.y - 19, w: 38, h: 38, r: -14, k: 1 }
    let hot = null, down = false

    const move = (e) => { m.x = e.clientX; m.y = e.clientY }
    const over = (e) => { hot = e.target.closest?.(SEL) || null }
    const dn = () => (down = true)
    const up = () => (down = false)

    const tick = () => {
      const t = hot && hot.isConnected
        ? (() => {
            const r = hot.getBoundingClientRect()
            return { x: r.left - PAD, y: r.top - PAD, w: r.width + PAD * 2, h: r.height + PAD * 2, r: Math.round(s.r / 360) * 360 }
          })()
        : { x: m.x - 19, y: m.y - 19, w: 38, h: 38, r: null }
      const a = 0.22
      s.x += (t.x - s.x) * a; s.y += (t.y - s.y) * a
      s.w += (t.w - s.w) * a; s.h += (t.h - s.h) * a
      if (t.r === null) s.r += 1.5
      else s.r += (t.r - s.r) * a
      s.k += ((down ? 0.92 : 1) - s.k) * 0.3
      gsap.set(f, { x: s.x, y: s.y, width: s.w, height: s.h, rotate: s.r, scale: s.k })
      gsap.set(d, { x: s.x + s.w / 2, y: s.y + s.h / 2 })
    }

    addEventListener('mousemove', move)
    addEventListener('mouseover', over)
    addEventListener('mousedown', dn)
    addEventListener('mouseup', up)
    gsap.ticker.add(tick)
    return () => {
      removeEventListener('mousemove', move)
      removeEventListener('mouseover', over)
      removeEventListener('mousedown', dn)
      removeEventListener('mouseup', up)
      gsap.ticker.remove(tick)
    }
  }, [])

  return (
    <div aria-hidden className="pointer-events-none">
      <div ref={frame} className="fixed left-0 top-0 z-[100] hidden">
        {corners.map((c) => (
          <span key={c} className={`absolute h-[14px] w-[14px] border-white ${c}`} />
        ))}
      </div>
      <span ref={dot} className="fixed left-0 top-0 z-[101] -ml-[2.5px] -mt-[2.5px] hidden h-[5px] w-[5px] rounded-full bg-white" />
    </div>
  )
}