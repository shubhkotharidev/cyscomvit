import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { board, cabinet } from '../data/team.js'

/* ─── Fallback avatar ──────────────────────────────────────────────────── */
function Initials({ name }) {
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <div
      className="flex h-full w-full items-center justify-center"
      style={{ background: 'linear-gradient(135deg, #1b2566 0%, #2a1d5e 60%, #0b0b18 100%)' }}
    >
      <span className="font-display text-[1.8rem] uppercase text-electric">{initials}</span>
    </div>
  )
}

/* ─── Board card (tall portrait) ───────────────────────────────────────── */
function BoardCard({ m }) {
  return (
    <div
      data-tm
      className="group flex flex-col overflow-hidden rounded-[1.25rem] border border-electric/25 bg-black transition-all duration-300 hover:-translate-y-1 hover:border-electric/60"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-surface">
        {m.photo ? (
          <img
            src={m.photo}
            alt={m.name}
            loading="lazy"
            draggable="false"
            className="h-full w-full select-none object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <Initials name={m.name} />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      </div>

      <div className="flex flex-col gap-1 p-4">
        <h3 className="font-display text-[1.25rem] uppercase leading-none text-ink">{m.name}</h3>
        <p className="mt-1 flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-electric">
          <span className="h-[6px] w-[6px] rounded-full bg-electric" />
          {m.role}
        </p>
      </div>
    </div>
  )
}

/* ─── Cabinet card (small portrait) ────────────────────────────────────── */
function CabinetCard({ m }) {
  return (
    <div
      data-tm
      className="group flex flex-col overflow-hidden rounded-[1rem] border border-electric/20 bg-black transition-all duration-300 hover:-translate-y-1 hover:border-electric/50"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-surface">
        {m.photo ? (
          <img
            src={m.photo}
            alt={m.name}
            loading="lazy"
            draggable="false"
            className="h-full w-full select-none object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <Initials name={m.name} />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      </div>

      <div className="flex flex-col gap-1 p-3">
        <h3 className="font-display text-[1rem] uppercase leading-none text-ink">{m.name}</h3>
        <p className="mt-1 flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-electric">
          <span className="h-[5px] w-[5px] rounded-full bg-electric" />
          {m.role}
        </p>
      </div>
    </div>
  )
}

/* ─── Section heading ──────────────────────────────────────────────────── */
function SectionHeading({ children }) {
  return (
    <div data-tm-head className="mb-[2.5rem] flex items-center gap-6">
      <h2
        className="font-display uppercase text-ink"
        style={{ fontSize: 'clamp(2rem, 4.5vw, 5rem)' }}
      >
        {children}
      </h2>
      <span className="flex-1 border-t border-white/15" />
    </div>
  )
}

/* ─── Page ─────────────────────────────────────────────────────────────── */
export default function TeamPage() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero + intro text
      gsap.from('[data-tm-in]', {
        y: 34, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12, delay: 0.1,
      })

      // Section headings
      gsap.set('[data-tm-head]', { opacity: 0, x: -24 })
      ScrollTrigger.batch('[data-tm-head]', {
        start: 'top 90%', once: true,
        onEnter: (els) =>
          gsap.to(els, { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out', stagger: 0.1 }),
      })

      // Cards
      gsap.set('[data-tm]', { opacity: 0, y: 40 })
      ScrollTrigger.batch('[data-tm]', {
        start: 'top 93%', once: true,
        onEnter: (els) =>
          gsap.to(els, { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out', stagger: 0.08 }),
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="px-4 pb-[6rem] pt-[8rem] md:px-[1.6rem] md:pt-[9.5rem]">

      {/* ── Hero photo ───────────────────────────────────────────────── */}
      <div
        data-tm-in
        className="mx-auto mb-[4.5rem] h-[22rem] max-w-[120rem] overflow-hidden rounded-[1.5rem] border border-white/10 bg-surface md:h-[38rem]"
      >
        {/* Replace src with your real team photo */}
        <img
          src="/team/group-photo.webp"
          alt="CYSCOM team group photo"
          loading="eager"
          draggable="false"
          className="h-full w-full select-none object-cover object-center"
          onError={(e) => { e.currentTarget.style.display = 'none' }}
        />
        {/* Shown only when the image is missing */}
        <div
          className="flex h-full w-full items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #0b0b18 0%, #1b2566 50%, #2a1d5e 100%)' }}
        >
          <p className="font-mono text-[0.9rem] uppercase tracking-widest text-electric/60">
            Team photo coming soon
          </p>
        </div>
      </div>

      {/* ── Page title ───────────────────────────────────────────────── */}
      <p data-tm-in className="text-center font-mono text-[0.85rem] uppercase tracking-[0.12em] text-[#38bdf8] md:text-[1rem]">
        The people behind CYSCOM
      </p>
      <h1
        data-tm-in
        className="mx-auto mt-6 max-w-[70rem] text-center font-display uppercase leading-[1.08] text-ink"
        style={{ fontSize: 'clamp(2.5rem, 6vw, 7.5rem)' }}
      >
        Our Team
      </h1>
      <p data-tm-in className="mx-auto mt-8 mb-[4rem] max-w-[52rem] text-center font-sans text-[1rem] font-medium leading-[1.9rem] text-mute md:text-[1.25rem] md:leading-[2.1rem]">
        Driven by curiosity, united by a passion for cybersecurity.
      </p>

      {/* ── The Board ────────────────────────────────────────────────── */}
      <div className="mx-auto max-w-[72rem]">
        <SectionHeading>The Board</SectionHeading>
        <div className="grid gap-5 grid-cols-3">
          {board.map((m) => <BoardCard key={m.id} m={m} />)}
        </div>
      </div>

      {/* ── The Cabinet ──────────────────────────────────────────────── */}
      <div className="mx-auto mt-[5rem] max-w-[120rem]">
        <h2
          data-tm-head
          className="mb-[2.5rem] text-center font-display uppercase text-ink"
          style={{ fontSize: 'clamp(2rem, 4.5vw, 5rem)' }}
        >
          The Cabinet
        </h2>

        <div className="flex flex-col gap-[3.5rem]">
          {cabinet.map((dept) => (
            <div key={dept.dept}>
              {/* Department label */}
              <div className="mb-4 flex items-center justify-center gap-4">
                <span className="h-[7px] w-[7px] rounded-full bg-electric" />
                <p className="font-mono text-[0.78rem] uppercase tracking-[0.14em] text-electric">
                  {dept.dept}
                </p>
                <span className="h-[7px] w-[7px] rounded-full bg-electric" />
              </div>

              {/* Members row — centred */}
              <div className="flex flex-wrap justify-center gap-4">
                {dept.members.map((m) => (
                  <div key={m.id} className="w-[9rem] flex-shrink-0 sm:w-[10rem] md:w-[11rem]">
                    <CabinetCard m={m} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}
