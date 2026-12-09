import { useRef } from 'react'
import { m as motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'motion/react'
import TransitionLink from './TransitionLink'
import LogoTile from './LogoTile'
import Photo from './Photo'
import { photoFor } from '../data/photos'

// Tilts in 3D toward the pointer; a soft light sweeps across the surface.
export default function PartnerCard({ partner, cat, index = 0 }) {
  const ref = useRef(null)
  const px = useMotionValue(0.5), py = useMotionValue(0.5)
  const sx = useSpring(px, { stiffness: 150, damping: 20 }), sy = useSpring(py, { stiffness: 150, damping: 20 })
  const rotateY = useTransform(sx, [0, 1], [-7, 7]), rotateX = useTransform(sy, [0, 1], [6, -6])
  const gx = useTransform(sx, (v) => v * 100), gy = useTransform(sy, (v) => v * 100)
  const glare = useMotionTemplate`radial-gradient(360px circle at ${gx}% ${gy}%, rgba(255, 238, 205, .22), transparent 65%)`
  const move = (e) => { const r = ref.current.getBoundingClientRect(); px.set((e.clientX - r.left) / r.width); py.set((e.clientY - r.top) / r.height) }
  const leave = () => { px.set(0.5); py.set(0.5) }

  return (
    <motion.li
      className="pcard-wrap"
      initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1, delay: (index % 3) * 0.09, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div ref={ref} className="pcard" style={{ rotateX, rotateY, transformPerspective: 1100 }} onPointerMove={move} onPointerLeave={leave} whileTap={{ scale: 0.985 }}>
        <TransitionLink to={`/c/${cat.slug}/${partner.slug}`} label={partner.name} data-cursor="View offers" className="pcard-link">
          <div className="pcard-media"><Photo slug={photoFor(cat.slug, index)} sizes="(max-width: 700px) 90vw, 28vw" alt="" /></div>
          <div className="pcard-logo"><LogoTile partner={partner} cat={cat} size="lg" /></div>
          <div className="pcard-body">
            <span className="pcard-idx">{String(index + 1).padStart(2, '0')}</span>
            <h3>{partner.name}</h3>
            <p className="pcard-offer">{partner.teaser}</p>
            <span className="pcard-go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
          </div>
        </TransitionLink>
        {(partner.isNew || partner.retained || partner.nameNote) && (
          <span className="badge">{partner.isNew ? 'New' : partner.retained ? 'Retained' : 'Renamed'}</span>
        )}
        <motion.div className="glare" style={{ background: glare }} aria-hidden="true" />
      </motion.div>
    </motion.li>
  )
}
