import { useState } from 'react'
import { motion } from 'framer-motion'
import { services } from '../../data/content'
import { Section, Eyebrow } from '../ui/Section'
import { Deferred3D } from '../three/Deferred3D'
import { RevealText } from '../ui/RevealText'

export function Services() {
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <Section id="services" className="overflow-hidden">
      <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
        {/* left: interactive list */}
        <div>
          <Eyebrow index="02">What we do</Eyebrow>
          <RevealText
            as="h2"
            className="mb-14 max-w-md text-h2"
            split="words"
          >
            Capabilities that connect into one system.
          </RevealText>

          <ul className="border-t border-white-08">
            {services.map((s, i) => (
              <li
                key={s.id}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="group border-b border-white-08"
              >
                <a
                  href="#contact"
                  data-cursor="View"
                  className="flex items-baseline justify-between gap-6 py-6 transition-all duration-500 ease-expo hover:pl-4"
                >
                  <span className="flex items-baseline gap-5">
                    <span className="font-mono text-xs text-white-40">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`text-2xl font-medium transition-colors duration-300 md:text-3xl ${
                        hovered === i ? 'text-paper' : 'text-white-70'
                      }`}
                    >
                      {s.title}
                    </span>
                  </span>
                  <motion.span
                    animate={{ opacity: hovered === i ? 1 : 0, x: hovered === i ? 0 : -8 }}
                    className="hidden max-w-[16rem] text-right text-xs leading-snug text-white-40 md:block"
                  >
                    {s.copy}
                  </motion.span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* right: 3D service galaxy */}
        <div className="relative h-[420px] w-full lg:h-[560px]">
          <Deferred3D scene="galaxy" />
          <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[0.6rem] uppercase tracking-eyebrow text-white-40">
            Hover a node
          </div>
        </div>
      </div>
    </Section>
  )
}
