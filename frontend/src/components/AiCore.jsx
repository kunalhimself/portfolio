import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

const SMALL = 84 // px: starting size and docked size of the square
const MARGIN = 24 // px: distance from the bottom-right corner (1.5rem)
const CLOSED = 0.06 // scaleY of a closed eye (a thin line)

export default function AiCore({ stage, onOpened, onDocked }) {
  const core = useRef(null)

  useGSAP(
    () => {
      const el = core.current
      const eyes = el.querySelectorAll('.ai-eye')
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (stage === 'loading') {
        gsap.set(el, {
          xPercent: -50,
          yPercent: -50,
          width: SMALL,
          height: SMALL,
          autoAlpha: 0,
        })
        gsap.set(eyes, { scaleY: CLOSED })
        gsap.to(el, { autoAlpha: 1, duration: 0.6, ease: 'power2.out' })
      }

      if (stage === 'opening') {
        // blinking loop with an irregular rhythm (starts after the square widens)
        const blink = gsap.timeline({ repeat: -1, paused: true })
        const wink = () =>
          blink
            .to(eyes, { scaleY: CLOSED, duration: 0.09, ease: 'power2.in' })
            .to(eyes, { scaleY: 1, duration: 0.14, ease: 'power2.out' })
        wink()
        blink.to({}, { duration: 2.4 })
        wink()
        blink.to({}, { duration: 0.3 })
        wink()
        blink.to({}, { duration: 3.2 })

        // same numbers as the .is-intro size in CSS (width min(440px, 80vw), ratio 8:5)
        const bigW = Math.min(440, document.documentElement.clientWidth * 0.8)
        const bigH = bigW * 0.625

        gsap
          .timeline({ onComplete: onOpened })
          .to(eyes, {
            scaleY: 1,
            duration: reduce ? 0.01 : 0.6,
            ease: 'back.out(1.8)',
            stagger: 0.06,
          })
          .to(
            el,
            {
              width: bigW,
              height: bigH,
              duration: reduce ? 0.01 : 0.9,
              ease: 'power3.inOut',
              clearProps: 'width,height',
            },
            '+=0.25'
          )
          .add(() => {
            if (!reduce) blink.play()
          })
      }

      if (stage === 'entering') {
        const vw = document.documentElement.clientWidth
        const vh = document.documentElement.clientHeight
        gsap.to(el, {
          x: vw / 2 - MARGIN - SMALL / 2,
          y: vh / 2 - MARGIN - SMALL / 2,
          width: SMALL,
          height: SMALL,
          duration: reduce ? 0.01 : 1.1,
          ease: 'power3.inOut',
          onComplete: () => {
            // hand over from animated inline styles to the CSS "docked" position
            el.classList.remove('is-intro')
            el.classList.add('is-docked')
            gsap.set(el, { clearProps: 'all' })
            onDocked()
          },
        })
      }
    },
    { dependencies: [stage] }
  )

  return (
    <div className="ai-core is-intro" ref={core} aria-hidden="true">
      <span className="ai-eye" />
      <span className="ai-eye" />
    </div>
  )
}