import { useRef } from 'react'
import AskButton from './AskButton'
import { ASK_ITEMS } from '../data/askData'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { PROJECTS_LINES, PROJECTS } from '../data/projectsData'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function Projects({ onAsk }) {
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
        gsap.from('.projects-line-inner', {
          yPercent: 110,
          duration: 1.1,
          ease: 'power4.out',
          stagger: 0.12,
          paused: true,
        }),
        '.projects-title',
        'top 85%'
      )

      // each card rises in once as it arrives
      gsap.utils.toArray('.project').forEach((card) => {
        playOnce(
          gsap.from(card, {
            autoAlpha: 0,
            y: 70,
            duration: 1,
            ease: 'power3.out',
            paused: true,
          }),
          card,
          'top 90%'
        )
      })
    },
    { scope: root }
  )

  return (
    <section className="projects" id="projects" ref={root}>
      <div className="projects-inner">
        <p className="chapter">[ CHAPTER ] PROJECTS</p>
        <h2 className="projects-title">
          {PROJECTS_LINES.map((l) => (
            <span className="projects-line" key={l}>
              <span className="projects-line-inner">{l}</span>
            </span>
          ))}
        </h2>

        <div className="project-stack">
          {PROJECTS.map((p, i) => (
            <article
              className="project"
              key={p.title}
              style={{ '--i': i }}
            >
              <span className="project-num">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="project-title">{p.title}</h3>
              <ul className="project-tags">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="project-text">{p.text}</p>
              {p.link && (
                <a
                  className="btn btn--rect project-link"
                  href={p.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {p.link.label}
                </a>
              )}
            </article>
          ))}
        </div>
        <div className="section-ask">
          <AskButton
            question={ASK_ITEMS.project.question}
            onClick={() => onAsk('project')}
          />
        </div>
      </div>
    </section>
  )
}