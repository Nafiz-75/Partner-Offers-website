import { useParams } from 'react-router-dom'
import { m as motion } from 'motion/react'
import Container from '../components/Container'
import SplitText from '../components/SplitText'
import CategoryArt from '../components/CategoryArt'
import Photo from '../components/Photo'
import PartnerCard from '../components/PartnerCard'
import TransitionLink from '../components/TransitionLink'
import Marquee from '../components/Marquee'
import Reveal from '../components/Reveal'
import NotFound from './NotFound'
import { categories, bySlug, partnersOf } from '../data/partners'

export default function CategoryPage() {
  const { cat: slug } = useParams()
  const cat = bySlug(slug)
  if (!cat) return <NotFound />
  const list = partnersOf(cat.slug)
  const idx = categories.indexOf(cat)
  const next = categories[(idx + 1) % categories.length]
  const vars = { '--c': cat.bg, '--cf': cat.fg, '--soft': cat.soft, '--deep': cat.deep }

  return (
    <main className="cat-page" style={vars}>
      <section className="cat-hero">
        <Container className="cat-hero-in">
          <div className="cat-hero-text">
            <TransitionLink to="/" label="Partner Offers" className="back" data-cursor="Back"><span aria-hidden="true">←</span> All categories</TransitionLink>
            <p className="cat-index">{cat.n} <i>/ 06</i></p>
            <SplitText as="h1" className="cat-title" text={cat.name} />
            <motion.p className="cat-script" initial={{ opacity: 0, rotate: -6, y: 12 }} animate={{ opacity: 1, rotate: -2, y: 0 }} transition={{ delay: 1.1, duration: 0.8 }}>{cat.short}</motion.p>
            <Reveal delay={0.5}><p className="cat-blurb">{cat.blurb}</p></Reveal>
            <Reveal delay={0.65} className="cat-meta">
              <span><b>{list.length}</b> {list.length === 1 ? 'partner' : 'partners'}</span>
              <span><b>All</b> customers eligible</span>
            </Reveal>
          </div>
          <motion.div className="cat-hero-art" initial={{ opacity: 0, y: 60, rotate: 5 }} animate={{ opacity: 1, y: 0, rotate: 2 }} transition={{ delay: 0.5, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}>
            <div className="cat-photo"><Photo slug={cat.slug} eager sizes="(max-width: 1000px) 90vw, 42vw" alt={`${cat.name}`} /></div>
            <div className="cat-sticker"><CategoryArt slug={cat.slug} soft={cat.soft} /></div>
          </motion.div>
        </Container>
      </section>

      <section className="cat-grid-sec">
        <Container>
          {cat.note && (
            <Reveal className="note"><span className="note-tag">Heads up</span><p>{cat.note}</p></Reveal>
          )}
          <ul className="pgrid">
            {list.map((p, i) => <PartnerCard key={p.slug} partner={p} cat={cat} index={i} />)}
          </ul>
        </Container>
      </section>

      <TransitionLink to={`/c/${next.slug}`} color={next.bg} ink={next.fg} label={next.name} className="next-cat" style={{ '--nc': next.bg, '--ncf': next.fg }} data-cursor="Next">
        <Marquee speed={28} className="next-marquee">
          {[0, 1, 2, 3].map((k) => <span key={k}>Next up, {next.name}<b aria-hidden="true">→</b></span>)}
        </Marquee>
      </TransitionLink>
    </main>
  )
}
