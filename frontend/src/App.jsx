import { useEffect, useState } from 'react'

function App() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || 'dark'
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch (e) {
      // storage unavailable, theme just won't persist
    }
  }, [theme])

  return (
    <main className="page">
      <button
        className="theme-toggle"
        onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        aria-label="Toggle theme"
      >
        {theme === 'dark' ? 'Light mode' : 'Dark mode'}
      </button>
      <p className="label">// portfolio //</p>
      <h1>Kunal Molawade</h1>
      <p className="muted">Site under construction.</p>
    </main>
  )
}

export default App