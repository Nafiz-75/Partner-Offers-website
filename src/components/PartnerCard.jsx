import { useRef } from 'react'
import { m as motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'motion/react'
import TransitionLink from './TransitionLink'
import LogoTile from './LogoTile'
import Photo from './Photo'
import { photoFor } from '../data/photos'

// A tall poster: the photo fills the card, the logo sits up top, the name below.
// Tilts toward the pointer; the CTA rises in on hover.
export default function PartnerCard({ partner, cat, index = 0 }) {
  const ref = useRef(null)
  const px = useMotionValue(0.5), py = useMotionValue(0.5)
  const sx = useSpring(px, { stiffness: 150, damping: 20 }), sy = useSpring(py, { stiffness: 150, damping: 20 })
  const rotateY = useTransform(sx, [0, 1], [-8, 8]), rotateX = useTransform(sy, [0, 1], [7, -7])
  const gx = useTransform(sx, (v) => v * 100), gy = useTransform(sy, (v) => v * 100)
  const glare = useMotionTemplate`radial-gradient(380px circle at ${gx}% ${gy}%, rgba(255,236,170, .28), transparent 65%)`
  const move = (e) => { const r = ref.current.getBoundingClientRect(); px.set((e.clientX - r.left) / r.width); py.set((e.clientY - r.top) / r.height) }
  const leave = () => { px.set(0.5); py.set(0.5) }
  const deal = /(\d+%)/.exec(partner.teaser)?.[1]
  const badge = partner.isNew ? 'New' : partner.retained ? 'Retained' : partner.nameNote ? 'Renamed' : null

  return (
    <motion.li
      className="pcard-wrap"
      initial={{ opacity: 0, y: 70 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1, delay: (index % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div ref={ref} className="pcard" style={{ rotateX, rotateY, transformPerspective: 1100 }} onPointerMove={move} onPointerLeave={leave} whileTap={{ scale: 0.985 }}>
        <TransitionLink to={`/c/${cat.slug}/${partner.slug}`} label={partner.name} data-cursor="View offers" className="pcard-link">
          <div className="pcard-media"><Photo slug={photoFor(cat.slug, index)} sizes="(max-width: 700px) 90vw, 30vw" alt="" /></div>
          <div className="pcard-top">
            <LogoTile partner={partner} cat={cat} size="lg" />
            {deal && <span className="deal"><b>{deal}</b><i>OFF</i></span>}
          </div>
          <div className="pcard-body">
            <span className="pcard-idx">{String(index + 1).padStart(2, '0')}{badge && <em className="badge">{badge}</em>}</span>
            <h3>{partner.name}</h3>
            <p className="pcard-offer">{partner.teaser}</p>
            <span className="pcard-cta">View offers <i aria-hidden="true">→</i></span>
          </div>
        </TransitionLink>
        <motion.div className="glare" style={{ background: glare }} aria-hidden="true" />
      </motion.div>
    </motion.li>
  )
}
