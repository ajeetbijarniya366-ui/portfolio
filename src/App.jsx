import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'
import { scrollToId } from './utils/scroll'

function Preloader({ done, reduced, hidden }) {
  if (hidden) return null

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.55 }}
          className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-ink"
        >
          <div className="text-center">
            <motion.div
              animate={reduced ? {} : { opacity: [0.5, 1, 0.5], scale: [0.96, 1.04, 0.96] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              className="font-display text-5xl font-extrabold tracking-tighter"
            >
              A<span className="text-gradient">J</span>
            </motion.div>
            <div className="mx-auto mt-7 h-px w-44 overflow-hidden bg-white/10">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: reduced ? 0 : 0.95, ease: 'easeInOut' }}
                className="h-full bg-lime shadow-glow"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Site() {
  const location = useLocation()
  const reduced = usePrefersReducedMotion()
  const [loaded, setLoaded] = useState(false)
  const [forceHidden, setForceHidden] = useState(false)

  useEffect(() => {
    if (reduced) {
      setLoaded(true)
      return undefined
    }
    const timer = setTimeout(() => setLoaded(true), 950)
    return () => clearTimeout(timer)
  }, [reduced])

  // Hard fallback: even if the exit animation stalls, the overlay is removed.
  useEffect(() => {
    const timer = setTimeout(() => setForceHidden(true), 1800)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (location.hash) {
      scrollToId(location.hash.slice(1))
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [location.pathname, location.hash])

  return (
    <>
      <Preloader done={loaded} reduced={reduced} hidden={forceHidden} />
      <Layout>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: reduced ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0: -10 }}
            transition={{ duration: reduced ? 0 : 0.4 }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </Layout>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Site />
    </BrowserRouter>
  )
}
