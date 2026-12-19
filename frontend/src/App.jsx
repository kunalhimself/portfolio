import { useEffect, useState } from 'react'
import AiCore from './components/AiCore'
import Intro from './components/Intro'
import Hero from './components/Hero'

function App() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || 'dark'
  )
  // loading -> opening -> ready -> entering -> done
  const [stage, setStage] = useState('loading')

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
        onOpened={() => setStage('ready')}
        onDocked={() => setStage('done')}
      />

      {stage !== 'done' && (
        <Intro
          stage={stage}
          onLoaded={() => setStage('opening')}
          onEnter={() => setStage('entering')}
        />
      )}

      <main>
        <Hero started={stage === 'done'} />
      </main>
    </>
  )
}

export default App