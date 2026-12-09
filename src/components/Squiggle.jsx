import { m as motion } from 'motion/react'

// Hand-drawn underline that draws itself in.
export default function Squiggle({ delay = 1.2, color = 'currentColor', className = '' }) {
  return (
    <svg className={`squiggle ${className}`} viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
      <motion.path
        d="M3 14 C 28 3, 44 22, 70 12 S 112 3, 140 13 S 188 22, 214 11 S 262 4, 297 12"
        fill="none" stroke={color} strokeWidth="5" strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, delay, ease: [0.65, 0, 0.35, 1] }}
      />
    </svg>
  )
}
