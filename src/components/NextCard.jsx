import TransitionLink from './TransitionLink'
import Photo from './Photo'
import Container from './Container'

// "Keep going" card: photo-led, replaces the old text strip.
export default function NextCard({ to, label, eyebrow, title, photo }) {
  return (
    <section className="next-sec">
      <Container>
        <TransitionLink to={to} label={label} className="next-card" data-cursor="Go">
          <div className="next-photo"><Photo slug={photo} sizes="(max-width: 900px) 100vw, 1200px" alt="" /></div>
          <div className="next-copy">
            <span className="next-eyebrow">{eyebrow}</span>
            <strong>{title}</strong>
          </div>
          <span className="cta-chip next-chip" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </TransitionLink>
      </Container>
    </section>
  )
}
