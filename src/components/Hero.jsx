import { useEffect, useState } from 'react'
import { m as motion } from 'motion/react'
import SplitText from './SplitText'
import Magnetic from './Magnetic'
import TransitionLink from './TransitionLink'
import HeroScene from './HeroScene'
import Photo from './Photo'
import { categories, stats } from '../data/partners'
import { photoFor } from '../data/photos'
import { whenReady } from '../lib/curtain'
import { scrollToY, reduced } from '../lib/scroll'

const focusCat = (slug) => window.dispatchEvent(new CustomEvent('hero:focus', { detail: slug }))

export default function Hero() {
  const [ready, setReady] = useState(false)
  const [mode, setMode] = useState(() => (reduced() || navigator.connection?.saveData ? 'static' : 'gl'))
  useEffect(() => whenReady(() => setReady(true), 0.05), [])

  return (
    <section className="hero" aria-label="Introduction">
      {mode === 'gl'
        ? <HeroScene onFail={() => setMode('static')} />
        : <div className="hero-fallback" aria-hidden="true">{[0, 1, 2].map((i) => <Photo key={i} slug={photoFor(categories[i * 2].slug, 0)} />)}</div>}

      <div className="hero-center">
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}>
          {stats.partners} partners · six worlds
        </motion.p>
        <h1 className="hero-title" aria-label="Rare places. Better rates.">
          <SplitText as="span" className="ht-line" text="Rare places." />
          <SplitText as="span" className="ht-line" text="*Better* rates." delay={0.3} />
        </h1>
        <motion.p className="hero-sub" initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.9, duration: 1, ease: [0.16, 1, 0.3, 1] }}>
          Hotels, tables, wellness, wheels, wardrobe and flights, each with offers open to every customer.
        </motion.p>
        <motion.div className="hero-cta" initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.05, duration: 1, ease: [0.16, 1, 0.3, 1] }}>
          <Magnetic>
            <a href="#categories" className="cta" onClick={(e) => { e.preventDefault(); scrollToY(document.getElementById('categories').offsetTop - 20) }}>
              <span className="cta-text">Explore the six worlds</span><span className="cta-chip" aria-hidden="true"><svg viewBox="0 0 24 24" style={{ transform: 'rotate(90deg)' }}><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
            </a>
          </Magnetic>
        </motion.div>
      </div>

      <motion.nav className="hero-cats" aria-label="Categories" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 1.3, duration: 1.2 }}>
        {categories.map((c) => (
          <TransitionLink key={c.slug} to={`/c/${c.slug}`} label={c.name}
            onPointerEnter={() => focusCat(c.slug)} onPointerLeave={() => focusCat(null)} onFocus={() => focusCat(c.slug)} onBlur={() => focusCat(null)}>
            <span className="hc-thumb"><Photo slug={photoFor(c.slug, 0)} sizes="64px" alt="" /></span><span className="hc-name">{c.name}</span>
          </TransitionLink>
        ))}
      </motion.nav>
    </section>
  )
}
