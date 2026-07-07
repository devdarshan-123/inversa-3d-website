import { useEffect, type ReactNode } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, registerGsap } from './gsap'
import { prefersReducedMotion } from './utils'
import { worldState } from './worldState'

/**
 * Wraps the app in Lenis smooth scrolling and keeps GSAP ScrollTrigger
 * in perfect sync with Lenis' virtual scroll position.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    registerGsap()

    if (prefersReducedMotion()) {
      // no Lenis, but the (static) world still wants a scroll progress signal
      const onScroll = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        worldState.progress = max > 0 ? window.scrollY / max : 0
      }
      onScroll()
      window.addEventListener('scroll', onScroll, { passive: true })
      return () => window.removeEventListener('scroll', onScroll)
    }

    const lenis = new Lenis({
      duration: 1.15,
      // cinematic expo-style easing
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    })

    // expose for anchor navigation
    ;(window as unknown as { lenis?: Lenis }).lenis = lenis

    lenis.on('scroll', (e: { progress: number }) => {
      ScrollTrigger.update()
      worldState.progress = e.progress
    })

    const onRaf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(onRaf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(onRaf)
      lenis.destroy()
      ;(window as unknown as { lenis?: Lenis }).lenis = undefined
    }
  }, [])

  return <>{children}</>
}

/** Smoothly scroll to a hash target through Lenis (falls back to native). */
export function scrollTo(target: string) {
  const lenis = (window as unknown as { lenis?: Lenis }).lenis
  if (lenis) {
    lenis.scrollTo(target, { offset: 0, duration: 1.4 })
  } else {
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
  }
}
