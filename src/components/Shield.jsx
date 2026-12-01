/* Oversized watermark shield: circuit-style outline with nodes */
export default function Shield({ className = '' }) {
  const s = { stroke: '#0753B8', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' }
  return (
    <svg viewBox="0 0 520 600" className={className} aria-hidden>
      <g {...s} strokeWidth="22">
        <path d="M62 112 258 40 456 100" />
        <path d="M110 108 258 62 410 108" strokeWidth="14" />
        <path d="M104 190c0 150 70 250 154 330 84-80 154-180 154-330" strokeWidth="26" />
        <path d="M168 250c0 100 36 170 90 226 54-56 90-126 90-226" strokeWidth="18" />
      </g>
      <circle cx="258" cy="318" r="86" fill="#0753B8" opacity=".55" />
      <circle cx="258" cy="318" r="64" stroke="#2864EB" strokeWidth="6" fill="none" opacity=".6" />
      <circle cx="62" cy="112" r="20" fill="#0753B8" />
      <circle cx="258" cy="560" r="24" fill="#0753B8" />
    </svg>
  )
}
