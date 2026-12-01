import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { Navigation, Menu, X } from 'lucide-react'
import { WRITEUPS_URL } from '../data/links.js'

const links = [
  { label: 'Home', to: '/#home' },
  { label: 'About', to: '/#about' },
  { label: 'Events', to: '/#journey' },
  { label: 'Team', to: '/team' },
  { label: 'Blogs', to: '/blogs' },
  { label: 'Writeups', href: WRITEUPS_URL },
  { label: 'Sponsors', to: '/sponsors' },
]

function NavLink({ l, onClick, className }) {
  return l.href ? (
    <a href={l.href} target="_blank" rel="noreferrer" onClick={onClick} className={className}>{l.label}</a>
  ) : (
    <Link to={l.to} onClick={onClick} className={className}>{l.label}</Link>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.from(ref.current.querySelectorAll('[data-in]'), {
      y: -16, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.05, delay: 0.1,
    })
  }, [])

  return (
    <header ref={ref} className="fixed inset-x-0 top-0 z-50">
      <nav className="flex items-center justify-between px-5 pt-5 md:px-[3.4rem] md:pt-[2.2rem]">
        <div className="flex items-center gap-5 md:gap-[2.4rem]">
          <Link to="/#home" data-in aria-label="CYSCOM home">
            <img src="/logo.webp" alt="CYSCOM" draggable="false" className="h-9 w-auto select-none object-contain md:h-[3.1rem]" />
          </Link>
          <Link
            to="/#recruitments" data-in
            className="hidden items-center gap-4 rounded-full bg-electric px-10 py-[0.9rem] font-mono text-[0.875rem] uppercase tracking-wide text-white transition-colors hover:bg-[#3a75f5] sm:flex"
          >
            Recruitments <Navigation size={11} fill="currentColor" />
          </Link>
        </div>

        <ul className="hidden items-center gap-[3.4rem] font-mono text-[0.875rem] uppercase tracking-wide text-white lg:flex">
          {links.map((l) => (
            <li key={l.label} data-in>
              <NavLink l={l} className="transition-colors hover:text-electric" />
            </li>
          ))}
          <li data-in aria-hidden className="ml-3 flex items-center gap-[10px]">
            {[0, 1, 2, 3].map((i) => <span key={i} className="h-[3px] w-px bg-white/80" />)}
          </li>
        </ul>

        <button className="text-white lg:hidden" aria-label="Toggle menu" onClick={() => setOpen((o) => !o)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="absolute inset-x-0 top-full flex flex-col gap-5 border-t border-white/10 bg-black/95 px-5 py-6 font-mono text-sm uppercase lg:hidden">
          {links.map((l) => <NavLink key={l.label} l={l} onClick={() => setOpen(false)} />)}
          <Link to="/#recruitments" onClick={() => setOpen(false)} className="w-max rounded-full bg-electric px-6 py-3">Recruitments</Link>
        </div>
      )}
    </header>
  )
}