import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

const MARGIN = 24 // px: distance from the bottom-right corner (1.5rem)
const CLOSED = 0.06 // scaleY of a closed eye (a thin line)

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Turns a CSS length variable (it may use clamp() and vw) into pixels.
function measure(varName) {
  const probe = document.createElement('div')
  probe.style.cssText = `position:fixed;visibility:hidden;pointer-events:none;width:var(${varName})`
  document.body.appendChild(probe)
  const px = probe.getBoundingClientRect().width
  probe.remove()
  return px
}

function AskContent({ item, onClose }) {
  const reduce = prefersReducedMotion()
  const words = item.answer.split(' ')
  const [count, setCount] = useState(() => (reduce ? words.length : 0))
  const scrollRef = useRef(null)

  // reveal the answer word by word once the panel has finished growing
  useEffect(() => {
    if (reduce) return
    let timer
    const start = setTimeout(() => {
      let i = 0
      timer = setInterval(() => {
        i += 1
        setCount(i)
        if (i >= words.length) clearInterval(timer)
      }, 55)
    }, 1300)
    return () => {
      clearTimeout(start)
      clearInterval(timer)
    }
  }, [words.length, reduce])

  // keep the newest words in view while the answer grows
  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [count])

  return (
    <div className="ask-content">
      <button className="ask-close" onClick={onClose}>
        Close
      </button>
      <div className="ask-spacer" />
      <div className="ask-scroll" ref={scrollRef} data-lenis-prevent>
        <p className="ask-bubble">{item.question}</p>
        <p className="ask-answer">
          {words.slice(0, count).map((w, i) => (
            <span className="ask-word" key={i}>
              {w}{' '}
            </span>
          ))}
        </p>
      </div>
    </div>
  )
}

export default function AiCore({
  stage,
  onLoaded,
  onOpened,
  onDocked,
  ask,
  onCloseAsk,
}) {
  const core = useRef(null)
  const sizes = useRef({ w: 0, h: 0 })
  const blink = useRef(null)
  const wasOpen = useRef(false)

  // slow "breathing" of the glow, runs the whole time
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.to('.ai-glow-blob', {
        scaleX: 1.12,
        scaleY: 0.9,
        x: '4%',
        duration: 3.4,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })
    },
    { scope: core }
  )

  useEffect(() => () => blink.current && blink.current.kill(), [])

  // intro sequence: loading -> opening -> entering (docks bottom-right)
  useGSAP(
    () => {
      const el = core.current
      const eyes = gsap.utils.toArray('.ai-eye', el)
      const glow = el.querySelector('.ai-glow')
      const foot = el.querySelector('.ai-foot')
      const reduce = prefersReducedMotion()
      const d = reduce ? 0.01 : 1

      const startBlink = () => {
        if (reduce || blink.current) return
        const b = gsap.timeline({ repeat: -1 })
        const wink = () =>
          b
            .to(eyes, { scaleY: CLOSED, duration: 0.09, ease: 'power2.in' })
            .to(eyes, { scaleY: 1, duration: 0.14, ease: 'power2.out' })
        wink()
        b.to({}, { duration: 2.4 })
        wink()
        b.to({}, { duration: 0.3 })
        wink()
        b.to({}, { duration: 3.2 })
        blink.current = b
      }

      if (stage === 'loading') {
        // the CSS "is-intro" size is the wide one; remember it, start as a square
        const r = el.getBoundingClientRect()
        sizes.current = { w: r.width, h: r.height }
        gsap.set(el, {
          xPercent: -50,
          yPercent: -50,
          width: r.height,
          height: r.height,
          autoAlpha: 0,
        })
        gsap.set(eyes, { autoAlpha: 0 })
        gsap.set(foot, { autoAlpha: 0 })

        gsap
          .timeline({ delay: reduce ? 0 : 1, onComplete: onLoaded })
          .to(el, { autoAlpha: 1, duration: 0.8 * d })
          .to(
            eyes,
            { autoAlpha: 1, duration: 1.6 * d, ease: 'power1.inOut', stagger: 0.1 * d },
            '<+=0.2'
          )
          .to(foot, { autoAlpha: 1, duration: 0.8 * d }, '<+=0.5')
          .to({}, { duration: 0.5 * d })
      }

      if (stage === 'opening') {
        const { w, h } = sizes.current
        gsap
          .timeline({ onComplete: onOpened })
          .to(glow, { opacity: 1, duration: 1.4 * d, ease: 'power2.out' })
          .add(() => el.classList.add('is-awake'), '<+=0.3')
          .to(
            el,
            {
              width: w,
              height: h,
              duration: 0.9 * d,
              ease: 'power3.inOut',
              clearProps: 'width,height',
            },
            '+=0.1'
          )
          .add(startBlink)
      }

      if (stage === 'entering') {
        const dock = measure('--core-dock')
        const vw = document.documentElement.clientWidth
        const vh = document.documentElement.clientHeight
        gsap.to(el, {
          x: vw / 2 - MARGIN - dock / 2,
          y: vh / 2 - MARGIN - dock / 2,
          width: dock,
          height: dock,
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

  // Ask panel: the docked square grows into a panel and shrinks back
  useGSAP(
    () => {
      if (stage !== 'done') return
      const el = core.current
      const reduce = prefersReducedMotion()

      if (ask.open && !wasOpen.current) {
        wasOpen.current = true
        const vw = document.documentElement.clientWidth
        const vh = document.documentElement.clientHeight
        const w = vw < 720 ? vw - 32 : Math.max(380, vw * 0.35)
        const h = Math.min(vh * 0.9, vh - 80)

        el.classList.add('is-asking')
        gsap.to(el, {
          width: w,
          height: h,
          duration: reduce ? 0.01 : 0.8,
          ease: 'power3.inOut',
          overwrite: 'auto',
        })
      }

      if (!ask.open && wasOpen.current) {
        wasOpen.current = false
        el.classList.remove('is-asking')
        const dock = measure('--core-dock')
        gsap.to(el, {
          width: dock,
          height: dock,
          duration: reduce ? 0.01 : 0.7,
          ease: 'power3.inOut',
          overwrite: 'auto',
          onComplete: () => gsap.set(el, { clearProps: 'width,height' }),
        })
      }
    },
    { dependencies: [ask.open, stage] }
  )

  return (
    <div className="ai-core is-intro" ref={core}>
      <div className="ai-screen">
        <div className="ai-glow" aria-hidden="true">
          <div className="ai-glow-blob" />
        </div>
        <span className="ai-eye" aria-hidden="true" />
        <span className="ai-eye" aria-hidden="true" />
      </div>
      {ask.item && (
        <AskContent key={ask.nonce} item={ask.item} onClose={onCloseAsk} />
      )}
      <div className="ai-foot" aria-hidden="true">
        <span>// KUNAL //</span>
        <span>// AI //</span>
      </div>
    </div>
  )
}