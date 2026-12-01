export default function Logo({ className = '' }) {
  return (
    <svg viewBox="0 0 48 56" className={className} fill="none" aria-label="CYSCOM">
      <path d="M24 2 5 9v18c0 13 8 22 19 27 11-5 19-14 19-27V9L24 2Z" stroke="#2864EB" strokeWidth="3" />
      <path d="M24 9 11 14v13c0 9 5 15 13 19 8-4 13-10 13-19V14L24 9Z" fill="#0753B8" stroke="#739FC8" strokeWidth="1.5" />
      <circle cx="24" cy="26" r="8" stroke="#F1F2FA" strokeWidth="1.5" />
      <path d="M16 26h16M24 18c4 4 4 12 0 16M24 18c-4 4-4 12 0 16" stroke="#F1F2FA" strokeWidth="1" />
    </svg>
  )
}
