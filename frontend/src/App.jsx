import { useEffect, useState } from 'react'
import AiCore from './components/AiCore'
import Intro from './components/Intro'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Contact from './components/Contact'
import { ASK_ITEMS } from './data/askData'
import {
  startSmoothScroll,
  stopSmoothScroll,
  getLenis,
  refreshScroll,
} from './lib/smoothScroll'

function App() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || 'dark'
  )
  // loading -> opening -> ready -> entering -> done
  const [stage, setStage] = useState('loading')
  const [ask, setAsk] = useState({ open: false, item: null, nonce: 0 })

  const openAsk = (id) =>
    setAsk((a) => ({ open: true, item: ASK_ITEMS[id], nonce: a.nonce + 1 }))
  const closeAsk = () => setAsk((a) => ({ ...a, open: false }))

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch (e) {
      // storage unavailable, theme just won't persist
    }
  }, [theme])

  // smooth scrolling lives for as long as the app does
  useEffect(() => {
    startSmoothScroll()
    return () => stopSmoothScroll()
  }, [])

  // no scrolling during the intro; afterwards re-measure the page
  useEffect(() => {
    const scrollable = stage === 'entering' || stage === 'done'
    document.body.style.overflow = scrollable ? '' : 'hidden'
    const lenis = getLenis()
    if (lenis) {
      if (scrollable) lenis.start()
      else lenis.stop()
    }
    if (scrollable) requestAnimationFrame(() => refreshScroll())
  }, [stage])

  useEffect(() => {
    if (!ask.open) return
    const onKey = (e) => {
      if (e.key === 'Escape') setAsk((a) => ({ ...a, open: false }))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [ask.open])

  // scrolling to another section closes the panel again
  useEffect(() => {
    if (!ask.open) return
    const startY = window.scrollY
    const onScroll = () => {
      if (Math.abs(window.scrollY - startY) > 80) {
        setAsk((a) => ({ ...a, open: false }))
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [ask.open])

  return (
    <>
      <button
        className="theme-toggle"
        onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        aria-label="Toggle theme"
      >
        {theme === 'dark' ? 'Light mode' : 'Dark mode'}
      </button>

      <Nav show={stage === 'done'} />

      <AiCore
        stage={stage}
        onLoaded={() => setStage('opening')}
        onOpened={() => setStage('ready')}
        onDocked={() => setStage('done')}
        ask={ask}
        onCloseAsk={closeAsk}
      />

      {stage !== 'done' && (
        <Intro stage={stage} onEnter={() => setStage('entering')} />
      )}

      <main>
        <Hero started={stage === 'done'} onAsk={openAsk} />
        <About onAsk={openAsk} />
        <Skills onAsk={openAsk} />
        <Projects onAsk={openAsk} />
        <Experience onAsk={openAsk} />
        <Education />
        <Contact onAsk={openAsk} />
      </main>
    </>
  )
}

export default App