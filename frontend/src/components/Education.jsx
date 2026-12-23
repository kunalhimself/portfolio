import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import {
  EDUCATION_LINES,
  EDUCATION,
  CERTIFICATIONS,
  ACHIEVEMENT,
  LANGUAGES,
} from '../data/educationData'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function Education() {
  const root = useRef(null)
  // oldest first, so the steps climb from left to right
  const steps = [...EDUCATION].reverse()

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
        gsap.from('.edu-line-inner', {
          yPercent: 110,
          duration: 1.1,
          ease: 'power4.out',
          stagger: 0.12,
          paused: true,
        }),
        '.edu-title',
        'top 85%'
      )

      // a progress line fills from the first step to the last while you scroll
      gsap.fromTo(
        '.edu-progress-fill',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          transformOrigin: 'left',
          scrollTrigger: {
            trigger: '.edu-path',
            start: 'top 65%',
            end: 'bottom 55%',
            scrub: true,
          },
        }
      )

      // each step flips up from the floor, one after the other
      gsap.utils.toArray('.edu-step').forEach((step, i) => {
        playOnce(
          gsap.from(step, {
            autoAlpha: 0,
            rotateX: -75,
            y: 60,
            transformOrigin: '50% 100%',
            duration: 1.2,
            delay: i * 0.15,
            ease: 'back.out(1.2)',
            paused: true,
          }),
          '.edu-path',
          'top 75%'
        )
      })

      // big outlined years slide in from the sides
      gsap.utils.toArray('.edu-year').forEach((el, i) => {
        playOnce(
          gsap.from(el, {
            autoAlpha: 0,
            x: i % 2 ? 80 : -80,
            duration: 1.4,
            ease: 'power3.out',
            paused: true,
          }),
          '.edu-path',
          'top 75%'
        )
      })
      playOnce(
        gsap.from('.edu-rise', {
          autoAlpha: 0,
          y: 30,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.15,
          paused: true,
        }),
        '.edu-extra',
        'top 90%'
      )
      playOnce(
        gsap.from('.cert', {
          autoAlpha: 0,
          scale: 0.85,
          y: 30,
          duration: 0.8,
          ease: 'back.out(1.6)',
          stagger: 0.15,
          paused: true,
        }),
        '.cert-list',
        'top 90%'
      )
    },
    { scope: root }
  )

  return (
    <section className="education" id="education" ref={root}>
      <div className="experience-inner">
        <p className="chapter">[ CHAPTER ] EDUCATION</p>
        <h2 className="exp-title edu-title">
          {EDUCATION_LINES.map((l) => (
            <span className="exp-line" key={l}>
              <span className="exp-line-inner edu-line-inner">{l}</span>
            </span>
          ))}
        </h2>

        <div className="edu-path">
          {steps.map((e) => (
            <div className="edu-col" key={e.degree}>
              <span className="edu-year" aria-hidden="true">
                {e.period.slice(-4)}
              </span>
              <article className="edu-step">
                <p className="exp-period">{e.period}</p>
                <h3 className="exp-role">{e.degree}</h3>
                <p className="exp-company">{e.school}</p>
              </article>
            </div>
          ))}
        </div>

        <div className="edu-progress" aria-hidden="true">
          <span className="edu-progress-fill" />
        </div>

        <p className="chip-title cert-heading">Certifications</p>
        <div className="cert-list">
                  {CERTIFICATIONS.map((c) => {
          const body = (
            <>
              <span className="cert-name">{c.name}</span>
              <span className="cert-issuer">
                {c.issuer} · {c.date}
              </span>
              <span className="cert-note">{c.note}</span>
              {c.href && (
                <span className="cert-arrow" aria-hidden="true">↗</span>
              )}
            </>
          )
          // no link given: show it as a plain card that does not open anything
          return c.href ? (
            <a
              className="cert"
              key={c.name}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {body}
            </a>
          ) : (
            <div className="cert cert--static" key={c.name}>
              {body}
            </div>
          )
        })}
        
        </div>
          <div className="edu-extra">
          <div className="edu-extra-block edu-rise">
            <p className="chip-title">Achievement</p>
            <p className="edu-extra-title">{ACHIEVEMENT.title}</p>
            <p className="cert-issuer">{ACHIEVEMENT.place}</p>
            <p className="cert-note">{ACHIEVEMENT.text}</p>
          </div>
          <div className="edu-extra-block edu-rise">
            <p className="chip-title">Languages</p>
            <ul className="edu-langs">
              {LANGUAGES.map((l) => (
                <li key={l.name}>
                  <span>{l.name}</span>
                  <span className="cert-issuer">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}