import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap, registerGsap } from '../../lib/gsap'
import { prefersReducedMotion } from '../../lib/utils'
import { hero } from '../../data/content'
import { RevealText } from '../ui/RevealText'
import { MagneticButton } from '../ui/MagneticButton'

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    registerGsap()
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      // fade + lift the content as the hero scrolls away (the persistent
      // world canvas behind it handles the 3D parallax)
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
      {/* vignette seats the type over the persistent world canvas */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_45%,transparent_38%,rgba(0,0,0,0.65)_92%)]" />

      <div
        data-hero-content
        className="container-x focus-well relative flex h-full flex-col justify-center pt-20"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="eyebrow mb-8"
        >
          {hero.eyebrow} <span className="text-white-40">//</span> Elite Software Development
        </motion.div>

        <h1 className="max-w-[16ch] font-display font-medium text-ice">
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
