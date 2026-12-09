import { useRef } from 'react'
import { m as motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'motion/react'
import TransitionLink from './TransitionLink'
import LogoTile from './LogoTile'
import Photo from './Photo'
import { photoFor } from '../data/photos'

// Photo on top (shown clean), logo plate overlapping the seam, details below.
// Tilts toward the pointer; the deal badge and the arrow stay visible at rest.
export default function PartnerCard({ partner, cat, index = 0 }) {
  const ref = useRef(null)
  const px = useMotionValue(0.5), py = useMotionValue(0.5)
  const sx = useSpring(px, { stiffness: 150, damping: 20 }), sy = useSpring(py, { stiffness: 150, damping: 20 })
  const rotateY = useTransform(sx, [0, 1], [-7, 7]), rotateX = useTransform(sy, [0, 1], [6, -6])
  const gx = useTransform(sx, (v) => v * 100), gy = useTransform(sy, (v) => v * 100)
  const glare = useMotionTemplate`radial-gradient(380px circle at ${gx}% ${gy}%, rgba(255, 236, 170, .22), transparent 65%)`
  const move = (e) => { const r = ref.current.getBoundingClientRect(); px.set((e.clientX - r.left) / r.width); py.set((e.clientY - r.top) / r.height) }
  const leave = () => { px.set(0.5); py.set(0.5) }
  const deal = /(\d+%)/.exec(partner.teaser)?.[1]
  const badge = partner.isNew ? 'New partner' : partner.retained ? 'Retained' : partner.nameNote ? 'Renamed' : null

  return (
    <motion.li
      className="pcard-wrap"
      initial={{ opacity: 0, y: 70 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1, delay: (index % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div ref={ref} className="pcard" style={{ rotateX, rotateY, transformPerspective: 1100 }} onPointerMove={move} onPointerLeave={leave} whileTap={{ scale: 0.985 }}>
        <TransitionLink to={`/c/${cat.slug}/${partner.slug}`} label={partner.name} data-cursor="View offers" className="pcard-link">
          <div className="pcard-media">
            <Photo slug={photoFor(cat.slug, index)} sizes="(max-width: 700px) 90vw, 30vw" alt="" />
            <span className="pcard-num">{String(index + 1).padStart(2, '0')}</span>
            {deal && <span className="deal"><b>{deal}</b><i>OFF</i></span>}
          </div>
          <div className="pcard-logo"><LogoTile partner={partner} cat={cat} size="lg" /></div>
          <div className="pcard-body">
            {badge && <span className="badge">{badge}</span>}
            <h3>{partner.name}</h3>
            <p className="pcard-offer">{partner.teaser}</p>
            <span className="pcard-go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
          </div>
        </TransitionLink>
        <motion.div className="glare" style={{ background: glare }} aria-hidden="true" />
      </motion.div>
    </motion.li>
  )
}
