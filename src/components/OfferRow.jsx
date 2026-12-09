import { m as motion } from 'motion/react'
import Counter from './Counter'
import LogoTile from './LogoTile'

export const offerListVariants = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } }
const cardVariants = { hidden: { opacity: 0, y: 50, rotate: -1.2 }, show: { opacity: 1, y: 0, rotate: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }

// An offer drawn as a coupon: bold amber stub on the left, details on the right.
export default function OfferRow({ offer, partner, cat }) {
  const pct = /^(\d+)%$/.exec(offer.figure)
  const num = /^\d+$/.test(offer.figure)
  return (
    <motion.li className="coupon" variants={cardVariants} whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }}>
      <div className="coupon-stub">
        {offer.kicker && <span className="coupon-kicker">{offer.kicker}</span>}
        <span className={`coupon-figure ${pct || num ? '' : 'is-word'}`} aria-label={offer.figure}>
          {pct ? <><Counter to={+pct[1]} /><small>%</small></> : num ? <Counter to={+offer.figure} /> : offer.figure}
        </span>
        {pct && <span className="coupon-off">OFF</span>}
      </div>
      <div className="coupon-body">
        <div className="coupon-brand"><LogoTile partner={partner} cat={cat} size="sm" /><span>{partner.name}</span></div>
        <h3>{offer.title}</h3>
        <p>{offer.detail}</p>
        {offer.chips.length > 0 && <ul className="chips">{offer.chips.map((c) => <li key={c}>{c}</li>)}</ul>}
      </div>
    </motion.li>
  )
}
