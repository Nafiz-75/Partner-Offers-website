import { useParams } from 'react-router-dom'
import { m as motion, useScroll, useTransform } from 'motion/react'
import Container from '../components/Container'
import SplitText from '../components/SplitText'
import Photo from '../components/Photo'
import PartnerCard from '../components/PartnerCard'
import TransitionLink from '../components/TransitionLink'
import Marquee from '../components/Marquee'
import Reveal from '../components/Reveal'
import NotFound from './NotFound'
import { categories, bySlug, partnersOf, countLabel } from '../data/partners'
import { photoFor } from '../data/photos'

export default function CategoryPage() {
  const { cat: slug } = useParams()
  const cat = bySlug(slug)
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 800], [0, 160])
  const scale = useTransform(scrollY, [0, 800], [1.02, 1.12])
  if (!cat) return <NotFound />
  const list = partnersOf(cat.slug)
  const next = categories[(categories.indexOf(cat) + 1) % categories.length]

  return (
    <main className="cat-page">
      <section className="cat-hero">
        <motion.div className="cat-hero-bg" style={{ y, scale }}><Photo slug={photoFor(cat.slug, 0)} eager sizes="100vw" alt="" /></motion.div>
        <Container className="cat-hero-in">
          <TransitionLink to="/" label="Partner Offers" className="back" data-cursor="Back"><span aria-hidden="true">←</span> All categories</TransitionLink>
          <p className="eyebrow cat-index">{cat.n} / 06</p>
          <SplitText as="h1" className="cat-title" text={cat.name} />
          <motion.p className="cat-script" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 1, ease: [0.16, 1, 0.3, 1] }}>{cat.short}</motion.p>
          <Reveal delay={0.5}><p className="cat-blurb">{cat.blurb}</p></Reveal>
          <Reveal delay={0.65} className="cat-meta">
            <span><b>{list.length}</b> {list.length === 1 ? 'partner' : 'partners'}</span>
            <span><b>All</b> customers eligible</span>
          </Reveal>
        </Container>
      </section>

      <section className="cat-grid-sec">
        <Container>
          {cat.note && <Reveal className="note"><span className="note-tag">Note</span><p>{cat.note}</p></Reveal>}
          <ul className="pgrid">
            {list.map((p, i) => <PartnerCard key={p.slug} partner={p} cat={cat} index={i} />)}
          </ul>
        </Container>
      </section>

      <TransitionLink to={`/c/${next.slug}`} label={next.name} className="next-cat" data-cursor="Next">
        <Marquee speed={30} className="next-marquee">
          {[0, 1, 2, 3].map((k) => <span key={k}>Next, {next.name}<b aria-hidden="true">→</b></span>)}
        </Marquee>
      </TransitionLink>
    </main>
  )
}
