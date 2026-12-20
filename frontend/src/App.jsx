import { useEffect, useState } from 'react'
import AiCore from './components/AiCore'
import Intro from './components/Intro'
import Hero from './components/Hero'
import { ASK_ITEMS } from './data/askData'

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

  useEffect(() => {
    document.body.style.overflow =
      stage === 'entering' || stage === 'done' ? '' : 'hidden'
  }, [stage])

  useEffect(() => {
    if (!ask.open) return
    const onKey = (e) => {
      if (e.key === 'Escape') setAsk((a) => ({ ...a, open: false }))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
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
      </main>
    </>
  )
}

export default App