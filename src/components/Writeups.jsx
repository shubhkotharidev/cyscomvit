import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { WRITEUPS_URL } from '../data/links.js'

export default function Writeups() {
  const root = useRef(null)

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      gsap.from('[data-wu]', {
        y: 36, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.14,
        scrollTrigger: { trigger: root.current, start: 'top 70%' },
      })
      if (reduce) return
      // Slow parallax inside the clipped frame
      gsap.fromTo('[data-wu-img]', { yPercent: -7 }, {
        yPercent: 7, ease: 'none',
        scrollTrigger: { trigger: '[data-wu-frame]', start: 'top bottom', end: 'bottom top', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="writeups" ref={root} className="relative border-t border-white/20 px-4 pb-[6rem] pt-[3.25rem]">
      <p data-wu className="text-center font-mono text-[0.8rem] uppercase tracking-wide text-[#d5d9ea] md:text-[0.9rem]">
        From challenge to clarity
      </p>

      <h2
        data-wu
        className="relative z-10 mx-auto mt-6 text-center font-display uppercase leading-[1.07] text-ink mix-blend-difference"
        style={{ fontSize: 'clamp(2rem, 5.2vw, 6.5rem)' }}
      >
        Access our<br />CTF writeups here
      </h2>

      <a
        data-wu data-cursor
        href={WRITEUPS_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Open CTF writeups"
        className="relative mx-auto mt-[2rem] block w-full max-w-[68rem] md:mt-[3rem]"
      >
        <div
          data-wu-frame
          className="relative h-[24rem] overflow-hidden md:h-[46rem]"
          style={{ clipPath: 'polygon(5% 0, 100% 20%, 100% 100%, 0 100%)' }}
        >
          <img
            data-wu-img
            src="/writeup.webp"
            alt=""
            loading="lazy"
            draggable="false"
            className="absolute -top-[8%] left-0 h-[116%] w-full select-none object-cover"
          />
        </div>
      </a>
    </section>
  )
}