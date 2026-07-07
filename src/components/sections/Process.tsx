import { motion } from 'framer-motion'
import { process } from '../../data/content'
import { Section, Eyebrow } from '../ui/Section'

export function Process() {
  return (
    <Section id="process" className="overflow-hidden border-t border-white-08">
      {/* kinetic background marquee */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-0 -translate-y-1/2 select-none overflow-hidden opacity-[0.04]">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
          className="flex whitespace-nowrap font-display text-[14vw] font-medium leading-none tracking-tightest"
        >
          {[...process, ...process].map((p, i) => (
            <span key={i} className="mx-8">
              {p.step}
            </span>
          ))}
        </motion.div>
      </div>

      <div className="relative">
        <Eyebrow index="06">How we work</Eyebrow>

        <div className="grid gap-px overflow-hidden rounded-2xl bg-white-08 md:grid-cols-5">
          {process.map((p, i) => (
            <motion.div
              key={p.step}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex min-h-[240px] flex-col justify-between bg-ink p-8 transition-colors duration-500 hover:bg-white-04"
            >
              <div className="font-mono text-xs text-white-40">0{i + 1}</div>
              <div>
                <h3 className="mb-3 text-xl font-medium">{p.step}</h3>
                <p className="text-xs leading-relaxed text-white-70">{p.body}</p>
              </div>
              {i < process.length - 1 && (
                <span className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 font-mono text-white-40 md:block">
                  →
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}
