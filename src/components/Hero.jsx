import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Navigation } from 'lucide-react'

function HackedScreen() {
  const [phase, setPhase] = useState('breach') // 'breach' | 'hacked'
  const [lines, setLines] = useState([])
  const terminalId = useRef(
    '0x' + Math.floor(Math.random() * 0xFFFFFFFF).toString(16).toUpperCase().padStart(8, '0')
  )

  // Hide navbar while hacked screen is active
  useEffect(() => {
    document.body.classList.add('hacked-mode')
    return () => document.body.classList.remove('hacked-mode')
  }, [])

  const breachLines = [
    '> Creating firewall exception...',
    '> Deploying Rootkit...',
    '> Creating Connection...',
    '> Extracting credentials...',
    '> ACCESS GRANTED',
  ]

  useEffect(() => {
    // Sequentially reveal breach lines
    let i = 0
    const interval = setInterval(() => {
      if (i < breachLines.length) {
        setLines(prev => [...prev, breachLines[i]])
        i++
      } else {
        clearInterval(interval)
        // After breach lines done, switch to hacked screen
        setTimeout(() => setPhase('hacked'), 800)
      }
    }, 600)
    return () => clearInterval(interval)
  }, [])

  if (phase === 'breach') {
    return (
      <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black px-8">
        <div className="font-mono text-left w-full max-w-xl">
          <p className="text-green-400 text-xl md:text-2xl font-bold mb-6 tracking-widest animate-pulse">
            &gt; INITIATING BREACH...
          </p>
          <div className="space-y-2">
            {lines.map((line, idx) => (
              <p
                key={idx}
                className="text-green-400 text-sm md:text-base tracking-wide opacity-0"
                style={{ animation: `fadeInLine 0.4s ease forwards` }}
              >
                {line}
              </p>
            ))}
          </div>
        </div>
        <style>{`
          @keyframes fadeInLine {
            from { opacity: 0; transform: translateX(-10px); }
            to   { opacity: 1; transform: translateX(0); }
          }
        `}</style>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col justify-center bg-black px-10 md:px-20">
      <div className="font-mono text-white">
        <h1
          className="font-bold tracking-tight leading-tight mb-8"
          style={{ fontSize: 'clamp(2.5rem, 7vw, 6rem)' }}
        >
          YOU ARE NOW HACKED
        </h1>
        <p className="text-base md:text-lg tracking-widest mb-3">&gt; SYSTEM COMPROMISED</p>
        <p className="text-base md:text-lg tracking-widest mb-8">&gt; THINK BEFORE YOU CLICK!</p>
        <p className="text-xs md:text-sm tracking-widest opacity-60">
          [TERMINAL_ID: {terminalId.current}]
        </p>
        <p className="mt-10 text-xs text-white/30 tracking-widest">
          Reload the page or press the back button to return
        </p>
      </div>
    </div>
  )
}

export default function Hero() {
  const root = useRef(null)
  const [hacked, setHacked] = useState(false)

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (reduce) return
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('[data-shield]', { opacity: 0, scale: 0.92, duration: 1.4 })
        .from('[data-char]', { yPercent: 110, duration: 0.9, stagger: 0.07 }, 0.2)
        .from('[data-sub]', { y: 20, opacity: 0, duration: 0.7, stagger: 0.12 }, 0.8)
        .from('[data-cta]', { y: 20, opacity: 0, duration: 0.7 }, 1.1)
      gsap.to('[data-shield]', { y: -12, duration: 3.5, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      gsap.to('[data-parallax]', {
        yPercent: 12, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <>
      {hacked && <HackedScreen />}

      <section id="home" ref={root} className="relative flex min-h-screen items-center justify-center overflow-hidden px-4">
        <div data-parallax className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div data-shield className="absolute w-[440px] opacity-25 md:w-[46rem] md:translate-y-[2.5rem]">
            <img src="/logo.webp" alt="" draggable="false" className="w-full select-none" />
          </div>
        </div>

        <div className="relative z-10 flex flex-col items-center text-center">
          <h1
            aria-label="CYSCOM"
            className="flex font-display uppercase leading-[0.95] tracking-[-0.01em] text-ink"
            style={{ fontSize: 'clamp(4rem, 11vw, 14rem)' }}
          >
            {'CYSCOM'.split('').map((ch, i) => (
              <span key={i} className="inline-block overflow-hidden"><span data-char className="inline-block">{ch}</span></span>
            ))}
          </h1>

          <div className="mt-5 font-sans text-[0.9rem] font-medium leading-[1.6rem] text-ink md:mt-7 md:text-[1.05rem]">
            <p data-sub>Cybersecurity Student Community</p>
            <p data-sub>Think before you click...</p>
          </div>

          <button
            data-cta
            onClick={() => setHacked(true)}
            className="mt-[1.6rem] inline-flex items-center gap-4 rounded-full bg-electric px-10 py-[0.9rem] font-mono text-[0.875rem] uppercase tracking-wide text-white transition-colors hover:bg-[#3a75f5] cursor-pointer"
          >
            <Navigation size={11} fill="currentColor" className="-rotate-12" /> Click here...
          </button>
        </div>
      </section>
    </>
  )
}
