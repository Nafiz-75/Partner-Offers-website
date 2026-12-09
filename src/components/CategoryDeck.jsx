import { useLayoutEffect, useRef } from 'react'
import { m as motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'motion/react'
import { gsap, reduced } from '../lib/scroll'
import Container from './Container'
import SplitText from './SplitText'
import TransitionLink from './TransitionLink'
import Magnetic from './Magnetic'
import LogoTile from './LogoTile'
import Photo from './Photo'
import { categories, partnersOf, countLabel } from '../data/partners'
import { photoFor } from '../data/photos'

function DeckCard({ cat, i }) {
  const list = partnersOf(cat.slug)
  const shown = list.filter((p) => p.logo).slice(0, 4)
  const px = useMotionValue(0.5), py = useMotionValue(0.5)
  const sx = useSpring(px, { stiffness: 80, damping: 20 }), sy = useSpring(py, { stiffness: 80, damping: 20 })
  const rx = useTransform(sy, [0, 1], [2.5, -2.5]), ry = useTransform(sx, [0, 1], [-3.5, 3.5])
  const gx = useTransform(sx, (v) => v * 100), gy = useTransform(sy, (v) => v * 100)
  const glare = useMotionTemplate`radial-gradient(520px circle at ${gx}% ${gy}%, rgba(255, 238, 205, .2), transparent 62%)`
  const move = (e) => { const r = e.currentTarget.getBoundingClientRect(); px.set((e.clientX - r.left) / r.width); py.set((e.clientY - r.top) / r.height) }
  const leave = () => { px.set(0.5); py.set(0.5) }

  return (
    <article className="deck-card" style={{ top: `calc(10vh + ${i * 14}px)` }} onPointerMove={move} onPointerLeave={leave}>
      <motion.div className="deck-tilt" style={{ rotateX: rx, rotateY: ry, transformPerspective: 1400 }}>
        <div className="deck-bg"><Photo slug={photoFor(cat.slug, 0)} sizes="(max-width: 1000px) 100vw, 1280px" alt="" /></div>
        <div className="deck-content">
          <div className="deck-top">
            <span className="deck-n">{cat.n} / 06</span>
            <span className="deck-count">{countLabel(list.length)}</span>
          </div>
          <div>
            <SplitText as="h3" className="deck-title" text={cat.name} trigger="scroll" start="top 80%" />
            <p className="deck-script">{cat.short}</p>
            <p className="deck-blurb">{cat.blurb}</p>
            <div className="deck-foot">
              <Magnetic>
                <TransitionLink to={`/c/${cat.slug}`} label={cat.name} className="btn" data-cursor="Enter">
                  Explore <span aria-hidden="true">→</span>
                </TransitionLink>
              </Magnetic>
              {shown.length > 0 && (
                <ul className="deck-logos" aria-label="Some partners">
                  {shown.map((p) => <li key={p.slug}><LogoTile partner={p} cat={cat} size="xs" /></li>)}
                  {list.length > shown.length && <li className="more">+{list.length - shown.length}</li>}
                </ul>
              )}
            </div>
          </div>
        </div>
        <motion.div className="glare" style={{ background: glare }} aria-hidden="true" />
      </motion.div>
    </article>
  )
}

export default function CategoryDeck() {
  const root = useRef(null)
  useLayoutEffect(() => {
    if (reduced()) return
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.deck-card')
      cards.forEach((card, i) => {
        gsap.fromTo(card.querySelector('.deck-bg'), { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } })
        const next = cards[i + 1]
        if (!next) return
        gsap.fromTo(card, { scale: 1, filter: 'brightness(1)' }, {
          scale: 0.94, filter: 'brightness(0.55)', transformOrigin: '50% 0%', ease: 'none',
          scrollTrigger: { trigger: next, start: 'top 85%', end: 'top 14%', scrub: true },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="categories" className="deck-section" ref={root}>
      <Container>
        <div className="deck-head">
          <SplitText as="h2" className="section-title" mode="words" trigger="scroll" text="Six worlds, *one* standard." />
          <p className="section-aside">Scroll the stack, then step into whichever world you want to explore.</p>
        </div>
        <div className="deck">
          {categories.map((c, i) => <DeckCard key={c.slug} cat={c} i={i} />)}
        </div>
      </Container>
    </section>
  )
}
