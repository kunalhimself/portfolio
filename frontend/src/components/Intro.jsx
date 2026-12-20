import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

export default function Intro({ stage, onEnter }) {
  const root = useRef(null)
  const loaderRef = useRef(null)
  const actionsRef = useRef(null)

  useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (stage === 'loading') {
        gsap.fromTo(
          loaderRef.current,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: reduce ? 0.01 : 0.8, delay: reduce ? 0 : 0.3 }
        )
      }

      if (stage === 'ready') {
        // the loading text hands its place to the Enter button
        gsap.to(loaderRef.current, { autoAlpha: 0, duration: 0.3 })
        gsap.fromTo(
          actionsRef.current,
          { autoAlpha: 0, y: 10 },
          { autoAlpha: 1, y: 0, duration: 0.6, delay: 0.25, ease: 'power3.out' }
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
        </div>
        <div className="intro-actions" ref={actionsRef}>
          <button className="btn btn--rect" onClick={handleEnter}>
            Enter
          </button>
        </div>
      </div>
    </div>
  )
}