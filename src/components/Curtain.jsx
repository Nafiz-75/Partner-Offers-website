import { useEffect, useRef, useState } from 'react'
import { animate } from 'motion'
import { registerCurtain } from '../lib/curtain'
import { scrollToTop, ScrollTrigger } from '../lib/scroll'

const HIDDEN = 'inset(100% 0 0 0)'

export default function Curtain() {
  const panel = useRef(null)
  const text = useRef(null)
  const [s, setS] = useState({ color: '#17130F', ink: '#FFF7E8', label: '' })

  useEffect(() => {
    const api = {
      busy: false,
      async cover(next) {
        api.busy = true
        setS(next)
        await new Promise((r) => requestAnimationFrame(r))
        panel.current.style.pointerEvents = 'all'
        animate(text.current, { opacity: [0, 1], y: [30, 0] }, { duration: 0.5, delay: 0.35, ease: [0.16, 1, 0.3, 1] })
        await animate(panel.current, { clipPath: [HIDDEN, 'inset(0% 0 0 0)'] }, { duration: 0.75, ease: [0.76, 0, 0.24, 1] })
      },
      async reveal() {
        scrollToTop()
        ScrollTrigger.refresh()
        window.dispatchEvent(new Event('curtain:reveal'))
        animate(text.current, { opacity: 0, y: -20 }, { duration: 0.25 })
        await animate(panel.current, { clipPath: ['inset(0% 0 0 0)', 'inset(0 0 100% 0)'] }, { duration: 0.8, ease: [0.76, 0, 0.24, 1] })
        panel.current.style.clipPath = HIDDEN
        panel.current.style.pointerEvents = 'none'
        api.busy = false
      },
    }
    registerCurtain(api)
    return () => registerCurtain(null)
  }, [])

  return (
    <div ref={panel} className="curtain" style={{ background: s.color, color: s.ink, clipPath: HIDDEN }} aria-hidden="true">
      <div ref={text} className="curtain-label" style={{ opacity: 0 }}>{s.label}</div>
    </div>
  )
}
