import { m as motion } from 'motion/react'
import Counter from './Counter'

// A ticket stub: big figure on the left, perforation, details on the right.
export default function OfferTicket({ offer, cat, index = 0 }) {
  const pct = /^(\d+)%$/.exec(offer.figure)
  const num = /^\d+$/.test(offer.figure)
  const long = offer.figure.length > 4
  return (
    <motion.li
      className="ticket" style={{ '--c': cat.bg, '--cf': cat.fg, '--soft': cat.soft, '--tilt': `${index % 2 ? 0.5 : -0.5}deg` }}
      initial={{ opacity: 0, y: 80, rotate: index % 2 ? 3 : -3, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, rotate: index % 2 ? 0.5 : -0.5, scale: 1 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      whileHover={{ y: -8, rotate: 0, transition: { type: 'spring', stiffness: 260, damping: 16 } }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={`ticket-stub ${long ? 'is-long' : ''}`}>
        <span className="ticket-figure">
          {pct ? <><Counter to={+pct[1]} /><small>%</small></> : num ? <Counter to={+offer.figure} /> : offer.figure}
        </span>
        <span className="ticket-off">{pct ? 'off' : ''}</span>
      </div>
      <div className="ticket-main">
        {offer.kicker && <span className="ticket-kicker">{offer.kicker}</span>}
        <h3>{offer.title}</h3>
        <p>{offer.detail}</p>
        {offer.chips.length > 0 && (
          <ul className="chips">{offer.chips.map((c) => <li key={c}>{c}</li>)}</ul>
        )}
      </div>
    </motion.li>
  )
}
