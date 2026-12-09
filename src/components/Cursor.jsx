import { useEffect, useRef } from 'react'
import { gsap } from '../lib/scroll'

// Dot + trailing ring. Grows over links; shows a word over anything with data-cursor="…".
export default function Cursor() {
  const dot = useRef(null), ring = useRef(null), label = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    document.documentElement.classList.add('has-cursor')
    const dx = () => {}, dy = () => {}
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3' }), ry = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3' })
    const move = (e) => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY) }
    const over = (e) => {
      const t = e.target.closest?.('[data-cursor]')
      const l = e.target.closest?.('a,button,[role="button"]')
      ring.current.dataset.state = t ? 'label' : l ? 'link' : ''
      label.current.textContent = t ? t.dataset.cursor : ''
    }
    const down = () => (ring.current.dataset.press = '1')
    const up = () => delete ring.current.dataset.press
    const gl = (e) => { ring.current.dataset.state = e.detail ? 'label' : ''; label.current.textContent = e.detail ? 'Open' : '' }
    window.addEventListener('gl:hover', gl)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', over)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('gl:hover', gl); window.removeEventListener('pointermove', move); window.removeEventListener('pointerover', over)
      window.removeEventListener('pointerdown', down); window.removeEventListener('pointerup', up)
    }
  }, [])
  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true"><span ref={label} /></div>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  )
}
