import { useEffect, useState } from 'react'
import { AnimatePresence, m as motion } from 'motion/react'
import { useLocation } from 'react-router-dom'
import TransitionLink from './TransitionLink'
import { categories, partnersOf, countLabel } from '../data/partners'
import { stopScroll, resumeScroll } from '../lib/scroll'

const Spark = () => (
  <svg className="spark" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2l3.2 10.8L30 16l-10.8 3.2L16 30l-3.2-10.8L2 16l10.8-3.2z" fill="currentColor" /></svg>
)

export default function Header() {
  const [open, setOpen] = useState(false)
  const [hot, setHot] = useState(null)
  const { pathname } = useLocation()
  const here = categories.find((c) => pathname.startsWith(`/c/${c.slug}`))

  useEffect(() => { open ? stopScroll() : resumeScroll() }, [open])
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [])

  return (
    <>
      <header className={`header ${open ? 'is-open' : ''}`}>
        <TransitionLink to="/" label="Partner Offers" className="wordmark" onNavigate={() => setOpen(false)} data-cursor="Home">
          <Spark /><span>Partner<em>Offers</em></span>
        </TransitionLink>
        {here && <span className="header-here" style={{ '--c': here.bg }}><i />{here.name}</span>}
        <button className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          <span className="menu-lines" aria-hidden="true"><i /><i /></span>
          <span>{open ? 'Close' : 'Menu'}</span>
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu" className="menu" aria-label="Categories"
            initial={{ clipPath: 'circle(0% at calc(100% - 64px) 40px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 64px) 40px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 64px) 40px)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="menu-inner">
              <p className="menu-kicker">Six worlds</p>
              <ul onPointerLeave={() => setHot(null)}>
                {categories.map((c, i) => (
                  <motion.li
                    key={c.slug} style={{ '--c': c.bg, '--cf': c.fg }} data-hot={hot === c.slug}
                    onPointerEnter={() => setHot(c.slug)} onFocus={() => setHot(c.slug)}
                    initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }}
                    transition={{ delay: 0.25 + i * 0.07, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <TransitionLink to={`/c/${c.slug}`} color={c.bg} ink={c.fg} label={c.name} onNavigate={() => setOpen(false)} data-cursor="Open">
                      {hot === c.slug && <motion.span layoutId="menu-hl" className="menu-hl" style={{ background: c.bg }} transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
                      <span className="mi-n">{c.n}</span>
                      <span className="mi-name">{c.name}</span>
                      <span className="mi-count">{countLabel(partnersOf(c.slug).length)}</span>
                      <span className="mi-arrow" aria-hidden="true">↗</span>
                    </TransitionLink>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
