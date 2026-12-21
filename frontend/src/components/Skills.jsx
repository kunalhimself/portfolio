import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import AskButton from './AskButton'
import { ASK_ITEMS } from '../data/askData'
import { SKILLS_LINES, ORBITS, CHIP_GROUPS } from '../data/skillsData'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function Skills({ onAsk }) {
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
        gsap.from('.orbit-stage', {
          autoAlpha: 0,
          scale: 0.86,
          duration: 1.4,
          ease: 'power3.out',
          paused: true,
        }),
        '.orbit-stage',
        'top 88%'
      )

      playOnce(
        gsap.from('.skills-line-inner', {
          yPercent: 110,
          duration: 1.1,
          ease: 'power4.out',
          stagger: 0.12,
          paused: true,
        }),
        '.orbit-stage',
        'top 80%'
      )

      // the orbit plane tilts into place while you scroll to it
      gsap.fromTo(
        '.orbit-stage',
        { '--tilt': '78deg' },
        {
          '--tilt': '62deg',
          ease: 'none',
          scrollTrigger: {
            trigger: '.orbit-stage',
            start: 'top 95%',
            end: 'center 50%',
            scrub: true,
          },
        }
      )

      playOnce(
        gsap.from('.skills-rise', {
          autoAlpha: 0,
          y: 32,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.12,
          paused: true,
        }),
        '.chip-groups',
        'top 88%'
      )
    },
    { scope: root }
  )

  return (
    <section className="skills" id="skills" ref={root}>
      <div className="skills-inner">
        <p className="chapter">[ CHAPTER ] SKILLS</p>

        <div className="orbit-stage">
          <div className="orbit-3d">
            <h2 className="orbit-title">
              {SKILLS_LINES.map((line) => (
                <span className="skills-line" key={line}>
                  <span className="skills-line-inner">{line}</span>
                </span>
              ))}
            </h2>

            <div className="orbit-plane">
              {ORBITS.map((orbit, oi) => (
                <div
                  className="ring"
                  key={oi}
                  style={{
                    '--r': orbit.radius,
                    '--dur': orbit.seconds + 's',
                    '--dir': orbit.reverse ? 'reverse' : 'normal',
                  }}
                >
                  {orbit.items.map((item, ii) => {
                    const angle =
                      ((ii / orbit.items.length) * 360 + oi * 40) * (Math.PI / 180)
                    return (
                      <div
                        className="orbit-icon"
                        key={item.name}
                        tabIndex={0}
                        aria-label={item.name}
                        style={{
                          left: 50 + 50 * Math.cos(angle) + '%',
                          top: 50 + 50 * Math.sin(angle) + '%',
                        }}
                      >
                            {item.image ? (
                                <span
                                    className="orbit-img"
                                    style={{ '--img': `url(${item.image})` }}
                                />
                            ) : item.icon ? (
                          <svg viewBox="0 0 24 24" role="img" aria-hidden="true">
                            <path d={item.icon.path} />
                          </svg>
                        ) : (
                          <span className="orbit-badge">{item.badge}</span>
                        )}
                        <span className="orbit-label">{item.name}</span>
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="chip-groups">
          {CHIP_GROUPS.map((g) => (
            <div className="chip-group skills-rise" key={g.title}>
              <p className="chip-title">{g.title}</p>
              <ul className="chips">
                {g.items.map((it) => (
                  <li className="chip" key={it}>
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="skills-ask skills-rise">
          <AskButton
            question={ASK_ITEMS.learning.question}
            onClick={() => onAsk('learning')}
          />
        </div>
      </div>
    </section>
  )
}