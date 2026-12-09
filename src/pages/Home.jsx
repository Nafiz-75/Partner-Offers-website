import Hero from '../components/Hero'
import Container from '../components/Container'
import SCarousel from '../components/SCarousel'
import Counter from '../components/Counter'
import Reveal from '../components/Reveal'
import Marquee from '../components/Marquee'
import CategoryDeck from '../components/CategoryDeck'
import PhotoRibbon from '../components/PhotoRibbon'
import SplitText from '../components/SplitText'
import Magnetic from '../components/Magnetic'
import LogoTile from '../components/LogoTile'
import TransitionLink from '../components/TransitionLink'
import { categories, partners, stats, bySlug } from '../data/partners'

const Icon = ({ d }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
const ICONS = {
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  people: 'M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM20 20v-1.5a3.5 3.5 0 0 0-2.6-3.4M15.5 4.2a3.5 3.5 0 0 1 0 6.6',
  percent: 'M19 5 5 19M7.5 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM16.5 18a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z',
  calendar: 'M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 10h16M8 3v4M16 3v4',
}
const Stat = ({ children, label, icon, i }) => (
  <Reveal className="stat" delay={i * 0.1}>
    <span className="stat-icon"><Icon d={ICONS[icon]} /></span>
    <span className="stat-n">{children}</span>
    <span className="stat-l">{label}</span>
  </Reveal>
)

export default function Home() {
  const live = partners.filter((p) => /%/.test(p.teaser))
  return (
    <main>
      <Hero />
      <Marquee speed={60} className="offer-strip">
        {live.map((p) => {
          const pct = /(\d+%)/.exec(p.teaser)[1]
          return (
            <TransitionLink key={p.slug} to={`/c/${p.category}/${p.slug}`} label={p.name} className="chip-offer" data-cursor="View offers">
              <span className="co-stub"><b>{pct}</b><i>OFF</i></span>
              <LogoTile partner={p} cat={bySlug(p.category)} size="md" />
              <span className="co-text"><b>{p.name}</b><small>{p.teaser}</small><em>{bySlug(p.category).name}</em></span>
              <span className="co-go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
            </TransitionLink>
          )
        })}
      </Marquee>
      <section className="orbit" aria-label="Partners">
        <Container className="scar-grid">
          <div className="scar-copy">
            <p className="eyebrow">{stats.partners} partners</p>
            <SplitText as="h2" className="section-title" mode="words" trigger="scroll" text="Twenty partners. One *simple* promise." />
            <p className="orbit-sub">Every offer is open to every customer. Drag the path or let it flow, then tap a logo to see what it offers.</p>
            <div className="orbit-stats">
              <Stat i={0} icon="grid" label="categories"><Counter to={stats.categories} /></Stat>
              <Stat i={1} icon="people" label="partners"><Counter to={stats.partners} /></Stat>
              <Stat i={2} icon="percent" label="top discount"><Counter to={stats.maxDiscount} suffix="%" /></Stat>
              <Stat i={3} icon="calendar" label="months to pay, at most"><Counter to={stats.maxTenure} /></Stat>
            </div>
          </div>
          <SCarousel />
        </Container>
      </section>
      <PhotoRibbon />
      <CategoryDeck />
      <section className="closer">
        <Container className="closer-in">
          <SplitText as="h2" className="section-title" mode="words" trigger="scroll" text="Not sure where to *begin?*" />
          <Reveal delay={0.2}>
            <Magnetic>
              <TransitionLink to={`/c/${categories[3].slug}`} label={categories[3].name} className="cta" data-cursor="Go">
                <span className="cta-text">Start with Hotels & Resorts</span><span className="cta-chip" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
              </TransitionLink>
            </Magnetic>
          </Reveal>
        </Container>
      </section>
    </main>
  )
}
