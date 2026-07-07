import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap, registerGsap } from '../../lib/gsap'
import { prefersReducedMotion } from '../../lib/utils'
import { hero } from '../../data/content'
import { RevealText } from '../ui/RevealText'
import { MagneticButton } from '../ui/MagneticButton'
import { Deferred3D } from '../three/Deferred3D'

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    registerGsap()
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      // parallax the 3D layer + fade content as the hero scrolls away
      gsap.to(bgRef.current, {
        yPercent: 18,
        scale: 1.1,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('[data-hero-content]', {
        yPercent: -20,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div id="top" ref={ref} className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      {/* 3D layer */}
      <div ref={bgRef} className="absolute inset-0">
        <Deferred3D scene="hero" />
      </div>

      {/* vignette to seat type over the 3D */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_40%,transparent_40%,#000_92%)]" />

      <div
        data-hero-content
        className="container-x relative flex h-full flex-col justify-center pt-20"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="eyebrow mb-8"
        >
          {hero.eyebrow} — Elite Software Development
        </motion.div>

        <h1 className="max-w-[16ch] font-display font-medium">
          <RevealText as="span" className="block text-hero text-white-70" delay={0.3}>
            {hero.titleTop}
          </RevealText>
          <RevealText as="span" className="block text-hero" delay={0.5}>
            {hero.titleBottom}
          </RevealText>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 max-w-xl text-base leading-relaxed text-white-70"
        >
          {hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 flex flex-wrap items-center gap-4"
        >
          <MagneticButton href="#contact" variant="solid">
            {hero.ctaPrimary}
          </MagneticButton>
          <MagneticButton href="#portfolio" variant="ghost">
            {hero.ctaSecondary}
          </MagneticButton>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3"
      >
        <span className="font-mono text-[0.6rem] uppercase tracking-eyebrow text-white-40">
          Scroll
        </span>
        <span className="relative h-10 w-px overflow-hidden bg-white-15">
          <span className="absolute left-0 top-0 h-4 w-px animate-[grain-shift_2s_ease-in-out_infinite] bg-paper" />
        </span>
      </motion.div>
    </div>
  )
}
