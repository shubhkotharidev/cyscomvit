import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { blogs } from '../data/blogs.js'

// Formats "2024-10-12" → "Oct 12, 2024"
function fmtDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

const DEFAULT_COVER = '/blog-covers/threatflix-cover.webp'

function BlogCard({ b }) {
  const coverSrc = b.cover || DEFAULT_COVER

  return (
    <Link
      to={`/blogs/${b.id}`}
      data-bl
      data-cursor
      className="group flex flex-col overflow-hidden rounded-[1.1rem] border border-electric/25 bg-black transition-all duration-300 hover:-translate-y-1 hover:border-electric/60"
    >
      {/* Cover image */}
      <div className="relative h-[13rem] overflow-hidden bg-surface">
        <img
          src={coverSrc}
          alt={b.title}
          loading="lazy"
          draggable="false"
          className="h-full w-full select-none object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-electric">
          {fmtDate(b.date)}
        </p>
        <h3 className="mt-3 flex-1 font-display text-[1.35rem] uppercase leading-[1.2] text-ink">
          {b.title}
        </h3>
        <p className="mt-5 flex items-center gap-1 font-mono text-[0.75rem] uppercase tracking-wide text-electric transition-gap duration-200 group-hover:gap-2">
          Read More <ArrowUpRight size={13} />
        </p>
      </div>
    </Link>
  )
}

export default function BlogsPage() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-bl-in]', { y: 34, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12, delay: 0.1 })
      gsap.set('[data-bl]', { opacity: 0, y: 40 })
      ScrollTrigger.batch('[data-bl]', {
        start: 'top 92%', once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1 }),
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="px-4 pb-[6rem] pt-[8rem] md:px-[1.6rem] md:pt-[9.5rem]">
      <p data-bl-in className="text-center font-mono text-[0.85rem] uppercase tracking-[0.12em] text-[#38bdf8] md:text-[1rem]">
        Knowledge &amp; insights
      </p>
      <h1
        data-bl-in
        className="mx-auto mt-6 max-w-[70rem] text-center font-display uppercase leading-[1.08] text-ink"
        style={{ fontSize: 'clamp(2.5rem, 6vw, 7.5rem)' }}
      >
        Our Blogs
      </h1>
      <p data-bl-in className="mx-auto mt-8 max-w-[52rem] text-center font-sans text-[1rem] font-medium leading-[1.9rem] text-mute md:text-[1.25rem] md:leading-[2.1rem]">
       Cyscom VIT Chennai
      </p>

      {blogs.length === 0 ? (
        <p data-bl-in className="mt-[4rem] text-center font-mono text-mute">
          No posts yet — check back soon!
        </p>
      ) : (
        <div className="mx-auto mt-[4rem] grid max-w-[120rem] gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {blogs.map((b) => <BlogCard key={b.id} b={b} />)}
        </div>
      )}
    </section>
  )
}
