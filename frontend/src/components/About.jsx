import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import AskButton from './AskButton'
import { ASK_ITEMS } from '../data/askData'
import { ABOUT_LINES, ABOUT_TEXT, FACTS } from '../data/aboutData'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const WORDS = ABOUT_TEXT.split(' ')

export default function About({ onAsk }) {
  const root = useRef(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      // Play-once animations are standalone tweens started by a trigger, so a
      // page re-measure can never freeze them half way.
      const playOnce = (tween, trigger, start) =>
        ScrollTrigger.create({
          trigger,
          start,
          once: true,
          onEnter: () => tween.play(),
        })

      // heading lines slide up out of a mask
      playOnce(
        gsap.from('.about-line-inner', {
          yPercent: 110,
          duration: 1.1,
          ease: 'power4.out',
          stagger: 0.12,
          paused: true,
        }),
        '.about-title',
        'top 85%'
      )

      // small label and the Ask button fade up
      playOnce(
        gsap.from('.about-fade', {
          autoAlpha: 0,
          y: 24,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.15,
          paused: true,
        }),
        '.about-inner',
        'top 80%'
      )

      // the paragraph lights up word by word as you scroll
      gsap.fromTo(
        '.reveal-word',
        { opacity: 0.15 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: {
            trigger: '.about-text',
            start: 'top 82%',
            end: 'bottom 50%',
            scrub: true,
          },
        }
      )

      // fact tiles rise in, numbers count up
      playOnce(
        gsap.from('.fact', {
          autoAlpha: 0,
          y: 48,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.12,
          paused: true,
        }),
        '.facts',
        'top 88%'
      )
      gsap.utils.toArray('.fact-num').forEach((el) => {
        const end = Number(el.dataset.count)
        const counter = { v: 0 }
        el.textContent = '0'
        playOnce(
          gsap.to(counter, {
            v: end,
            duration: 1.6,
            ease: 'power2.out',
            paused: true,
            onUpdate: () => {
              el.textContent = Math.round(counter.v)
            },
          }),
          el,
          'top 92%'
        )
      })

      // soft glow drifts slower than the page, for a sense of depth
      gsap.to('.about-orb', {
        yPercent: -45,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    },
    { scope: root }
  )

  return (
    <section className="about" id="about" ref={root}>
      <div className="about-orb" aria-hidden="true" />

      <div className="about-inner">
        <p className="chapter about-fade">[ CHAPTER ] ABOUT</p>

        <h2 className="about-title">
          {ABOUT_LINES.map((line) => (
            <span className="about-line" key={line}>
              <span className="about-line-inner">{line}</span>
            </span>
          ))}
        </h2>

        <p className="about-text">
          {WORDS.map((w, i) => (
            <span className="reveal-word" key={i}>
              {w}{' '}
            </span>
          ))}
        </p>

        <div className="about-ask about-fade">
          <AskButton
            question={ASK_ITEMS.background.question}
            onClick={() => onAsk('background')}
          />
        </div>

        <div className="facts">
          {FACTS.map((f, i) => (
            <div className="fact" key={i}>
              <p className="fact-value">
                {f.count != null ? (
                  <>
                    <span className="fact-num" data-count={f.count}>
                      {f.count}
                    </span>
                    {f.unit && <span className="fact-unit"> {f.unit}</span>}
                  </>
                ) : (
                  f.text
                )}
              </p>
              <p className="fact-note">{f.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}