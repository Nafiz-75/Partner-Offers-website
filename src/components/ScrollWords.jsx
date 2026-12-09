import { useLayoutEffect, useRef } from 'react'
import { gsap, reduced } from '../lib/scroll'

// Paragraph whose words "ink in" as you scroll through it.
export default function ScrollWords({ text, className = '' }) {
  const ref = useRef(null)
  const words = text.split(' ')
  useLayoutEffect(() => {
    if (reduced()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current.querySelectorAll('.sw'), { opacity: 0.13 }, {
        opacity: 1, ease: 'none', stagger: 0.12,
        scrollTrigger: { trigger: ref.current, start: 'top 78%', end: 'bottom 52%', scrub: 0.6 },
      })
    }, ref)
    return () => ctx.revert()
  }, [text])
  return (
    <p ref={ref} className={`scroll-words ${className}`} aria-label={text}>
      {words.map((w, i) => <span key={i} aria-hidden="true"><span className="sw">{w}</span>{i < words.length - 1 ? ' ' : ''}</span>)}
    </p>
  )
}
