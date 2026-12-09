import { useLayoutEffect, useRef } from 'react'
import { gsap, reduced } from '../lib/scroll'
import Photo from './Photo'
import SplitText from './SplitText'
import Container from './Container'
import { allPhotoIds, photoMeta } from '../data/photos'

// Two rows of photographs that slide in opposite directions as you scroll.
export default function PhotoRibbon() {
  const root = useRef(null)
  const ids = allPhotoIds()
  const rows = [ids.filter((_, i) => i % 2 === 0), ids.filter((_, i) => i % 2 === 1)]
  useLayoutEffect(() => {
    if (reduced()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.ribbon-row').forEach((row, i) => {
        gsap.fromTo(row, { xPercent: i ? -32 : 0 }, { xPercent: i ? 0 : -32, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 0.6 } })
      })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section className="ribbon" ref={root} aria-label="Gallery">
      <Container className="ribbon-head">
        <SplitText as="h2" className="section-title" mode="words" trigger="scroll" text="Places worth the *detour.*" />
      </Container>
      {rows.map((r, i) => (
        <div className="ribbon-row" key={i}>
          {r.map((id) => <figure key={id} style={{ aspectRatio: 1 / photoMeta(id).ratio }}><Photo slug={id} sizes="40vw" alt="" /></figure>)}
        </div>
      ))}
    </section>
  )
}
