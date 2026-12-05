import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowUpRight } from 'lucide-react'
import { cards } from '../data/cards.js'

function Media({ c }) {
  const ref = useRef(null)

  // Play only while the card is on screen, so off-screen videos don't use CPU
  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.muted = true
    v.loop = true
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.2 }
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  const cls = 'pointer-events-none absolute inset-0 h-full w-full select-none object-cover transition-transform duration-700 ease-out group-hover:scale-105'

  return c.video ? (
    <video
      ref={ref}
      src={c.video}
      poster={c.poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      onEnded={(e) => {
        e.currentTarget.currentTime = 0
        e.currentTarget.play().catch(() => {})
      }}
      className={cls}
    />
  ) : (
    <img src={c.img} alt="" loading="lazy" draggable="false" className={cls} />
  )
}

function Card({ c }) {
  const Tag = c.href ? 'a' : 'div'
const link = c.href
  ? {
      href: c.href,
      ...(c.external && { target: '_blank', rel: 'noreferrer' }),
      style: { cursor: 'pointer' },
    }
  : {}

  return (
    <Tag
      {...link}
      data-card
      data-cursor
      className={`group relative block overflow-hidden rounded-[1.25rem] border transition-colors duration-300 ${
        c.light ? 'border-white bg-white' : 'border-white/15 bg-surface hover:border-white/40'
      } ${c.cls}`}
    >
      {(c.img || c.video) && (
        <>
          <Media c={c} />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/55 via-black/10 to-transparent" />
        </>
      )}

      {c.bottom ? (
        <h3 className="absolute bottom-6 left-7 font-sans text-[3.5rem] font-bold uppercase leading-none text-white md:text-[6rem]">
          {c.title}
        </h3>
      ) : (
        <div className="relative p-6 md:p-[1.6rem]">
          <h3
            className={`font-display uppercase leading-[1.05] tracking-[-0.01em] ${
              c.light ? 'max-w-[10rem] text-[3rem] text-black md:text-[5rem]' : 'text-[3rem] text-[#e4e0f7] md:text-[5rem]'
            }`}
          >
            {c.title}
          </h3>
          {c.text && (
            <p className="mt-3 max-w-[22rem] font-sans text-[1.05rem] font-medium leading-[1.8rem] text-ink md:max-w-[28rem] md:text-[1.2rem] md:leading-[1.9rem]">
              {c.text}
            </p>
          )}
        </div>
      )}

      {c.light && <ArrowUpRight className="absolute bottom-6 right-6 h-12 w-12 text-black md:h-20 md:w-20" strokeWidth={1.5} />}
    </Tag>
  )
}

export default function Showcase() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-intro]', {
        y: 30, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12,
        scrollTrigger: { trigger: '[data-intro]', start: 'top 85%' },
      })
      gsap.utils.toArray('[data-card]').forEach((el) =>
        gsap.from(el, {
          y: 50, opacity: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%' },
        })
      )
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="relative border-t border-electric/70 px-4 pb-[6rem] pt-[4rem] md:px-[3rem] md:pt-[4.5rem]">
      <div className="mx-auto max-w-[115rem]">
        <h2 data-intro className="font-sans text-[1.05rem] font-semibold text-ink md:text-[1.25rem]">
          Into the Security Layer, together...
        </h2>
        <p data-intro className="mt-5 max-w-[50rem] font-sans text-[1rem] font-medium leading-[1.9rem] text-mute md:text-[1.25rem] md:leading-[2rem]">
          Immerse yourself in a rich and ever-expanding universe where vulnerabilities await to be cracked,
          converging into an interconnected overlay experience on your world.
        </p>

        <div className="mt-[4rem] grid grid-cols-1 gap-[1.6rem] md:grid-cols-2 md:gap-[2.4rem]">
          {cards.map((c) => <Card key={c.title} c={c} />)}
        </div>
      </div>
    </section>
  )
}