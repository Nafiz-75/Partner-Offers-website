import { m as motion } from 'motion/react'
import Counter from './Counter'

export const offerListVariants = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } }
const rowVariants = { hidden: { opacity: 0, y: 44 }, show: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }

// One offer: oversized figure, hairline rule, plain-spoken details.
export default function OfferRow({ offer }) {
  const pct = /^(\d+)%$/.exec(offer.figure)
  const num = /^\d+$/.test(offer.figure)
  return (
    <motion.li className="offer" variants={rowVariants}>
      <span className={`offer-figure ${pct || num ? '' : 'is-word'}`} aria-label={offer.figure}>
        {pct ? <><Counter to={+pct[1]} /><small>%</small></> : num ? <Counter to={+offer.figure} /> : offer.figure}
      </span>
      <div>
        {offer.kicker && <span className="offer-kicker">{offer.kicker}</span>}
        <h3>{offer.title}</h3>
        <p>{offer.detail}</p>
        {offer.chips.length > 0 && <ul className="chips">{offer.chips.map((c) => <li key={c}>{c}</li>)}</ul>}
      </div>
    </motion.li>
  )
}
