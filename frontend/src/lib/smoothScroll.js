import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let lenis = null
let tick = null

// Smooth (inertial) scrolling that stays in sync with GSAP ScrollTrigger.
export function startSmoothScroll() {
  // fonts change text sizes after load, so re-measure the scroll positions
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh())
  }

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (lenis || reduce) return lenis

  lenis = new Lenis({ duration: 1.15, anchors: true })
  lenis.on('scroll', ScrollTrigger.update)
  tick = (time) => lenis.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return lenis
}

export function stopSmoothScroll() {
  if (tick) gsap.ticker.remove(tick)
  if (lenis) lenis.destroy()
  lenis = null
  tick = null
}

export const getLenis = () => lenis
export const refreshScroll = () => ScrollTrigger.refresh()