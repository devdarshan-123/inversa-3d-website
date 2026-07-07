import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { portfolio } from '../../data/content'
import { Section, Eyebrow } from '../ui/Section'
import { RevealText } from '../ui/RevealText'

function Project({
  project,
  flip,
}: {
  project: (typeof portfolio)[number]
  flip: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  // parallax the visual panel + subtle perspective tilt
  const y = useTransform(scrollYProgress, [0, 1], [80, -80])
  const rotate = useTransform(scrollYProgress, [0, 1], [flip ? 4 : -4, flip ? -4 : 4])

  return (
    <div
      ref={ref}
      className={`grid items-center gap-10 lg:grid-cols-2 ${flip ? 'lg:[direction:rtl]' : ''}`}
    >
      <motion.div style={{ y, rotate }} className="[direction:ltr]">
        <div
          data-cursor="Case study"
          className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white-08 bg-gradient-to-br from-white-08 to-transparent"
        >
          {/* abstract project visual — layered depth planes */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display text-[clamp(4rem,10vw,9rem)] font-medium tracking-tightest text-white-08 transition-transform duration-700 ease-expo group-hover:scale-110">
              {project.name}
            </span>
          </div>
          <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_30%_20%,rgba(255,255,255,0.06),transparent_60%)]" />
          <div className="absolute bottom-6 left-6 font-mono text-xs text-white-40">
            {project.index} / Featured
          </div>
        </div>
      </motion.div>

      <div className="[direction:ltr]">
        <h3 className="mb-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-none tracking-tightest">
          {project.name}
        </h3>
        <div className="mb-8 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white-15 px-4 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-white-70"
            >
              {t}
            </span>
          ))}
        </div>
        <p className="max-w-md text-base leading-relaxed text-white-70">{project.copy}</p>
        <a
          href="#contact"
          data-cursor="Open"
          className="group mt-10 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em]"
        >
          See project
          <span className="transition-transform duration-500 ease-expo group-hover:translate-x-2">
            →
          </span>
        </a>
      </div>
    </div>
  )
}

export function Portfolio() {
  return (
    <Section id="portfolio">
      <div className="mb-20 flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <Eyebrow index="04">Selected work</Eyebrow>
          <RevealText as="h2" className="max-w-xl text-h2" split="words">
            Our work speaks for itself.
          </RevealText>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-white-40">
          Full-stack products — designed, engineered, and shipped end to end.
        </p>
      </div>

      <div className="space-y-32 md:space-y-48">
        {portfolio.map((p, i) => (
          <Project key={p.name} project={p} flip={i % 2 === 1} />
        ))}
      </div>
    </Section>
  )
}
