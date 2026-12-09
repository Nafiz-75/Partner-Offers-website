import Container from './Container'
import Marquee from './Marquee'
import TransitionLink from './TransitionLink'
import { categories } from '../data/partners'
import { allPhotoIds, photoMeta } from '../data/photos'

export default function Footer() {
  return (
    <footer className="footer">
      <Marquee speed={46} className="footer-marquee">
        {categories.map((c) => (
          <span key={c.slug} className="fm-item">{c.name}<b aria-hidden="true">◆</b></span>
        ))}
      </Marquee>
      <Container className="footer-grid">
        <div>
          <p className="footer-big">Partner<br /><em>Offers</em></p>
        </div>
        <nav aria-label="Footer" className="footer-nav">
          <p className="eyebrow footer-h">Browse</p>
          {categories.map((c) => (
            <TransitionLink key={c.slug} to={`/c/${c.slug}`} label={c.name}>{c.name}</TransitionLink>
          ))}
        </nav>
        <div className="footer-fine">
          <p className="eyebrow footer-h">Good to know</p>
          <p>All offers are available to all customers.</p>
          <p>Partner names, offers, percentages, dates and locations are fictional, created for testing and demonstration only.</p>
          <p>Logos belong to their respective owners.</p>
          <details className="credits">
            <summary>Photo credits</summary>
            <ul>
              {allPhotoIds().map((id) => {
                const p = photoMeta(id)
                return <li key={id}><a href={p.source} target="_blank" rel="noreferrer noopener">{p.artist}</a>, {p.license}, via Wikimedia Commons</li>
              })}
            </ul>
          </details>
        </div>
      </Container>
    </footer>
  )
}
