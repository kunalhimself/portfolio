import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import AskButton from './AskButton'
import { ASK_ITEMS } from '../data/askData'

const NAME = 'Kunal Molawade'

export default function Hero({ started, onAsk }) {
  const root = useRef(null)

  useGSAP(
    () => {
      if (!started) return
      const tl = gsap.timeline({ delay: 0.35, defaults: { ease: 'power3.out' } })
      tl.fromTo(
        '.hero-label',
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.6 }
      )
        .fromTo(
          '.hero-char',
          { autoAlpha: 0, yPercent: 110 },
          { autoAlpha: 1, yPercent: 0, duration: 0.8, stagger: 0.035 },
          '-=0.3'
        )
        .fromTo(
          '.hero-title',
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.6 },
          '-=0.3'
        )
        .fromTo(
          '.hero-tagline',
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.6 },
          '-=0.3'
        )
        .fromTo(
          '.hero-actions',
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.6 },
          '-=0.3'
        )
        .fromTo(
          '.hero-ask',
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.6 },
          '-=0.3'
        )
    },
    { scope: root, dependencies: [started] }
  )

  return (
    <section className="hero" id="home" ref={root}>
      <div className="hero-bg" />
      <div className="hero-glow hero-glow--a" />

      <div className="hero-content">
        <p className="hero-label">// hello, world //</p>

        <h1 className="hero-name" aria-label={NAME}>
          {NAME.split(' ').map((word, wi) => (
            <span className="hero-word" key={wi} aria-hidden="true">
              {word.split('').map((ch, ci) => (
                <span className="hero-char" key={ci}>
                  {ch}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <p className="hero-title">AI &amp; Software Engineer</p>

        <p className="hero-tagline">
          I build AI tools and AI-assisted software, and automate everyday apps,
          websites and workflows with AI.
        </p>

        <div className="hero-actions">
          <a className="btn btn--primary" href="#projects">
            View Projects
          </a>
          <a className="btn btn--ghost" href="#contact">
            Contact Me
          </a>
        </div>

        <div className="hero-ask">
          <AskButton
            question={ASK_ITEMS.build.question}
            onClick={() => onAsk('build')}
          />
        </div>
      </div>
    </section>
  )
}