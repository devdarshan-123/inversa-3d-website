import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap, registerGsap } from '../../lib/gsap'
import { prefersReducedMotion } from '../../lib/utils'
import { about } from '../../data/content'
import { Section, Eyebrow } from '../ui/Section'

export function About() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    registerGsap()
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      // word-by-word brightness reveal on the big statement
      const words = gsap.utils.toArray<HTMLElement>('[data-word]')
      gsap.fromTo(
        words,
        { color: 'rgba(255,255,255,0.16)' },
        {
          color: 'rgba(255,255,255,1)',
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 70%',
            end: 'bottom 65%',
            scrub: true,
          },
        },
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <Section id="about">
      <div ref={ref}>
        <Eyebrow index="01">{about.eyebrow}</Eyebrow>

        <p className="max-w-5xl font-display text-h2 font-medium leading-[1.08]">
          {about.lead.split(' ').map((w, i) => (
            <span key={i} data-word className="inline-block">
              {w}&nbsp;
            </span>
          ))}
        </p>

        <div className="mt-24 grid gap-px overflow-hidden rounded-2xl bg-white-08 md:grid-cols-3">
          {about.pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-ink p-10 transition-colors duration-500 hover:bg-white-04"
            >
              <div className="mb-8 font-mono text-xs text-white-40">0{i + 1}</div>
              <h3 className="mb-4 text-2xl font-medium">{p.title}</h3>
              <p className="text-sm leading-relaxed text-white-70">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}
