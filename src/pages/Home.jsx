import Hero from '../components/Hero'
import Container from '../components/Container'
import ScrollWords from '../components/ScrollWords'
import Counter from '../components/Counter'
import Reveal from '../components/Reveal'
import Marquee from '../components/Marquee'
import PhotoRibbon from '../components/PhotoRibbon'
import CategoryDeck from '../components/CategoryDeck'
import SplitText from '../components/SplitText'
import Magnetic from '../components/Magnetic'
import TransitionLink from '../components/TransitionLink'
import { categories, partners, stats } from '../data/partners'

const STATEMENT = 'Six categories, every one a doorway. Behind them wait real offers: a better room rate, 12% off the bill, a flight you can pay for over twelve months. Open a card and it is all laid out plainly, for every customer.'

const Stat = ({ children, label, i }) => (
  <Reveal className="stat" delay={i * 0.1}>
    <span className="stat-n">{children}</span>
    <span className="stat-l">{label}</span>
  </Reveal>
)

export default function Home() {
  const live = partners.filter((p) => /%/.test(p.teaser))
  return (
    <main>
      <Hero />
      <Marquee speed={70} className="offer-strip">
        {live.map((p) => <span key={p.slug} className="tk"><b>{p.name}</b> {p.teaser}<i aria-hidden="true">◆</i></span>)}
      </Marquee>
      <section className="statement light">
        <Container><ScrollWords text={STATEMENT} /></Container>
      </section>
      <section className="stats light" aria-label="At a glance">
        <Container className="stats-grid">
          <Stat i={0} label="categories to explore"><Counter to={stats.categories} /></Stat>
          <Stat i={1} label="partners on the list"><Counter to={stats.partners} /></Stat>
          <Stat i={2} label="the highest discount, at Green Valley Resort"><Counter to={stats.maxDiscount} suffix="%" /></Stat>
          <Stat i={3} label="months, the longest instalment tenure"><Counter to={stats.maxTenure} /></Stat>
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
