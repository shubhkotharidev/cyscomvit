import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

/* ── Config ───────────────────────────────────────────────────────────── */
const DURATION_MS = 2800          // total count-up time
const CMD_INTERVAL_MS = 90        // how fast commands scroll

const COMMANDS = [
  'Initializing kernel modules...',
  'Loading cryptographic libraries...',
  'Establishing secure tunnel...',
  'Scanning network interfaces...',
  'Mounting encrypted volumes...',
  'Verifying SSL certificates...',
  'Injecting security policies...',
  'Spawning worker threads...',
  'Resolving DNS records...',
  'Handshaking with upstream server...',
  'Decrypting asset bundles...',
  'Patching memory regions...',
  'Allocating secure buffers...',
  'Validating checksums...',
  'Bootstrapping runtime...',
  'Synchronizing system clocks...',
  'Loading exploit database...',
  'Scanning for vulnerabilities...',
  'Compiling shader programs...',
  'Mounting filesystem layers...',
  'Initializing entropy pool...',
  'Deriving session keys...',
  'Verifying digital signatures...',
  'Loading firewall rules...',
  'Initializing PastEvents.jsx...',
  'Flushing DNS cache...',
  'Binding to loopback interface...',
  'Sealing memory pages...',
  'Disabling ASLR bypass vectors...',
  'Initializing sandbox environment...',
]



/* ── SVG ring constants ────────────────────────────────────────────────── */
const R = 82
const CIRC = 2 * Math.PI * R     // ≈ 515.2

/* ── Easing: ease-in-out cubic ────────────────────────────────────────── */
function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

/* ─────────────────────────────────────────────────────────────────────── */
export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0)
  const [cmd, setCmd]     = useState(COMMANDS[0])
  const rootRef           = useRef(null)
  const doneRef           = useRef(false)

  /* Count 0 → 100 with eased rAF loop */
  useEffect(() => {
    let raf
    const start = performance.now()

    const tick = (now) => {
      const raw    = Math.min((now - start) / DURATION_MS, 1)
      const eased  = easeInOutCubic(raw)
      const val    = Math.round(eased * 100)
      setCount(val)

      if (raw < 1) {
        raf = requestAnimationFrame(tick)
      } else if (!doneRef.current) {
        doneRef.current = true
        // brief pause at 100 then fade out
        setTimeout(() => {
          gsap.to(rootRef.current, {
            opacity: 0,
            duration: 0.55,
            ease: 'power2.in',
            onComplete: onDone,
          })
        }, 350)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])

  /* Commands cycling fast */
  useEffect(() => {
    let i = 0
    const id = setInterval(() => {
      i = (i + 1) % COMMANDS.length
      setCmd(COMMANDS[i])
    }, CMD_INTERVAL_MS)
    return () => clearInterval(id)
  }, [])

const dashOffset = CIRC * (1 - count / 100)

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* ── LOADING title ── */}
      <p className="font-mono text-[0.65rem] uppercase tracking-[0.3em] text-[#38bdf8]/50 mb-2">
        CYSCOM
      </p>
      <h1
        className="font-display text-[3.8rem] uppercase leading-none tracking-[0.12em] text-[#38bdf8]"
      >
        LOADING
      </h1>
      <div className="mt-3 flex items-center gap-3">
        <span className="h-px w-10 bg-[#38bdf8]/40" />
        <p className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-[#38bdf8]/60">
          Establishing Secure Uplink
        </p>
        <span className="h-px w-10 bg-[#38bdf8]/40" />
      </div>

      {/* ── Ring ── */}
      <div className="relative mt-10 flex items-center justify-center">
        <svg
          width="210" height="210"
          style={{ transform: 'rotate(-90deg)' }}
          aria-hidden
        >
          {/* Track */}
          <circle
            cx="105" cy="105" r={R}
            fill="none"
            stroke="#0f2744"
            strokeWidth="7"
            strokeDasharray="4 6"
          />
          {/* Progress arc */}
          <circle
            cx="105" cy="105" r={R}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={CIRC}
            strokeDashoffset={dashOffset}
            style={{ transition: 'stroke-dashoffset 0.06s linear' }}
          />
        </svg>

        {/* Counter */}
        <div className="absolute flex items-baseline gap-[2px]">
          <span className="font-display text-[3rem] leading-none text-white">
            {count}
          </span>
          <span className="font-mono text-[0.9rem] text-[#38bdf8]">%</span>
        </div>
      </div>

      {/* ── Terminal box ── */}
      <div className="mt-8 w-[28rem] rounded-xl border border-[#1e3a5f]/80 bg-[#020c1a]/90 p-5 backdrop-blur-sm">
        {/* Header */}
        <div className="mb-3 flex items-center gap-2">
          <span className="h-[7px] w-[7px] rounded-full bg-[#38bdf8]" />
          <span className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-[#38bdf8]">
            System Process
          </span>
        </div>

        {/* Single cycling command line */}
        <p key={cmd} className="font-mono text-[0.92rem] leading-snug text-green-400 truncate">
          <span className="text-green-600 mr-1">&gt;</span>
          {cmd}
        </p>
      </div>
    </div>
  )
}


