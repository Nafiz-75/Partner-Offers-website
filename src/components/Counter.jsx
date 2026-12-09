import { useEffect, useRef } from 'react'
import { gsap, reduced } from '../lib/scroll'

// Counts up the first time it scrolls into view (IntersectionObserver: immune to stale scroll maths).
export default function Counter({ to, prefix = '', suffix = '', duration = 1.9 }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (reduced()) return
    const o = { v: 0 }
    el.textContent = `${prefix}0${suffix}`
    let tween
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      tween = gsap.to(o, { v: to, duration, ease: 'power3.out', onUpdate: () => { el.textContent = `${prefix}${Math.round(o.v)}${suffix}` } })
    }, { threshold: 0.2 })
    io.observe(el)
    return () => { io.disconnect(); tween?.kill(); el.textContent = `${prefix}${to}${suffix}` }
  }, [to])
  return <span ref={ref} className="counter">{prefix}{to}{suffix}</span>
}
