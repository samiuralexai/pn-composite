import { lazy, Suspense, useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { Footer, Header } from './components.jsx'
import { nav } from './data.js'
import Home from './pages/Home.jsx'
/* A page loaded on demand. Once fetched it is shown directly, with no loading step in between. */
function page(get) {
  let Ready
  const load = () => get().then((m) => { Ready = m.default; return m }), Later = lazy(load)
  const Page = () => { const [Now] = useState(() => Ready || Later); return <Now /> }
  Page.load = load
  return Page
}
const About = page(() => import('./pages/About.jsx'))
const Team = page(() => import('./pages/Team.jsx'))
const Projects = page(() => import('./pages/Projects.jsx'))
const Environment = page(() => import('./pages/Environment.jsx'))
const Vision = page(() => import('./pages/Vision.jsx'))
const Career = page(() => import('./pages/Career.jsx'))

const ahead = [About, Team, Projects, Environment, Vision, Career]

/* Runs inside Suspense, so the page exists by the time we look for a #section. */
let last
function Arrive({ at: { pathname, hash, key } }) {
  useEffect(() => {
    const name = nav.find(([p]) => p === pathname)?.[1]
    document.title = !name || name === 'Home' ? 'P.N. Composite Ltd. | Knit garments and textiles, Bangladesh' : `${name} | P.N. Composite Ltd.`
    const el = hash && document.getElementById(hash.slice(1))
    const same = last === pathname; last = pathname
    if (el) el.scrollIntoView({ behavior: same ? 'smooth' : 'instant' }); else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key])
  return null
}

// Addresses used by the current Wix site keep working.
const old = { 'about-3': '/about', 'about-us': '/team', 'our-projests': '/projects', 'contact-6': '/career',
  garments: '/projects#garments', textile: '/projects#textile', spinning: '/projects#spinning', accessories: '/projects#accessories', logistics: '/projects#logistics', retail: '/projects#retail' }

export default function App() {
  const at = useLocation()
  // Fetch the other pages once this one has settled, so moving between them is immediate.
  useEffect(() => { const t = setTimeout(() => ahead.forEach((p, k) => setTimeout(p.load, k * 150)), 2500); return () => clearTimeout(t) }, [])
  // One soft ripple where the pointer enters a card or button.
  useEffect(() => {
    const over = (e) => { const el = e.target.closest?.('.card, .btn'); if (!el || el.contains(e.relatedTarget)) return; const r = el.getBoundingClientRect(); el.style.setProperty('--x', `${e.clientX - r.left}px`); el.style.setProperty('--y', `${e.clientY - r.top}px`) }
    document.addEventListener('pointerover', over, { passive: true })
    return () => document.removeEventListener('pointerover', over)
  }, [])
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <AnimatePresence mode="wait" initial={false}>
        <motion.div key={at.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
        <Suspense fallback={<div className="loading" />}>
          <Routes location={at}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/team" element={<Team />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/environment" element={<Environment />} />
            <Route path="/vision" element={<Vision />} />
            <Route path="/career" element={<Career />} />
            {Object.entries(old).map(([from, to]) => <Route key={from} path={from} element={<Navigate to={to} replace />} />)}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Arrive at={at} />
        </Suspense>
        </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </MotionConfig>
  )
}
