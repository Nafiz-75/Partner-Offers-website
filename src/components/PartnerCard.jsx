import { useRef } from 'react'
import { m as motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import TransitionLink from './TransitionLink'
import LogoTile from './LogoTile'

// Tilts toward the pointer; logo floats a little above the card plane.
export default function PartnerCard({ partner, cat, index = 0 }) {
  const ref = useRef(null)
  const px = useMotionValue(0), py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 180, damping: 18 }), sy = useSpring(py, { stiffness: 180, damping: 18 })
  const rotateY = useTransform(sx, [-0.5, 0.5], [-9, 9])
  const rotateX = useTransform(sy, [-0.5, 0.5], [8, -8])
  const lx = useTransform(sx, [-0.5, 0.5], [-10, 10]), ly = useTransform(sy, [-0.5, 0.5], [-8, 8])

  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5); py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const leave = () => { px.set(0); py.set(0) }

  return (
    <motion.li
      className="pcard-wrap"
      initial={{ opacity: 0, y: 70, rotate: index % 2 ? 2 : -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div ref={ref} className="pcard" style={{ rotateX, rotateY, transformPerspective: 900, '--c': cat.bg, '--cf': cat.fg, '--soft': cat.soft }} onPointerMove={move} onPointerLeave={leave} whileTap={{ scale: 0.97 }}>
        <TransitionLink to={`/c/${cat.slug}/${partner.slug}`} color={cat.bg} ink={cat.fg} label={partner.name} data-cursor="View offers" className="pcard-link">
          <motion.div style={{ x: lx, y: ly }} className="pcard-logo"><LogoTile partner={partner} cat={cat} size="lg" /></motion.div>
          <div className="pcard-body">
            <span className="pcard-idx">{String(index + 1).padStart(2, '0')}</span>
            <h3>{partner.name}</h3>
            <p className="pcard-offer"><span className="dot" aria-hidden="true" />{partner.teaser}</p>
            <span className="pcard-go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
          </div>
        </TransitionLink>
        {(partner.isNew || partner.retained || partner.nameNote) && (
          <span className="sticker" aria-label={partner.isNew ? 'New partner' : partner.retained ? 'Offer retained' : partner.nameNote}>
            {partner.isNew ? 'New!' : partner.retained ? 'Retained' : 'Renamed'}
          </span>
        )}
      </motion.div>
    </motion.li>
  )
}
