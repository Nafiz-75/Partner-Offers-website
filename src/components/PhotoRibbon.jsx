import Photo from './Photo'
import SplitText from './SplitText'
import Container from './Container'
import Marquee from './Marquee'
import { allPhotoIds, photoMeta } from '../data/photos'

// Two rows of photographs on an endless auto-scroll, moving in opposite
// directions. Hovering (or focusing) a row pauses it.
export default function PhotoRibbon() {
  const ids = allPhotoIds()
  const rows = [ids.filter((_, i) => i % 2 === 0), ids.filter((_, i) => i % 2 === 1)]
  return (
    <section className="ribbon" aria-label="Gallery">
      <Container className="ribbon-head">
        <SplitText as="h2" className="section-title" mode="words" trigger="scroll" text="Places worth the *detour.*" />
      </Container>
      {rows.map((r, i) => (
        <Marquee key={i} className="ribbon-row" speed={i ? 70 : 85} reverse={!!i}>
          {r.map((id) => <figure key={id} style={{ aspectRatio: 1 / photoMeta(id).ratio }}><Photo slug={id} sizes="40vw" alt="" /></figure>)}
        </Marquee>
      ))}
    </section>
  )
}
