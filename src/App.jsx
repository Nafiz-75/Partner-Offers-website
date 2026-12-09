import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, useLocation, useNavigationType } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Cursor from './components/Cursor'
import Curtain from './components/Curtain'
import Home from './pages/Home'
const loadCat = () => import('./pages/CategoryPage')
const loadPartner = () => import('./pages/PartnerPage')
const CategoryPage = lazy(loadCat)
const PartnerPage = lazy(loadPartner)
import NotFound from './pages/NotFound'
import { startSmoothScroll, scrollToTop, ScrollTrigger } from './lib/scroll'
import { bySlug } from './data/partners'

export default function App() {
  const { pathname } = useLocation()
  const navType = useNavigationType()

  useEffect(() => {
    startSmoothScroll()
    // Warm the other routes once the home page has settled.
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1800))
    idle(() => { loadCat(); loadPartner() })
  }, [])
  // Browser back/forward (no curtain): reset scroll and re-measure triggers.
  useEffect(() => {
    if (navType === 'POP') { scrollToTop(); requestAnimationFrame(() => ScrollTrigger.refresh()) }
  }, [pathname, navType])

  // Route change: move focus to the page content for keyboard / screen-reader users.
  useEffect(() => {
    const focusMain = () => document.getElementById('main')?.focus({ preventScroll: true })
    window.addEventListener('curtain:reveal', focusMain)
    return () => window.removeEventListener('curtain:reveal', focusMain)
  }, [])

  const slug = pathname.split('/')[2]
  const cat = bySlug(slug)
  useEffect(() => {
    document.title = cat ? `${cat.name} · Partner Offers` : 'Partner Offers'
  }, [cat])

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Cursor />
      <Curtain />
      <Header />
      <div id="main" tabIndex={-1}>
        <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/c/:cat" element={<CategoryPage />} />
          <Route path="/c/:cat/:partner" element={<PartnerPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </div>
      <Footer />
    </>
  )
}
