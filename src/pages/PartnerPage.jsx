import { useParams } from 'react-router-dom'
import { m as motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import Container from '../components/Container'
import SplitText from '../components/SplitText'
import LogoTile from '../components/LogoTile'
import Photo from '../components/Photo'
import OfferTicket from '../components/OfferTicket'
import PartnerCard from '../components/PartnerCard'
import TransitionLink from '../components/TransitionLink'
import Magnetic from '../components/Magnetic'
import Reveal from '../components/Reveal'
import NotFound from './NotFound'
import { bySlug, partnersOf, partnerOf } from '../data/partners'

export default function PartnerPage() {
  const { cat: cs, partner: ps } = useParams()
  const cat = bySlug(cs)
  const p = cat && partnerOf(cs, ps)
  const px = useMotionValue(0), py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 80, damping: 15 }), sy = useSpring(py, { stiffness: 80, damping: 15 })
  const rY = useTransform(sx, [-0.5, 0.5], [-14, 14]), rX = useTransform(sy, [-0.5, 0.5], [12, -12])
  if (!p) return <NotFound />

  const list = partnersOf(cat.slug)
  const idx = list.indexOf(p)
  const next = list[(idx + 1) % list.length]
  const others = list.filter((x) => x !== p).slice(0, 3)
  const vars = { '--c': cat.bg, '--cf': cat.fg, '--soft': cat.soft, '--deep': cat.deep }
  const move = (e) => { const r = e.currentTarget.getBoundingClientRect(); px.set((e.clientX - r.left) / r.width - 0.5); py.set((e.clientY - r.top) / r.height - 0.5) }

  return (
    <main className="partner-page" style={vars}>
      <section className="partner-hero" onPointerMove={move} onPointerLeave={() => { px.set(0); py.set(0) }}>
        <Container className="partner-hero-in">
          <div className="partner-hero-text">
            <nav aria-label="Breadcrumb" className="crumbs">
              <TransitionLink to="/" label="Partner Offers">Home</TransitionLink><i>/</i>
              <TransitionLink to={`/c/${cat.slug}`} color={cat.bg} ink={cat.fg} label={cat.name}>{cat.name}</TransitionLink>
            </nav>
            <SplitText as="h1" className="partner-title" mode="words" text={p.name} />
            <Reveal delay={0.5} className="partner-tags">
              <span className="tag">{p.kind || cat.name}</span>
              {p.isNew && <span className="tag tag-solid">New partner</span>}
              {p.retained && <span className="tag tag-solid">Existing offer retained</span>}
              {p.nameNote && <span className="tag tag-solid">{p.nameNote}</span>}
              <span className="tag">Available to all customers</span>
            </Reveal>
            {p.url && (
              <Reveal delay={0.65}>
                <Magnetic>
                  <a className="btn btn-ink" href={p.url} target="_blank" rel="noreferrer noopener" data-cursor="Visit">
                    Visit website <span aria-hidden="true">↗</span>
                  </a>
                </Magnetic>
              </Reveal>
            )}
          </div>
          <motion.div className="partner-logo-stage" style={{ rotateX: rX, rotateY: rY, transformPerspective: 900 }} initial={{ scale: 0.6, opacity: 0, rotate: -12 }} animate={{ scale: 1, opacity: 1, rotate: -3 }} transition={{ type: 'spring', stiffness: 120, damping: 13, delay: 0.9 }}>
            <div className="polaroid"><Photo slug={cat.slug} eager sizes="(max-width: 1000px) 80vw, 34vw" alt="" /></div>
            <LogoTile partner={p} cat={cat} size="xl" className="stage-logo" />
          </motion.div>
        </Container>
      </section>

      <section className="offers-sec">
        <Container>
          <div className="offers-head">
            <SplitText as="h2" className="section-title" mode="words" trigger="scroll" text={p.offers.length > 1 ? `${p.offers.length} *offers* laid out` : 'The *offer* laid out'} />
          </div>
          <ul className="tickets">
            {p.offers.map((o, i) => <OfferTicket key={o.title + i} offer={o} cat={cat} index={i} />)}
          </ul>
          {cat.note && (
            <Reveal className="note"><span className="note-tag">Also</span><p>{cat.note}</p></Reveal>
          )}
          <Reveal className="fine"><p>Offers are available to all customers. Check percentages, descriptions and validity dates with the partner before booking.</p></Reveal>
        </Container>
      </section>

      {others.length > 0 && (
        <section className="more-sec">
          <Container>
            <h2 className="more-title">More in <em>{cat.name}</em></h2>
            <ul className="pgrid small">
              {others.map((o, i) => <PartnerCard key={o.slug} partner={o} cat={cat} index={i} />)}
            </ul>
          </Container>
        </section>
      )}

      {next !== p && (
        <TransitionLink to={`/c/${cat.slug}/${next.slug}`} color={cat.bg} ink={cat.fg} label={next.name} className="next-cat" style={{ '--nc': cat.bg, '--ncf': cat.fg }} data-cursor="Next">
          <div className="next-solo"><span>Next partner</span><strong>{next.name} <b aria-hidden="true">→</b></strong></div>
        </TransitionLink>
      )}
    </main>
  )
}
