import { useEffect, useRef } from 'react'
import gsap from 'gsap'

// Where CONTACT US goes. "#contact" scrolls to the footer.
const CONTACT_URL = '#contact'

export default function JoinCta() {
  const root = useRef(null)

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      gsap.from('[data-cta-in]', {
        y: 36, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.14,
        scrollTrigger: { trigger: root.current, start: 'top 70%' },
      })
      if (reduce) return
      gsap.from('[data-cta-img="l"]', { xPercent: -25, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 70%' } })
      gsap.from('[data-cta-img="r"]', { xPercent: 25, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 70%' } })
      gsap.to('[data-cta-img]', {
        yPercent: 8, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="recruitments" ref={root} className="relative px-4 py-[4rem] md:px-[3rem] md:py-[5rem]">
      <div
        className="relative mx-auto flex min-h-[32rem] max-w-[115rem] flex-col items-center justify-center overflow-hidden rounded-[1.25rem] border border-electric/30 px-6 py-[5rem] text-center md:min-h-[44rem]"
        style={{ background: 'linear-gradient(160deg, #0e1a4a 0%, #2a1050 45%, #07020f 100%)' }}
      >
        {/* Decorative photos (desktop only) */}
        <div
          data-cta-img="l" aria-hidden
          className="pointer-events-none absolute left-[2.5%] top-[10%] z-0 hidden aspect-[3/2] w-[16rem] -rotate-[4deg] overflow-hidden rounded-2xl border border-white/15 shadow-2xl shadow-black/60 md:block lg:w-[22rem] xl:w-[26rem]"
        >
          <img src="/images/join-1.webp" alt="" loading="lazy" draggable="false" className="h-full w-full object-cover object-center opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        </div>
        <div
          data-cta-img="r" aria-hidden
          className="pointer-events-none absolute bottom-[12%] right-[2.5%] z-0 hidden aspect-[3/2] w-[16rem] rotate-[4deg] overflow-hidden rounded-2xl border border-white/15 shadow-2xl shadow-black/60 md:block lg:w-[22rem] xl:w-[26rem]"
        >
          <img src="/images/join-2.webp" alt="" loading="lazy" draggable="false" className="h-full w-full object-cover object-top opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        </div>

        <p data-cta-in className="relative z-10 font-mono text-[0.85rem] uppercase tracking-wide text-ink md:text-[1rem]">
          Join CYSCOM
        </p>
        <h2
          data-cta-in
          className="relative z-10 mt-6 font-display uppercase leading-[1.1] text-ink"
          style={{ fontSize: 'clamp(2.25rem, 5.6vw, 7rem)' }}
        >
          Let’s build the<br />new era of<br />hacking together.
        </h2>
        <a
          data-cta-in href={CONTACT_URL}
          className="relative z-10 mt-[3rem] rounded-full bg-electric px-9 py-[0.9rem] font-mono text-[0.875rem] uppercase tracking-wide text-white transition-colors hover:bg-[#3a75f5] md:mt-[4rem]"
        >
          Contact us
        </a>
      </div>
    </section>
  )
}