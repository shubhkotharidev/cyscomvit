import { useEffect, useRef } from 'react'
import { useParams, Link } from 'react-router-dom'
import gsap from 'gsap'
import { ArrowLeft, Download, ExternalLink, FileText } from 'lucide-react'
import { blogs } from '../data/blogs.js'

function fmtDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

/* Shown inside <object> when the browser can't render the PDF inline */
function FallbackView({ blog }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6 p-8 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-electric/30 bg-black/40">
        <FileText size={36} className="text-electric/60" />
      </div>
      <div>
        <p className="font-display text-[1.4rem] uppercase text-ink">Inline viewer not supported</p>
        <p className="mt-2 font-mono text-[0.82rem] text-mute">
          Your browser can't display the PDF here — use one of the options below.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <a
          href={blog.pdf}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 rounded-full bg-electric px-6 py-3 font-mono text-[0.82rem] uppercase tracking-wide text-white transition-colors hover:bg-[#3a75f5]"
        >
          <ExternalLink size={14} /> Open in new tab
        </a>
        <a
          href={blog.pdf}
          download
          className="flex items-center gap-2 rounded-full border border-electric/40 px-6 py-3 font-mono text-[0.82rem] uppercase tracking-wide text-electric transition-colors hover:bg-electric hover:text-white"
        >
          <Download size={14} /> Download PDF
        </a>
      </div>
    </div>
  )
}

export default function BlogPost() {
  const { id } = useParams()
  const root   = useRef(null)

  const blog = blogs.find((b) => String(b.id) === id)

  useEffect(() => {
    if (!blog) return
    const ctx = gsap.context(() => {
      gsap.from('[data-bp]', { y: 24, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.1, delay: 0.05 })
    }, root)
    return () => ctx.revert()
  }, [blog])

  /* 404 */
  if (!blog) {
    return (
      <section className="flex min-h-screen flex-col items-center justify-center gap-6 px-4">
        <p className="font-mono text-[0.85rem] uppercase tracking-widest text-electric">404</p>
        <h1 className="font-display text-[3rem] uppercase text-ink">Blog not found</h1>
        <Link to="/blogs" className="flex items-center gap-2 font-mono text-[0.85rem] uppercase tracking-wide text-electric hover:underline">
          <ArrowLeft size={14} /> Back to blogs
        </Link>
      </section>
    )
  }

  return (
    <section ref={root} className="px-4 pb-[6rem] pt-[8rem] md:px-[1.6rem] md:pt-[9.5rem]">
      <div className="mx-auto max-w-[90rem]">

        {/* ── Back + action buttons ── */}
        <div data-bp className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/blogs"
            className="flex items-center gap-2 font-mono text-[0.78rem] uppercase tracking-wide text-mute transition-colors hover:text-electric"
          >
            <ArrowLeft size={13} /> All blogs
          </Link>

          <div className="flex items-center gap-3">
            {/* Open in new tab */}
            <a
              href={blog.pdf}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/15 px-5 py-2 font-mono text-[0.78rem] uppercase tracking-wide text-mute transition-colors hover:border-electric hover:text-electric"
            >
              <ExternalLink size={13} /> Open
            </a>
            {/* Download */}
            <a
              href={blog.pdf}
              download
              className="flex items-center gap-2 rounded-full border border-electric/40 px-5 py-2 font-mono text-[0.78rem] uppercase tracking-wide text-electric transition-colors hover:bg-electric hover:text-white"
            >
              <Download size={13} /> Download
            </a>
          </div>
        </div>

        {/* ── Title ── */}
        <p data-bp className="font-mono text-[0.78rem] uppercase tracking-[0.12em] text-electric">
          {fmtDate(blog.date)}
        </p>
        <h1
          data-bp
          className="mt-3 font-display uppercase leading-[1.08] text-ink"
          style={{ fontSize: 'clamp(1.8rem, 4vw, 4rem)' }}
        >
          {blog.title}
        </h1>

        {/* ── PDF viewer ──
            <object> is the most reliable cross-browser way to embed a PDF inline.
            The browser uses its built-in PDF renderer (Chrome PDF viewer, Firefox's
            pdf.js, etc.). If it can't, the content inside <object> acts as a fallback. */}
        <div
          data-bp
          className="relative mt-8 overflow-hidden rounded-[1.25rem] border border-electric/20 bg-surface"
          style={{ height: 'clamp(520px, 82vh, 1100px)' }}
        >
          <object
            data={blog.pdf}
            type="application/pdf"
            className="h-full w-full"
            aria-label={blog.title}
          >
            {/* <embed> is a secondary attempt for browsers that need it */}
            <embed
              src={blog.pdf}
              type="application/pdf"
              className="h-full w-full"
            />
            {/* Final fallback for browsers with no inline PDF support (iOS Safari, etc.) */}
            <FallbackView blog={blog} />
          </object>
        </div>

        <p data-bp className="mt-4 text-center font-mono text-[0.72rem] text-mute">
          PDF not showing?{' '}
          <a href={blog.pdf} target="_blank" rel="noreferrer" className="text-electric hover:underline">
            Open in new tab
          </a>{' '}
          or{' '}
          <a href={blog.pdf} download className="text-electric hover:underline">
            download it
          </a>.
        </p>

      </div>
    </section>
  )
}
