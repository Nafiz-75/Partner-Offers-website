import Container from '../components/Container'
import TransitionLink from '../components/TransitionLink'

export default function NotFound() {
  return (
    <main className="notfound">
      <Container>
        <p className="cat-script">Hmm.</p>
        <h1 className="section-title">That page wandered off.</h1>
        <TransitionLink to="/" label="Partner Offers" className="btn">Back to the start <span aria-hidden="true">→</span></TransitionLink>
      </Container>
    </main>
  )
}
