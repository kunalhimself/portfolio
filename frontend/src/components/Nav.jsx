import { useEffect, useState } from 'react'
import { NAV_LINKS } from '../data/nav'

export default function Nav({ show }) {
  const [active, setActive] = useState('home')

  // highlight the link of the section that crosses the middle of the screen
  useEffect(() => {
    const els = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // a soft fade behind the top bar once the page has scrolled
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const cls = show ? ' is-visible' : ''

  return (
    <>
      <div
        className={'top-fade' + (show && scrolled ? ' is-visible' : '')}
        aria-hidden="true"
      />
      <a className={'brand' + cls} href="#home">
        Kunal Molawade
      </a>
      <nav className={'nav' + cls} aria-label="Primary">
        {NAV_LINKS.map((l) => (
          <a
            key={l.id}
            href={'#' + l.id}
            className={active === l.id ? 'is-active' : ''}
          >
            {l.label}
          </a>
        ))}
      </nav>
    </>
  )
}