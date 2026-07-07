import { motion } from 'framer-motion'
import { stats } from '../../data/content'
import { AnimatedCounter } from '../ui/AnimatedCounter'

export function Trust() {
  return (
    <section className="relative border-y border-white-08 py-20 md:py-28">
      <div className="container-x grid gap-12 md:grid-cols-3">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center md:items-start md:text-left"
          >
            <div className="font-display text-[clamp(3.5rem,7vw,6rem)] font-medium leading-none tracking-tightest">
              <AnimatedCounter value={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-white-40">
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
