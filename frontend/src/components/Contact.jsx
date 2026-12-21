import { useRef } from 'react'
import AskButton from './AskButton'
import { ASK_ITEMS } from '../data/askData'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { CONTACT_LINES, CONTACT_TEXT, CONTACT_LINKS } from '../data/contactData'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function Contact({ onAsk }) {
  const root = useRef(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const playOnce = (tween, trigger, start) =>
        ScrollTrigger.create({
          trigger,
          start,
          once: true,
          onEnter: () => tween.play(),
        })

      playOnce(
        gsap.from('.contact-line-inner', {
          yPercent: 110,
          duration: 1.1,
          ease: 'power4.out',
          stagger: 0.12,
          paused: true,
        }),
        '.contact-title',
        'top 85%'
      )

      playOnce(
        gsap.from('.contact-text', {
          autoAlpha: 0,
          y: 24,
          duration: 0.9,
          ease: 'power3.out',
          paused: true,
        }),
        '.contact-text',
        'top 90%'
      )

      // each row's top line draws from the left as the rows arrive
      playOnce(
        gsap.from('.contact-row', {
          autoAlpha: 0,
          y: 30,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.14,
          paused: true,
        }),
        '.contact-list',
        'top 88%'
      )
      playOnce(
        gsap.fromTo(
          '.contact-rule',
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: 'left',
            duration: 1.2,
            ease: 'power3.inOut',
            stagger: 0.14,
            paused: true,
          }
        ),
        '.contact-list',
        'top 88%'
      )
    },
    { scope: root }
  )

  return (
    <section className="contact" id="contact" ref={root}>
      <div className="contact-inner">
        <p className="chapter">[ CHAPTER ] CONTACT</p>
        <h2 className="contact-title">
          {CONTACT_LINES.map((l) => (
            <span className="contact-line" key={l}>
              <span className="contact-line-inner">{l}</span>
            </span>
          ))}
        </h2>
        <p className="contact-text">{CONTACT_TEXT}</p>

        <div className="contact-list">
          {CONTACT_LINKS.map((c) => (
            <a
              className="contact-row"
              key={c.label}
              href={c.href}
              target={c.href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noopener noreferrer"
            >
              <span className="contact-rule" aria-hidden="true" />
              <span className="contact-label">{c.label}</span>
              <span className="contact-value">{c.value}</span>
              <span className="contact-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
              <div className="section-ask">
                  <AskButton
                      question={ASK_ITEMS.work.question}
                      onClick={() => onAsk('work')}
                  />
              </div>
      </div>
    </section>
  )
}