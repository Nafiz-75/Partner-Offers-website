import { useEffect, useState } from 'react'
import { AnimatePresence, m as motion } from 'motion/react'
import { useLocation } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import TransitionLink from './TransitionLink'
import Photo from './Photo'
import { categories, partnersOf, countLabel } from '../data/partners'
import { photoFor } from '../data/photos'
import { stopScroll, resumeScroll } from '../lib/scroll'

const Spark = () => (
  <svg className="spark" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2l3.2 10.8L30 16l-10.8 3.2L16 30l-3.2-10.8L2 16l10.8-3.2z" fill="currentColor" /></svg>
)

export default function Header() {
  const [open, setOpen] = useState(false)
  const [hot, setHot] = useState(null)
  const { pathname } = useLocation()
  const here = categories.find((c) => pathname.startsWith(`/c/${c.slug}`))
  const preview = categories.find((c) => c.slug === hot) || categories[0]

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
        {here && <span className="header-here">{here.name}</span>}
        <ThemeToggle />
        <button className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          <span className="menu-lines" aria-hidden="true"><i /><i /></span>
          <span>{open ? 'Close' : 'Menu'}</span>
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu" className="menu" aria-label="Categories"
            initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="menu-inner">
              <div>
                <p className="eyebrow menu-kicker">Six worlds</p>
                <ul onPointerLeave={() => setHot(null)}>
                  {categories.map((c, i) => (
                    <motion.li
                      key={c.slug} data-hot={hot === c.slug} onPointerEnter={() => setHot(c.slug)} onFocus={() => setHot(c.slug)}
                      initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }}
                      transition={{ delay: 0.3 + i * 0.07, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <TransitionLink to={`/c/${c.slug}`} label={c.name} onNavigate={() => setOpen(false)} data-cursor="Open">
                        {hot === c.slug && <motion.span layoutId="menu-hl" className="menu-hl" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
                        <span className="mi-n">{c.n}</span>
                        <span className="mi-name">{c.name}</span>
                        <span className="mi-count">{countLabel(partnersOf(c.slug).length)}</span>
                        <span className="mi-arrow" aria-hidden="true">↗</span>
                      </TransitionLink>
                    </motion.li>
                  ))}
                </ul>
              </div>
              <figure className="menu-preview" aria-hidden="true">
                <AnimatePresence mode="popLayout">
                  <motion.div key={preview.slug} style={{ position: 'absolute', inset: 0 }} initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
                    <Photo slug={photoFor(preview.slug, 0)} sizes="35vw" eager />
                  </motion.div>
                </AnimatePresence>
                <figcaption>{preview.name}</figcaption>
              </figure>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
