import { useState } from 'react'
import { reduced } from '../lib/scroll'

const get = () => document.documentElement.dataset.theme || 'light'

// Sun / moon switch. Where the browser supports it, the new theme spreads out
// from the button like ink instead of snapping.
export default function ThemeToggle() {
  const [theme, setTheme] = useState(get)
  const flip = (e) => {
    const next = get() === 'light' ? 'dark' : 'light'
    const apply = () => {
      document.documentElement.dataset.theme = next
      try { sessionStorage.setItem('po-theme', next) } catch {}
      setTheme(next)
    }
    if (!document.startViewTransition || reduced()) return apply()
    const r = e.currentTarget.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2
    const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    document.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
        { duration: 800, easing: 'cubic-bezier(.16,1,.3,1)', pseudoElement: '::view-transition-new(root)' },
      )
    })
  }
  const light = theme === 'light'
  return (
    <button className={`theme-btn ${light ? 'is-light' : ''}`} onClick={flip} aria-label={`Switch to ${light ? 'dark' : 'light'} mode`} aria-pressed={light} data-cursor={light ? 'Dark' : 'Light'}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <g className="sun"><circle cx="12" cy="12" r="4.2" fill="currentColor" /><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></g>
        <path className="moon" d="M20 14.2A8 8 0 1 1 9.8 4a6.4 6.4 0 0 0 10.2 10.2z" fill="currentColor" />
      </svg>
    </button>
  )
}
