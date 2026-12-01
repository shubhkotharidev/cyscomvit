import { useEffect, useRef } from 'react'

const FOCAL = 6
const BASE_SPIN = 0.003 // idle rotation of the whole ring system (radians per frame)
const COLOR = '56,189,248' // cyan, as r,g,b

// tilt/off: orientation of the ring · rad: size relative to the logo · speed: dash + arrow travel (negative = reverse)
// drift: how fast the ring turns around the vertical axis · wob: how fast its tilt rocks back and forth
const RINGS = [
  { tilt: 0.55, off: 0.0, rad: 1.5, speed: 0.5, w: 2.2, dashed: true, drift: 0.35, wob: 0.6 },
  { tilt: -0.95, off: 1.2, rad: 1.5, speed: -0.4, w: 2.2, dashed: true, drift: -0.3, wob: 0.45 },
  { tilt: 1.35, off: 2.3, rad: 1.38, speed: 0.35, w: 1.6, dashed: true, drift: 0.45, wob: 0.8 },
  { tilt: 0.05, off: 0.0, rad: 1.62, speed: 0, w: 0.8, dashed: false, drift: -0.2, wob: 0.5 },
]
const PTS = 112
const rot = ([x, y, z], ax, ay) => {
  let c = Math.cos(ay), s = Math.sin(ay)
  ;[x, z] = [x * c + z * s, -x * s + z * c]
  c = Math.cos(ax); s = Math.sin(ax)
  ;[y, z] = [y * c - z * s, y * s + z * c]
  return [x, y, z]
}

export default function DysonSphere({ logo = '/logo.webp', className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current, ctx = canvas.getContext('2d')
    const reduce = false
    const img = new Image(); img.src = logo
    const st = { ax: 0.3, ay: 0.4, vy: BASE_SPIN, tilt: 0, drag: false, lastX: 0, t: 0 }
    let size = 0, R = 0, raf = 0, visible = true

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2)
      size = canvas.clientWidth
      canvas.width = canvas.height = size * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      R = size * 0.27
      if (reduce) draw()
    }

    const draw = () => {
      const cx = size / 2, cy = size / 2
      ctx.clearRect(0, 0, size, size)
      const proj = (v, s) => {
        const [x, y, z] = rot([v[0] * s, v[1] * s, v[2] * s], st.ax, st.ay)
        const k = FOCAL / (FOCAL - z)
        return { x: cx + x * R * k, y: cy + y * R * k, z, k }
      }
      const at = (rg, a) =>
  proj(rot([Math.cos(a), 0, Math.sin(a)], rg.tilt + Math.sin(st.t * rg.wob) * 0.5, rg.off + st.t * rg.drift), rg.rad)

      const pass = (front) => {
        const ok = (z) => (z >= 0) === front
        ctx.lineCap = 'round'
        for (const rg of RINGS) {
          const pts = Array.from({ length: PTS }, (_, i) => at(rg, (i / PTS) * Math.PI * 2))
          const phase = Math.floor(st.t * rg.speed * 14)
          ctx.lineWidth = rg.w
          for (let i = 0; i < PTS; i++) {
            const a = pts[i], b = pts[(i + 1) % PTS], z = (a.z + b.z) / 2
            if (!ok(z)) continue
            if (rg.dashed && (((i + phase) % 8) + 8) % 8 >= 5) continue // 5 on, 3 off
            ctx.strokeStyle = `rgba(${COLOR},${0.3 + ((z + 1.6) / 3.2) * 0.7})`
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
          }
        }
      }

      pass(false) // back halves of the rings
      if (img.complete && img.naturalWidth) { // logo in the middle
        const w = R * 1.25, h = w * (img.naturalHeight / img.naturalWidth)
        ctx.drawImage(img, cx - w / 2, cy - h / 2, w, h)
      }
      pass(true) // front halves of the rings cross over the logo
    }

    const loop = () => {
      st.t += 0.016
      if (!st.drag) { st.ay += st.vy; st.vy += (BASE_SPIN - st.vy) * 0.03 } // drag momentum fades back to idle
      st.ax += (0.3 + st.tilt - st.ax) * 0.05
      draw()
      raf = visible ? requestAnimationFrame(loop) : 0
    }

    const down = (e) => { st.drag = true; st.lastX = e.clientX; canvas.setPointerCapture(e.pointerId) }
    const move = (e) => {
      if (st.drag) { const d = (e.clientX - st.lastX) * 0.008; st.ay += d; st.vy = d; st.lastX = e.clientX }
      else st.tilt = (e.offsetY / size - 0.5) * 0.6
    }
    const up = () => (st.drag = false)
    const leave = () => (st.tilt = 0)

    const ro = new ResizeObserver(resize); ro.observe(canvas)
    img.onload = () => reduce && draw()
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !raf && !reduce) raf = requestAnimationFrame(loop)
    })
    io.observe(canvas)
    if (!reduce) {
      canvas.addEventListener('pointerdown', down)
      canvas.addEventListener('pointermove', move)
      canvas.addEventListener('pointerup', up)
      canvas.addEventListener('pointercancel', up)
      canvas.addEventListener('pointerleave', leave)
    }
    resize()
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect()
      canvas.removeEventListener('pointerdown', down)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerup', up)
      canvas.removeEventListener('pointercancel', up)
      canvas.removeEventListener('pointerleave', leave)
    }
  }, [logo])

  return <canvas ref={ref} aria-label="Orbiting rings around the CYSCOM logo" className={`touch-pan-y ${className}`} />
}