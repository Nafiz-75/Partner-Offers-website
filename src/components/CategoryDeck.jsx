import { useLayoutEffect, useRef } from 'react'
import { m as motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { gsap, reduced } from '../lib/scroll'
import Container from './Container'
import SplitText from './SplitText'
import TransitionLink from './TransitionLink'
import Magnetic from './Magnetic'
import CategoryArt from './CategoryArt'
import Photo from './Photo'
import LogoTile from './LogoTile'
import { categories, partnersOf } from '../data/partners'

function DeckCard({ cat, i }) {
  const list = partnersOf(cat.slug)
  const shown = list.filter((p) => p.logo).slice(0, 4)
  const px = useMotionValue(0), py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 90, damping: 16 }), sy = useSpring(py, { stiffness: 90, damping: 16 })
  const rx = useTransform(sy, [-0.5, 0.5], [7, -7]), ry = useTransform(sx, [-0.5, 0.5], [-9, 9])
  const move = (e) => { const r = e.currentTarget.getBoundingClientRect(); px.set((e.clientX - r.left) / r.width - 0.5); py.set((e.clientY - r.top) / r.height - 0.5) }
  const leave = () => { px.set(0); py.set(0) }

  return (
    <article className="deck-card" style={{ '--c': cat.bg, '--cf': cat.fg, '--soft': cat.soft, '--deep': cat.deep, top: `calc(11vh + ${i * 16}px)` }}>
      <div className="deck-text">
        <div className="deck-top">
          <span className="deck-n">{cat.n}<i>/06</i></span>
          <span className="deck-count">{list.length} {list.length === 1 ? 'partner' : 'partners'}</span>
        </div>
        <SplitText as="h3" className="deck-title" text={cat.name.replace(/ /g, ' ').split(' ').map((w, k, a) => (k === a.length - 1 ? `*${w}*` : w)).join(' ')} trigger="scroll" start="top 80%" />
        <p className="deck-script">{cat.short}</p>
        <p className="deck-blurb">{cat.blurb}</p>
        <div className="deck-foot">
          <Magnetic>
            <TransitionLink to={`/c/${cat.slug}`} color={cat.bg} ink={cat.fg} label={cat.name} className="btn btn-ink" data-cursor="Enter">
              Step inside <span aria-hidden="true">→</span>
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
      <motion.div className="deck-art" onPointerMove={move} onPointerLeave={leave} style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}>
        <div className="deck-photo"><Photo slug={cat.slug} sizes="(max-width: 1000px) 80vw, 36vw" alt={`${cat.name} partners`} /></div>
        <div className="deck-sticker"><CategoryArt slug={cat.slug} soft={cat.soft} /></div>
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
        const next = cards[i + 1]
        if (!next) return
        gsap.fromTo(card, { scale: 1, filter: 'brightness(1)' }, {
          scale: 0.93 - (cards.length - i) * 0.002, filter: 'brightness(0.8)', transformOrigin: '50% 0%', ease: 'none',
          scrollTrigger: { trigger: next, start: 'top 85%', end: 'top 18%', scrub: true },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="categories" className="deck-section" ref={root}>
      <Container>
        <div className="deck-head">
          <SplitText as="h2" className="section-title" mode="words" trigger="scroll" text="Six worlds. *Pick* a door." />
          <p className="section-aside">Scroll the stack, then step inside whichever one you’re curious about.</p>
        </div>
        <div className="deck">
          {categories.map((c, i) => <DeckCard key={c.slug} cat={c} i={i} />)}
        </div>
      </Container>
    </section>
  )
}
