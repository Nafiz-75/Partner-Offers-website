import { useEffect, useRef, useState } from 'react'
import { m as motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import SplitText from './SplitText'
import Squiggle from './Squiggle'
import Magnetic from './Magnetic'
import Marquee from './Marquee'
import TransitionLink from './TransitionLink'
import { categories, partners, partnersOf, stats } from '../data/partners'
import { whenReady } from '../lib/curtain'
import { scrollToY } from '../lib/scroll'

// Where each ticket lands (% of hero), its tilt, and how strongly it chases the pointer.
const SPOTS = {
  lifestyle:        { x: 5,  y: 20, r: -8, d: 26 },
  restaurant:       { x: 73, y: 12, r: 6,  d: 38 },
  automobile:       { x: 2,  y: 60, r: 5,  d: 20 },
  'hotels-resorts': { x: 77, y: 50, r: -6, d: 32 },
  'beauty-wellness':{ x: 21, y: 76, r: -4, d: 42 },
  'travel-ota':     { x: 63, y: 71, r: 7,  d: 24 },
}

function Ticket({ cat, i, ready, mx, my }) {
  const s = SPOTS[cat.slug]
  const x = useTransform(mx, (v) => v * s.d)
  const y = useTransform(my, (v) => v * s.d)
  const dragged = useRef(false)
  return (
    <motion.div className="hero-ticket-pos" style={{ left: `${s.x}%`, top: `${s.y}%`, x, y }}>
      <motion.div
        drag dragMomentum={false} dragElastic={0.2}
        onDragStart={() => { dragged.current = true }}
        onDragEnd={() => setTimeout(() => { dragged.current = false }, 60)}
        initial={{ scale: 0, opacity: 0, rotate: s.r + 40 }}
        animate={ready ? { scale: 1, opacity: 1, rotate: s.r } : {}}
        transition={{ type: 'spring', stiffness: 160, damping: 11, delay: 0.5 + i * 0.1 }}
        whileHover={{ scale: 1.08, rotate: 0, zIndex: 20 }}
        whileDrag={{ scale: 1.14, rotate: 0, zIndex: 30, cursor: 'grabbing' }}
        className="hero-ticket-drag"
      >
        <motion.div animate={{ y: [0, -9, 0], rotate: [0, i % 2 ? 1.4 : -1.4, 0] }} transition={{ duration: 4 + i * 0.6, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}>
          <TransitionLink
            to={`/c/${cat.slug}`} color={cat.bg} ink={cat.fg} label={cat.name} draggable="false" data-cursor="Open"
            className="hero-ticket" style={{ '--c': cat.bg, '--cf': cat.fg }}
            onClickCapture={(e) => { if (dragged.current) { e.preventDefault(); e.stopPropagation() } }}
          >
            <span className="ht-n">{cat.n}</span>
            <span className="ht-name">{cat.name}</span>
            <span className="ht-meta">{partnersOf(cat.slug).length} {partnersOf(cat.slug).length === 1 ? 'partner' : 'partners'}<b aria-hidden="true">→</b></span>
          </TransitionLink>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  const [ready, setReady] = useState(false)
  const box = useRef(null)
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 14 })
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 14 })

  useEffect(() => whenReady(() => setReady(true), 0.1), [])

  const onMove = (e) => {
    const r = box.current.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width - 0.5) * -1)
    my.set(((e.clientY - r.top) / r.height - 0.5) * -1)
  }

  const live = partners.filter((p) => /%/.test(p.teaser))

  return (
    <section className="hero" ref={box} onPointerMove={onMove} aria-label="Introduction">
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-center">
        <motion.p className="hero-note" initial={{ opacity: 0, rotate: -9, y: 10 }} animate={ready ? { opacity: 1, rotate: -4, y: 0 } : {}} transition={{ delay: 0.9, duration: 0.8 }}>
          {stats.partners} partners, 6 worlds, one rule
        </motion.p>
        <h1 className="hero-title" aria-label="The good stuff, for less.">
          <SplitText as="span" className="ht-line" text="The good stuff," />
          <span className="ht-under">
            <SplitText as="span" className="ht-line" text="*for* *less.*" delay={0.35} />
            {ready && <Squiggle delay={1.5} />}
          </span>
        </h1>
        <motion.p className="hero-sub" initial={{ opacity: 0, y: 24 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
          Every offer here is open to every customer. Grab a ticket, pick a world, and see exactly what each partner gives you.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.25, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
          <Magnetic>
            <a href="#categories" className="btn" onClick={(e) => { e.preventDefault(); scrollToY(document.getElementById('categories').offsetTop - 20) }}>
              Show me the six worlds <span aria-hidden="true">↓</span>
            </a>
          </Magnetic>
        </motion.div>
      </div>

      <div className="hero-tickets" role="group" aria-label="Categories">
        {categories.map((c, i) => <Ticket key={c.slug} cat={c} i={i} ready={ready} mx={mx} my={my} />)}
      </div>
      <p className="hero-drag-hint" aria-hidden="true">psst, the tickets are draggable</p>

      <Marquee speed={60} className="hero-ticker">
        {live.map((p) => (
          <span key={p.slug} className="tk"><b>{p.name}</b> {p.teaser}<i aria-hidden="true">✺</i></span>
        ))}
      </Marquee>
    </section>
  )
}
