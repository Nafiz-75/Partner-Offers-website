import { useLayoutEffect, useRef } from 'react'
import { gsap, reduced } from '../lib/scroll'
import { whenReady } from '../lib/curtain'

// "*word*" marks an emphasised (italic, accent) word. Words are always masked;
// mode="chars" additionally staggers every character.
function tokenize(text) {
  let em = false
  return text.split(' ').map((raw) => {
    let w = raw
    if (w.startsWith('*')) { em = true; w = w.slice(1) }
    const cur = em
    if (w.endsWith('*')) { w = w.slice(0, -1); em = false }
    return { w, em: cur }
  })
}

export default function SplitText({ text, as: Tag = 'h2', className = '', mode = 'chars', trigger = 'load', delay = 0, stagger, start = 'top 88%' }) {
  const ref = useRef(null)
  const tokens = tokenize(text)
  const plain = tokens.map((t) => t.w).join(' ')

  useLayoutEffect(() => {
    if (reduced()) return
    const el = ref.current
    let off = () => {}
    const ctx = gsap.context(() => {
      const inners = el.querySelectorAll('.st-i')
      gsap.set(inners, { yPercent: 118, rotate: 5 })
      const play = () => gsap.to(inners, {
        yPercent: 0, rotate: 0, duration: 1.15, ease: 'expo.out', delay,
        stagger: stagger ?? (mode === 'chars' ? 0.028 : 0.07),
        scrollTrigger: trigger === 'scroll' ? { trigger: el, start, once: true } : undefined,
      })
      if (trigger === 'load') off = whenReady(play, 0.2)
      else play()
    }, el)
    return () => { off(); ctx.revert() }
  }, [text])

  return (
    <Tag ref={ref} className={`split ${className}`} aria-label={plain}>
      {tokens.map((t, i) => (
        <span key={i} aria-hidden="true">
          <span className={`st-w${t.em ? ' em' : ''}`}>
            {mode === 'chars'
              ? [...t.w].map((c, j) => <span className="st-m" key={j}><span className="st-i">{c}</span></span>)
              : <span className="st-m"><span className="st-i">{t.w}</span></span>}
          </span>
          {i < tokens.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  )
}
