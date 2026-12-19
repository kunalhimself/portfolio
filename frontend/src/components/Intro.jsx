import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

export default function Intro({ stage, onLoaded, onEnter }) {
  const root = useRef(null)
  const loaderRef = useRef(null)
  const barRef = useRef(null)
  const countRef = useRef(null)
  const actionsRef = useRef(null)

  useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (stage === 'loading') {
        const duration = reduce ? 0.01 : 2.2
        const counter = { value: 0 }
        gsap
          .timeline({ onComplete: onLoaded })
          .to(
            counter,
            {
              value: 100,
              duration,
              ease: 'power2.inOut',
              onUpdate: () => {
                if (countRef.current) {
                  countRef.current.textContent = Math.round(counter.value) + '%'
                }
              },
            },
            0
          )
          .to(barRef.current, { scaleX: 1, duration, ease: 'power2.inOut' }, 0)
          .to(loaderRef.current, { autoAlpha: 0, duration: 0.4 }, '+=0.2')
      }

      if (stage === 'ready') {
        gsap.fromTo(
          actionsRef.current,
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out' }
        )
      }

      if (stage === 'entering') {
        gsap.to(root.current, { autoAlpha: 0, duration: 0.8, ease: 'power2.inOut' })
      }
    },
    { dependencies: [stage] }
  )

  const handleEnter = () => {
    if (stage !== 'ready') return
    onEnter()
  }

  return (
    <div className="intro" ref={root}>
      <div className="intro-slot">
        <div className="intro-loader" ref={loaderRef}>
          <p className="intro-text">Initializing portfolio...</p>
          <div className="intro-bar">
            <div className="intro-bar-fill" ref={barRef} />
          </div>
          <p className="intro-count" ref={countRef}>
            0%
          </p>
        </div>
        <div className="intro-actions" ref={actionsRef}>
          <button className="btn btn--ghost" onClick={handleEnter}>
            Enter
          </button>
        </div>
      </div>
    </div>
  )
}