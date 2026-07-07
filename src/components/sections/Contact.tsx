import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { contact } from '../../data/content'
import { RevealText } from '../ui/RevealText'
import { MagneticButton } from '../ui/MagneticButton'
import { Eyebrow } from '../ui/Section'

const fields = [
  { name: 'name', label: 'Your name', type: 'text', placeholder: 'Ada Lovelace' },
  { name: 'email', label: 'Work email', type: 'email', placeholder: 'ada@company.com' },
  { name: 'project', label: 'What you are building', type: 'text', placeholder: 'A real-time trading platform…' },
] as const

export function Contact() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // No backend wired — acknowledge locally so the flow feels complete.
    setSent(true)
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white-08 py-24 md:py-36 lg:py-44"
    >
      {/* futuristic terminal grid — perspective floor, drifting slowly */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 top-1/3 [mask-image:linear-gradient(to_bottom,transparent,#000_60%)] [perspective:600px]"
      >
        <div
          className="absolute inset-0 origin-bottom [transform:rotateX(70deg)] opacity-[0.5]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.15) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.15) 1px,transparent 1px)',
            backgroundSize: '64px 64px',
            animation: 'grid-drift 12s linear infinite',
          }}
        />
      </div>

      <div className="container-x relative">
        <Eyebrow index="08">{contact.eyebrow}</Eyebrow>

        <h2 className="max-w-[14ch] font-display font-medium text-h2">
          <RevealText as="span" split="words">
            {contact.title}
          </RevealText>
        </h2>

        <p className="mt-8 max-w-md text-base leading-relaxed text-white-70">
          {contact.body}
        </p>

        <div className="mt-16 grid gap-16 lg:grid-cols-[1.2fr_0.8fr]">
          {/* form */}
          <form onSubmit={onSubmit} className="flex flex-col gap-10">
            {fields.map((f, i) => (
              <motion.label
                key={f.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group block"
              >
                <span className="mb-3 flex items-center gap-3 font-mono text-[0.65rem] uppercase tracking-eyebrow text-white-40">
                  <span className="text-white-70">{String(i + 1).padStart(2, '0')}</span>
                  {f.label}
                </span>
                <input
                  required
                  type={f.type}
                  name={f.name}
                  placeholder={f.placeholder}
                  disabled={sent}
                  className="w-full border-b border-white-15 bg-transparent pb-3 font-display text-xl text-paper outline-none transition-colors duration-500 placeholder:text-white-40 focus:border-paper disabled:opacity-40"
                />
              </motion.label>
            ))}

            <div className="mt-2 flex flex-wrap items-center gap-6">
              {sent ? (
                <p
                  role="status"
                  className="font-mono text-xs uppercase tracking-[0.14em] text-white-70"
                >
                  Received. We reply within one business day.
                </p>
              ) : (
                <MagneticButton variant="solid" className="cursor-none">
                  {contact.cta}
                </MagneticButton>
              )}
            </div>
          </form>

          {/* terminal-style meta */}
          <div className="flex flex-col justify-between gap-10 font-mono text-xs text-white-70">
            <div>
              <div className="mb-3 text-white-40">// direct line</div>
              <a
                href={`mailto:${contact.email}`}
                data-cursor="Mail"
                className="text-base tracking-tight text-paper transition-colors hover:text-white-70"
              >
                {contact.email}
              </a>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-paper" />
                <span className="text-white-40">status</span>
                <span>open for new engagements</span>
              </div>
              <div>
                <span className="text-white-40">latency</span> onboard in days, not months
              </div>
              <div>
                <span className="text-white-40">timezone</span> overlap on your schedule
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
