import Hero from '../components/Hero'
import Container from '../components/Container'
import ScrollWords from '../components/ScrollWords'
import Counter from '../components/Counter'
import Reveal from '../components/Reveal'
import CategoryDeck from '../components/CategoryDeck'
import SplitText from '../components/SplitText'
import Magnetic from '../components/Magnetic'
import TransitionLink from '../components/TransitionLink'
import { categories, stats } from '../data/partners'

const STATEMENT = 'Six categories, every one a doorway. Behind them wait real offers: a better room rate, 12% off the bill, a flight you can pay for over twelve months. Open a card and it is all laid out plainly, for every customer.'

const Stat = ({ children, label, i }) => (
  <Reveal className="stat" delay={i * 0.1}>
    <span className="stat-n">{children}</span>
    <span className="stat-l">{label}</span>
  </Reveal>
)

export default function Home() {
  const first = categories[0]
  return (
    <main>
      <Hero />
      <section className="statement">
        <Container><ScrollWords text={STATEMENT} /></Container>
      </section>
      <section className="stats" aria-label="At a glance">
        <Container className="stats-grid">
          <Stat i={0} label="categories to explore"><Counter to={stats.categories} /></Stat>
          <Stat i={1} label="partners on the list"><Counter to={stats.partners} /></Stat>
          <Stat i={2} label="the highest discount, at Green Valley Resort"><Counter to={stats.maxDiscount} suffix="%" /></Stat>
          <Stat i={3} label="months, the longest instalment tenure"><Counter to={stats.maxTenure} /></Stat>
        </Container>
      </section>
      <CategoryDeck />
      <section className="closer">
        <Container className="closer-in">
          <SplitText as="h2" className="section-title" mode="words" trigger="scroll" text="Not sure where to *start?*" />
          <Reveal delay={0.2}>
            <Magnetic>
              <TransitionLink to={`/c/${first.slug}`} color={first.bg} ink={first.fg} label={first.name} className="btn" data-cursor="Go">
                Begin with Lifestyle <span aria-hidden="true">→</span>
              </TransitionLink>
            </Magnetic>
          </Reveal>
        </Container>
      </section>
    </main>
  )
}
