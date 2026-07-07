import { motion } from 'framer-motion'
import { whyChooseUs } from '../../data/content'
import { Section, Eyebrow } from '../ui/Section'
import { RevealText } from '../ui/RevealText'

export function WhyChooseUs() {
  return (
    <Section id="why" className="border-t border-white-08">
      <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow index="05">Why Inversa</Eyebrow>
          <RevealText as="h2" className="max-w-sm text-h2" split="words">
            Built to feel like your own team.
          </RevealText>
          <p className="mt-8 max-w-sm text-sm leading-relaxed text-white-40">
            Every advantage below is standard, not premium — the baseline of working with us.
          </p>
        </div>

        {/* interactive vertical timeline */}
        <ol className="relative">
          <span className="absolute left-[7px] top-2 h-full w-px bg-white-08" />
          {whyChooseUs.map((item, i) => (
            <motion.li
              key={item.title}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative mb-14 pl-12 last:mb-0"
            >
              <span className="absolute left-0 top-1.5 h-4 w-4 rounded-full border border-white-40 bg-ink transition-all duration-500 group-hover:border-paper group-hover:bg-paper" />
              <div className="mb-2 font-mono text-xs text-white-40">
                {String(i + 1).padStart(2, '0')}
              </div>
              <h3 className="mb-2 text-2xl font-medium transition-colors group-hover:text-paper md:text-3xl">
                {item.title}
              </h3>
              <p className="max-w-md text-sm leading-relaxed text-white-70">{item.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
