import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ChevronLeft, ChevronRight, RefreshCw, Undo2 } from 'lucide-react'
import { events } from '../data/events.js'

const INTERVAL = 3000 // ms between automatic slide changes (3s)

export default function Journey() {
  const [i, setI] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const root = useRef(null)
  const cardRef = useRef(null)
  const n = events.length

  // GSAP 3D 180-degree flip animation
  useEffect(() => {
    if (!cardRef.current) return
    gsap.to(cardRef.current, {
      rotateY: isFlipped ? 180 : 0,
      duration: 0.85,
      ease: 'power3.inOut',
      transformPerspective: 1200,
      transformOrigin: 'center center',
    })
  }, [isFlipped])

  const goTo = useCallback((k) => {
    if (cardRef.current && isFlipped) {
      gsap.set(cardRef.current, { rotateY: 0 })
    }
    setIsFlipped(false)
    setI(k)
  }, [isFlipped])

  const step = useCallback((d) => {
    if (cardRef.current && isFlipped) {
      gsap.set(cardRef.current, { rotateY: 0 })
    }
    setIsFlipped(false)
    setI((p) => (p + d + n) % n)
  }, [isFlipped, n])

  // Auto-advance pauses while the card is flipped to read details
  useEffect(() => {
    if (isFlipped) return
    const t = setTimeout(() => setI((p) => (p + 1) % n), INTERVAL)
    return () => clearTimeout(t)
  }, [i, isFlipped, n])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-j]', {
        y: 36, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.14,
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const s = events[i] || events[0]

  // 3-thumbnail sliding window: prev, current (active), next
  const prevIdx = (i - 1 + n) % n
  const nextIdx = (i + 1) % n
  const visibleThumbnails = [
    { index: prevIdx, item: events[prevIdx], isActive: false },
    { index: i, item: events[i], isActive: true },
    { index: nextIdx, item: events[nextIdx], isActive: false },
  ]

  return (
    <section id="journey" ref={root} className="relative border-t border-white/20 px-4 py-[5rem] md:py-[7rem]">
      <h2
        data-j
        className="text-center font-display uppercase leading-[1.05] text-ink"
        style={{ fontSize: 'clamp(2.25rem, 5.2vw, 6.5rem)' }}
      >
        Our Journey
      </h2>
      <p data-j className="mt-4 text-center font-mono text-[0.8rem] uppercase tracking-wide text-mute md:text-[0.9rem]">
        Past events
      </p>

      <div data-j className="mx-auto mt-[3.5rem] w-full max-w-[115rem] md:px-[2rem]">
        {/* 3D Flip Card Container */}
        <div
          className="relative h-[24rem] md:h-[min(39vw,46rem)]"
          style={{ perspective: 1400, WebkitPerspective: 1400 }}
        >
          <div
            ref={cardRef}
            className="relative h-full w-full rounded-[1.25rem]"
            style={{
              transformStyle: 'preserve-3d',
              WebkitTransformStyle: 'preserve-3d',
            }}
          >
            {/* ── FRONT FACE ── */}
            <div
              onClick={() => setIsFlipped(true)}
              data-cursor
              className="absolute inset-0 h-full w-full cursor-pointer overflow-hidden rounded-[1.25rem] bg-surface select-none"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(0deg)',
                WebkitTransform: 'rotateY(0deg)',
                pointerEvents: isFlipped ? 'none' : 'auto',
              }}
            >
              {events.map((e, k) => (
                <img
                  key={e.src}
                  src={e.src}
                  alt={e.title}
                  loading={k === 0 ? 'eager' : 'lazy'}
                  draggable="false"
                  className={`absolute inset-0 h-full w-full select-none object-cover transition-all duration-[900ms] ease-out ${
                    k === i ? 'scale-100 opacity-100' : 'scale-105 opacity-0 pointer-events-none'
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

              <div key={i} className="absolute bottom-0 left-0 right-0 animate-[fade-up_.6s_ease-out] p-6 md:p-[2.5rem]">
                <h3 className="font-display text-[1.75rem] uppercase text-ink md:text-[2.5rem]">{s.title}</h3>
                <p className="mt-2 max-w-[60rem] font-mono text-[0.85rem] text-ink md:text-[1.1rem]">{s.text}</p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setIsFlipped(true)
                  }}
                  className="mt-4 inline-flex items-center gap-2 font-mono text-[0.85rem] text-[#38bdf8] transition-colors hover:text-white md:text-[1rem]"
                >
                  Click to reveal details <RefreshCw size={14} />
                </button>
              </div>
            </div>

            {/* ── BACK FACE ── */}
            <div
              onClick={() => setIsFlipped(false)}
              data-cursor
              className="absolute inset-0 flex h-full w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[1.25rem] border border-electric/30 p-6 text-center select-none md:p-[3.5rem]"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
                WebkitTransform: 'rotateY(180deg)',
                background: 'radial-gradient(ellipse at center, #0f2744 0%, #081326 55%, #030814 100%)',
                pointerEvents: isFlipped ? 'auto' : 'none',
              }}
            >
              <h3 className="font-display text-[2rem] uppercase tracking-wide text-[#38bdf8] md:text-[3rem]">
                {s.title}
              </h3>
              <p className="mt-4 max-w-[55rem] font-mono text-[0.85rem] leading-[1.8] text-ink/90 md:text-[1rem]">
                {s.details || s.text}
              </p>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setIsFlipped(false)
                }}
                className="mt-6 inline-flex items-center gap-2 font-mono text-[0.8rem] text-mute transition-colors hover:text-[#38bdf8] md:mt-8 md:text-[0.9rem]"
              >
                <Undo2 size={15} /> Click to flip back
              </button>
            </div>
          </div>
        </div>

        {/* 3 Thumbnails: previous, active in center, next */}
        <div className="mt-8 flex items-center justify-center gap-3 md:gap-4">
          {visibleThumbnails.map((t) => (
            <button
              key={`${t.index}-${t.item.src}`}
              onClick={() => goTo(t.index)}
              aria-label={`Show event ${t.index + 1}`}
              className={`overflow-hidden rounded-lg transition-all duration-300 ${
                t.isActive
                  ? 'h-[5.5rem] w-[7.5rem] ring-[3px] ring-electric'
                  : 'h-[4.5rem] w-[6rem] opacity-70 hover:opacity-100'
              }`}
            >
              <img src={t.item.src} alt="" loading="lazy" draggable="false" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>

        {/* Arrows + counter (e.g. 2 / 7) */}
        <div className="mt-8 flex items-center justify-center gap-8">
          <button
            onClick={() => step(-1)}
            aria-label="Previous event"
            className="grid h-[3.75rem] w-[3.75rem] place-items-center rounded-full bg-[#1b1b1f] text-white transition-colors hover:bg-[#2a2a30]"
          >
            <ChevronLeft />
          </button>
          <p className="font-mono text-[1.1rem] text-mute">
            <span className="font-semibold text-white">{i + 1}</span> / {n}
          </p>
          <button
            onClick={() => step(1)}
            aria-label="Next event"
            className="grid h-[3.75rem] w-[3.75rem] place-items-center rounded-full bg-[#1b1b1f] text-white transition-colors hover:bg-[#2a2a30]"
          >
            <ChevronRight />
          </button>
        </div>

        {/* Progress dashes for all 7 events */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {events.map((e, k) => (
            <button
              key={e.src}
              onClick={() => goTo(k)}
              aria-label={`Go to event ${k + 1}`}
              className="h-[3px] w-[2.25rem] overflow-hidden rounded-full bg-white/20"
            >
              {k === i && !isFlipped && (
                <span key={i} className="block h-full bg-white animate-[dash-fill_3s_linear_forwards]" />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
