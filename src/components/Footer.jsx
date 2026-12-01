import DysonSphere from './DysonSphere.jsx'
import { socials } from '../data/socials.js'

export default function Footer() {
  return (
    <footer id="contact" className="relative z-10 overflow-hidden border-t border-white/15 bg-black px-6 pb-8 pt-[3rem] md:px-[3.4rem]">
      <div className="mx-auto flex max-w-[115rem] flex-col items-center text-center">
        <DysonSphere className="aspect-square w-full max-w-[12rem]" />

        <p className="mt-2 max-w-[24rem] font-sans text-[0.95rem] leading-[1.6rem] text-mute">
          The premier Cyber Security Community of VIT Chennai.
        </p>

        <ul className="mt-6 flex items-center gap-8 font-mono text-[0.85rem] uppercase tracking-wide text-ink">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-electric">{s.label}</a>
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto mt-12 flex max-w-[115rem] flex-col gap-3 border-t border-white/10 pt-6 font-mono text-[0.75rem] text-mute md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} CYSCOM VIT Chennai. All rights reserved.</p>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="uppercase tracking-wide transition-colors hover:text-white">Back to top ↑</button>
      </div>
    </footer>
  )
}