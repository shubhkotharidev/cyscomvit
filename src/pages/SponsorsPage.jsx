import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { sponsors } from '../data/sponsors.js'

function Card({ s }) {
  const Tag = s.href ? 'a' : 'div'
  const link = s.href ? { href: s.href, target: '_blank', rel: 'noreferrer' } : {}

  return (
    <Tag
      {...link}
      data-sp data-cursor
      className="group flex flex-col overflow-hidden rounded-[1.1rem] border border-electric/25 bg-black transition-all duration-300 hover:-translate-y-1 hover:border-electric/60"
    >
      <div
        className="flex h-[13rem] items-center justify-center overflow-hidden p-6"
        style={{ background: 'linear-gradient(180deg, #1b2566 0%, #2a1d5e 60%, #0b0b18 100%)' }}
      >
        <img
          src={s.logo} alt={`${s.name} logo`} loading="lazy" draggable="false"
          className="max-h-full max-w-full select-none object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-[1.5rem] uppercase leading-none text-ink">{s.name}</h3>
          <span aria-hidden className="h-6 w-[2px] bg-electric" />
        </div>
        <p className="mt-4 flex-1 font-sans text-[0.95rem] leading-[1.55rem] text-mute">{s.desc}</p>
        <p className="mt-5 flex items-center gap-2 font-mono text-[0.75rem] uppercase tracking-wide text-electric">
          <span className="h-[7px] w-[7px] rounded-full bg-electric" /> {s.type ?? 'Partner'}
        </p>
      </div>
    </Tag>
  )
}

export default function SponsorsPage() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-sp-in]', { y: 34, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12, delay: 0.1 })
      gsap.set('[data-sp]', { opacity: 0, y: 40 })
      ScrollTrigger.batch('[data-sp]', {
        start: 'top 92%', once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1 }),
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="px-4 pb-[6rem] pt-[8rem] md:px-[1.6rem] md:pt-[9.5rem]">
      <p data-sp-in className="text-center font-mono text-[0.85rem] uppercase tracking-[0.12em] text-[#38bdf8] md:text-[1rem]">
        Our partners
      </p>
      <h1
        data-sp-in
        className="mx-auto mt-6 max-w-[70rem] text-center font-display uppercase leading-[1.08] text-ink"
        style={{ fontSize: 'clamp(2.5rem, 6vw, 7.5rem)' }}
      >
        Our sponsors &amp; supporters
      </h1>
      <p data-sp-in className="mx-auto mt-8 max-w-[52rem] text-center font-sans text-[1rem] font-medium leading-[1.9rem] text-mute md:text-[1.25rem] md:leading-[2.1rem]">
        We are grateful to the organisations who believed in our mission to cultivate a thriving cybersecurity community at VIT Chennai.
      </p>

      <div className="mx-auto mt-[4rem] grid max-w-[120rem] gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {sponsors.map((s) => <Card key={s.name} s={s} />)}
      </div>

      <p className="mt-[4rem] text-center font-mono text-[0.95rem] text-mute">
        Interested in partnering with us? Reach out to the team.
      </p>
    </section>
  )
}
