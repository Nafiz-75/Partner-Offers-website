import { useParams } from 'react-router-dom'
import { m as motion, useMotionValue, useSpring, useTransform, useScroll } from 'motion/react'
import Container from '../components/Container'
import SplitText from '../components/SplitText'
import LogoTile from '../components/LogoTile'
import Photo from '../components/Photo'
import OfferRow, { offerListVariants } from '../components/OfferRow'
import PartnerCard from '../components/PartnerCard'
import TransitionLink from '../components/TransitionLink'
import Magnetic from '../components/Magnetic'
import Reveal from '../components/Reveal'
import NotFound from './NotFound'
import { bySlug, partnersOf, partnerOf } from '../data/partners'
import { photoFor } from '../data/photos'

export default function PartnerPage() {
  const { cat: cs, partner: ps } = useParams()
  const cat = bySlug(cs)
  const p = cat && partnerOf(cs, ps)
  const px = useMotionValue(0.5), py = useMotionValue(0.5)
  const sx = useSpring(px, { stiffness: 80, damping: 18 }), sy = useSpring(py, { stiffness: 80, damping: 18 })
  const rY = useTransform(sx, [0, 1], [-12, 12]), rX = useTransform(sy, [0, 1], [10, -10])
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 800], [0, 150])
  if (!p) return <NotFound />

  const list = partnersOf(cat.slug)
  const idx = list.indexOf(p)
  const next = list[(idx + 1) % list.length]
  const others = list.filter((x) => x !== p).slice(0, 3)
  const move = (e) => { const r = e.currentTarget.getBoundingClientRect(); px.set((e.clientX - r.left) / r.width); py.set((e.clientY - r.top) / r.height) }

  return (
    <main className="partner-page">
      <section className="partner-hero" onPointerMove={move} onPointerLeave={() => { px.set(0.5); py.set(0.5) }}>
        <motion.div className="partner-hero-bg" style={{ y }}><Photo slug={photoFor(cat.slug, idx)} eager sizes="100vw" alt="" /></motion.div>
        <Container className="partner-hero-in">
          <div>
            <nav aria-label="Breadcrumb" className="crumbs">
              <TransitionLink to="/" label="Partner Offers">Home</TransitionLink><i>/</i>
              <TransitionLink to={`/c/${cat.slug}`} label={cat.name}>{cat.name}</TransitionLink>
            </nav>
            <SplitText as="h1" className="partner-title" mode="words" text={p.name} />
            <Reveal delay={0.5} className="partner-tags">
              <span className="tag">{p.kind || cat.name}</span>
              {p.isNew && <span className="tag tag-solid">New partner</span>}
              {p.retained && <span className="tag tag-solid">Existing offer retained</span>}
              {p.nameNote && <span className="tag tag-solid">{p.nameNote}</span>}
              <span className="tag">All customers</span>
            </Reveal>
            {p.url && (
              <Reveal delay={0.65}>
                <Magnetic>
                  <a className="btn" href={p.url} target="_blank" rel="noreferrer noopener" data-cursor="Visit">Visit website <span aria-hidden="true">↗</span></a>
                </Magnetic>
              </Reveal>
            )}
          </div>
          <motion.div className="partner-logo-stage" style={{ rotateX: rX, rotateY: rY, transformPerspective: 900 }} initial={{ opacity: 0, y: 40, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.9, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}>
            <LogoTile partner={p} cat={cat} size="xl" />
          </motion.div>
        </Container>
      </section>

      <section className="offers-sec">
        <Container>
          <div className="offers-head">
            <SplitText as="h2" className="section-title" mode="words" trigger="scroll" text={p.offers.length > 1 ? `${p.offers.length} *offers* in detail` : 'The *offer* in detail'} />
          </div>
          <motion.ul className="offers-list" variants={offerListVariants} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.12 }}>
            {p.offers.map((o, i) => <OfferRow key={o.title + i} offer={o} />)}
          </motion.ul>
          {cat.note && <Reveal className="note"><span className="note-tag">Also</span><p>{cat.note}</p></Reveal>}
          <Reveal className="fine"><p>Offers are available to all customers. Please confirm percentages, descriptions and validity dates with the partner before booking.</p></Reveal>
        </Container>
      </section>

      {others.length > 0 && (
        <section className="more-sec">
          <Container>
            <h2 className="more-title">More in <em>{cat.name}</em></h2>
            <ul className="pgrid small">
              {others.map((o, i) => <PartnerCard key={o.slug} partner={o} cat={cat} index={list.indexOf(o)} />)}
            </ul>
          </Container>
        </section>
      )}

      {next !== p && (
        <TransitionLink to={`/c/${cat.slug}/${next.slug}`} label={next.name} className="next-cat" data-cursor="Next">
          <div className="next-solo"><span>Next partner</span><strong>{next.name} <b aria-hidden="true">→</b></strong></div>
        </TransitionLink>
      )}
    </main>
  )
}
