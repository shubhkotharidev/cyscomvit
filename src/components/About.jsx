import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ChevronLeft, ChevronRight, RefreshCw } from 'lucide-react'
import { slides } from '../data/slides.js'

const INTERVAL = 3000 // ms between automatic slide changes

export default function About() {
  const [i, setI] = useState(0)
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const n = slides.length

  const goTo = useCallback((k) => { setOpen(false); setI(k) }, [])
  const step = useCallback((d) => goTo((i + d + n) % n), [i, n, goTo])

  // Auto-advance. The timer restarts whenever the slide changes, including manual changes.
  useEffect(() => {
    if (open) return
    const t = setTimeout(() => setI((p) => (p + 1) % n), INTERVAL)
    return () => clearTimeout(t)
  }, [i, open, n])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-reveal]', {
        y: 40, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.15,
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const s = slides[i]

  return (
    <section id="about" ref={root} className="relative bg-black px-4 py-[6rem] md:py-[8rem]">
      <p data-reveal className="text-center font-mono text-[0.875rem] uppercase tracking-wide text-ink">
    <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-24 h-24 bg-gradient-to-b from-transparent to-black" />
        Welcome to CYSCOM!
      </p>
      <h2
        data-reveal
        className="mx-auto mt-6 max-w-[80rem] text-center font-display uppercase leading-[1.1] text-ink"
        style={{ fontSize: 'clamp(2rem, 5.2vw, 6.5rem)' }}
      >
        Discover VIT Chennai’s only cybersecurity club
      </h2>

      {/* Carousel */}
      <div data-reveal className="mx-auto mt-[4rem] w-full max-w-[115rem] md:px-[2rem]">
        <div className="relative h-[22rem] overflow-hidden rounded-[1.25rem] bg-surface md:h-[min(34vw,40rem)]">
          {slides.map((sl, k) => (
            <img
              key={sl.src}
              src={sl.src}
              alt={sl.title}
              loading={k === 0 ? 'eager' : 'lazy'}
              draggable="false"
              className={`absolute inset-0 h-full w-full select-none object-cover transition-all duration-[900ms] ease-out ${
                k === i ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

          <div key={i} className="absolute bottom-0 left-0 right-0 animate-[fade-up_.6s_ease-out] p-6 md:p-[2.5rem]">
            <h3 className="font-display text-[1.75rem] uppercase text-ink md:text-[2.5rem]">{s.title}</h3>
            <p className="mt-2 max-w-[60rem] font-mono text-[0.85rem] text-ink md:text-[1.1rem]">{s.text}</p>
            {s.details && (
              <button
                onClick={() => setOpen(true)}
                className="mt-4 inline-flex items-center gap-2 font-mono text-[0.85rem] text-[#38bdf8] md:text-[1rem]"
              >
                Click to reveal details <RefreshCw size={14} />
              </button>
            )}
          </div>

          {open && s.details && (
            <div className="absolute inset-0 flex flex-col items-start justify-center gap-5 bg-black/80 p-6 backdrop-blur-sm md:p-[3rem]">
              <p className="max-w-[60rem] font-mono text-[0.95rem] text-ink md:text-[1.1rem]">{s.details}</p>
              <button onClick={() => setOpen(false)} className="font-mono text-[0.9rem] text-[#38bdf8]">Back</button>
            </div>
          )}
        </div>

        {/* Thumbnails */}
        <div className="mt-8 flex items-center justify-center gap-4">
          {slides.map((sl, k) => (
            <button
              key={sl.src}
              onClick={() => goTo(k)}
              aria-label={`Show slide ${k + 1}`}
              className={`overflow-hidden rounded-lg transition-all duration-300 ${
                k === i ? 'h-[5.5rem] w-[7.5rem] ring-[3px] ring-electric' : 'h-[4.5rem] w-[6rem] opacity-70 hover:opacity-100'
              }`}
            >
              <img src={sl.src} alt="" loading="lazy" draggable="false" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>

        {/* Arrows + counter */}
        <div className="mt-8 flex items-center justify-center gap-8">
          <button onClick={() => step(-1)} aria-label="Previous slide" className="grid h-[3.75rem] w-[3.75rem] place-items-center rounded-full bg-[#1b1b1f] text-white transition-colors hover:bg-[#2a2a30]">
            <ChevronLeft />
          </button>
          <p className="font-mono text-[1.1rem] text-mute">
            <span className="font-semibold text-white">{i + 1}</span> / {n}
          </p>
          <button onClick={() => step(1)} aria-label="Next slide" className="grid h-[3.75rem] w-[3.75rem] place-items-center rounded-full bg-[#1b1b1f] text-white transition-colors hover:bg-[#2a2a30]">
            <ChevronRight />
          </button>
        </div>

        {/* Progress dashes: the active one fills over the 4s interval */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {slides.map((sl, k) => (
            <button key={sl.src} onClick={() => goTo(k)} aria-label={`Go to slide ${k + 1}`} className="h-[3px] w-[2.25rem] overflow-hidden rounded-full bg-white/20">
              {k === i && <span key={i} className="block h-full bg-white animate-[dash-fill_3s_linear_forwards]" />}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}