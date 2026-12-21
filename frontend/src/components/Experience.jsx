import { useRef } from 'react'
import AskButton from './AskButton'
import { ASK_ITEMS } from '../data/askData'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { EXPERIENCE_LINES, EXPERIENCE } from '../data/experienceData'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function Experience({ onAsk }) {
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
        gsap.from('.exp-line-inner', {
          yPercent: 110,
          duration: 1.1,
          ease: 'power4.out',
          stagger: 0.12,
          paused: true,
        }),
        '.exp-title',
        'top 85%'
      )

      // the timeline line draws downward as you scroll
      gsap.fromTo(
        '.timeline-line',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top',
          scrollTrigger: {
            trigger: '.timeline',
            start: 'top 75%',
            end: 'bottom 60%',
            scrub: true,
          },
        }
      )

      gsap.utils.toArray('.exp-item').forEach((item) => {
        playOnce(
          gsap.from(item, {
            autoAlpha: 0,
            y: 50,
            duration: 1,
            ease: 'power3.out',
            paused: true,
          }),
          item,
          'top 88%'
        )
      })
    },
    { scope: root }
  )

  return (
    <section className="experience" id="experience" ref={root}>
      <div className="experience-inner">
        <p className="chapter">[ CHAPTER ] EXPERIENCE</p>
        <h2 className="exp-title">
          {EXPERIENCE_LINES.map((l) => (
            <span className="exp-line" key={l}>
              <span className="exp-line-inner">{l}</span>
            </span>
          ))}
        </h2>

        <div className="timeline">
          <span className="timeline-line" aria-hidden="true" />
          {EXPERIENCE.map((e) => (
            <article className="exp-item" key={e.company + e.period}>
              <span className="exp-dot" aria-hidden="true" />
              <p className="exp-period">{e.period}</p>
              <h3 className="exp-role">{e.role}</h3>
              <p className="exp-company">{e.company}</p>
              <ul className="exp-points">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <ul className="project-tags">
                {e.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="section-ask">
          <AskButton
            question={ASK_ITEMS.ecera.question}
            onClick={() => onAsk('ecera')}
          />
        </div>
      </div>
    </section>
  )
}