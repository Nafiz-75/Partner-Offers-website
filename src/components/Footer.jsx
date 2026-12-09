import Container from './Container'
import Marquee from './Marquee'
import TransitionLink from './TransitionLink'
import { categories, photoCredit } from '../data/partners'

export default function Footer() {
  return (
    <footer className="footer">
      <Marquee speed={46} className="footer-marquee">
        {categories.map((c) => (
          <span key={c.slug} className="fm-item" style={{ '--c': c.bg }}>{c.name}<b aria-hidden="true">✺</b></span>
        ))}
      </Marquee>
      <Container className="footer-grid">
        <div>
          <p className="footer-big">Partner<br /><em>Offers</em></p>
        </div>
        <nav aria-label="Footer" className="footer-nav">
          <p className="footer-h">Browse</p>
          {categories.map((c) => (
            <TransitionLink key={c.slug} to={`/c/${c.slug}`} color={c.bg} ink={c.fg} label={c.name}>{c.name}</TransitionLink>
          ))}
        </nav>
        <div className="footer-fine">
          <p className="footer-h">Good to know</p>
          <p>All offers are available to all customers.</p>
          <p>Partner names, offers, percentages, dates and locations are fictional, created for testing and demonstration only.</p>
          <p>Logos belong to their respective owners.</p>
          <details className="credits">
            <summary>Photo credits</summary>
            <ul>
              {categories.map((c) => {
                const p = photoCredit(c.slug)
                return <li key={c.slug}>{c.name}: <a href={p.source} target="_blank" rel="noreferrer noopener">{p.artist}</a>, {p.license}, via Wikimedia Commons</li>
              })}
            </ul>
          </details>
        </div>
      </Container>
    </footer>
  )
}
