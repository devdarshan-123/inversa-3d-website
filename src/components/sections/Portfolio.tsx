import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { portfolio } from '../../data/content'
import { Section, Eyebrow } from '../ui/Section'
import { RevealText } from '../ui/RevealText'

/* ------------------------------------------------------------------ *
 * Generated, monochrome device mockups. No external image assets —
 * every visual is drawn with CSS + inline SVG so nothing renders blank.
 * ------------------------------------------------------------------ */

function BrowserChrome({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-white-15 bg-black/70 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl">
      <div className="flex items-center gap-2 border-b border-white-08 px-4 py-3">
        <span className="h-2 w-2 rounded-full bg-white-15" />
        <span className="h-2 w-2 rounded-full bg-white-15" />
        <span className="h-2 w-2 rounded-full bg-white-15" />
        <div className="ml-3 flex-1 rounded-full bg-white-04 px-3 py-1 font-mono text-[0.55rem] text-white-40">
          {url}
        </div>
      </div>
      <div className="relative aspect-[16/10] w-full">{children}</div>
    </div>
  )
}

function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-[34%] overflow-hidden rounded-[1.4rem] border border-white-15 bg-black/85 p-1.5 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.95)] backdrop-blur-xl">
      <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[1rem] bg-white-04">
        <div className="absolute left-1/2 top-1.5 h-1 w-10 -translate-x-1/2 rounded-full bg-white-15" />
        {children}
      </div>
    </div>
  )
}

const Line = ({ w = 'w-full', h = 'h-2' }: { w?: string; h?: string }) => (
  <div className={`${w} ${h} rounded-full bg-white-08`} />
)

/* --- Agreegain: commodity/agri trading analytics --- */
function AgreegainScreens() {
  return (
    <div className="absolute inset-0 flex items-end gap-4 p-5">
      <div className="flex-1">
        <BrowserChrome url="agreegain.io/dashboard">
          <div className="flex h-full flex-col gap-3 p-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1.5">
                <Line w="w-24" h="h-2.5" />
                <Line w="w-16" h="h-1.5" />
              </div>
              <div className="flex gap-2">
                {['Yield', 'Trade', 'Supply'].map((t) => (
                  <span key={t} className="rounded-full border border-white-15 px-2 py-0.5 font-mono text-[0.5rem] text-white-40">{t}</span>
                ))}
              </div>
            </div>
            {/* line chart */}
            <div className="relative flex-1 rounded-lg border border-white-08 bg-white-04 p-3">
              <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="h-full w-full">
                <polyline points="0,80 40,60 80,68 120,40 160,52 200,24 240,36 300,10" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="1.5" />
                <polyline points="0,90 40,84 80,86 120,72 160,78 200,66 240,70 300,58" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
              </svg>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {['+24.6%', '1.2M t', '98.4%'].map((v) => (
                <div key={v} className="rounded-md border border-white-08 bg-white-04 p-2">
                  <div className="font-display text-xs text-paper">{v}</div>
                  <Line w="w-8" h="h-1" />
                </div>
              ))}
            </div>
          </div>
        </BrowserChrome>
      </div>
      <Phone>
        <div className="flex h-full flex-col gap-2 p-2.5 pt-5">
          <Line w="w-14" h="h-2" />
          <div className="rounded-md border border-white-08 bg-white-04 p-2">
            <div className="mb-1 font-display text-[0.6rem] text-paper">Live price</div>
            <svg viewBox="0 0 120 40" className="h-8 w-full"><polyline points="0,30 20,22 40,26 60,12 80,18 100,6 120,10" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="1.5" /></svg>
          </div>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-2 rounded-md bg-white-04 p-1.5">
              <span className="h-4 w-4 rounded bg-white-08" />
              <div className="flex-1 space-y-1"><Line w="w-full" h="h-1" /><Line w="w-2/3" h="h-1" /></div>
            </div>
          ))}
        </div>
      </Phone>
    </div>
  )
}

/* --- Goa247: travel booking platform --- */
function GoaScreens() {
  return (
    <div className="absolute inset-0 flex items-end gap-4 p-5">
      <div className="flex-1">
        <BrowserChrome url="goa247.com/book">
          <div className="flex h-full flex-col gap-3 p-4">
            {/* hero band */}
            <div className="relative h-1/2 overflow-hidden rounded-lg border border-white-08 bg-[radial-gradient(120%_120%_at_20%_0%,rgba(255,255,255,0.14),transparent_60%)]">
              <div className="absolute bottom-3 left-3 space-y-1.5">
                <Line w="w-28" h="h-3" />
                <Line w="w-20" h="h-1.5" />
              </div>
              <div className="absolute bottom-3 right-3 rounded-full bg-paper px-3 py-1 font-mono text-[0.5rem] text-ink">Book now</div>
            </div>
            {/* search bar */}
            <div className="flex items-center gap-2 rounded-full border border-white-15 bg-white-04 px-3 py-2">
              <Line w="w-16" h="h-1.5" /><span className="h-3 w-px bg-white-15" />
              <Line w="w-12" h="h-1.5" /><span className="h-3 w-px bg-white-15" />
              <Line w="w-10" h="h-1.5" />
              <span className="ml-auto h-4 w-4 rounded-full bg-paper" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="overflow-hidden rounded-md border border-white-08 bg-white-04">
                  <div className="h-8 bg-[linear-gradient(120deg,rgba(255,255,255,0.12),transparent)]" />
                  <div className="space-y-1 p-1.5"><Line w="w-full" h="h-1" /><Line w="w-1/2" h="h-1" /></div>
                </div>
              ))}
            </div>
          </div>
        </BrowserChrome>
      </div>
      <Phone>
        <div className="flex h-full flex-col gap-2 p-2.5 pt-5">
          <div className="h-16 rounded-md bg-[radial-gradient(120%_120%_at_30%_0%,rgba(255,255,255,0.16),transparent_60%)] border border-white-08" />
          <Line w="w-20" h="h-2" />
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-2 rounded-md bg-white-04 p-1.5">
              <span className="h-6 w-6 rounded bg-white-08" />
              <div className="flex-1 space-y-1"><Line w="w-full" h="h-1" /><Line w="w-1/2" h="h-1" /></div>
              <span className="font-mono text-[0.5rem] text-white-40">₹</span>
            </div>
          ))}
          <div className="mt-auto rounded-full bg-paper py-1.5 text-center font-mono text-[0.5rem] text-ink">Confirm booking</div>
        </div>
      </Phone>
    </div>
  )
}

function Project({ project, flip }: { project: (typeof portfolio)[number]; flip: boolean }) {
  const panelRef = useRef<HTMLDivElement>(null)
  const mvX = useMotionValue(0)
  const mvY = useMotionValue(0)
  const rotateX = useSpring(useTransform(mvY, [-0.5, 0.5], [7, -7]), { stiffness: 140, damping: 18 })
  const rotateY = useSpring(useTransform(mvX, [-0.5, 0.5], [-9, 9]), { stiffness: 140, damping: 18 })

  const onMove = (e: React.MouseEvent) => {
    const r = panelRef.current?.getBoundingClientRect()
    if (!r) return
    mvX.set((e.clientX - r.left) / r.width - 0.5)
    mvY.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    mvX.set(0)
    mvY.set(0)
  }

  return (
    <div className={`grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] ${flip ? 'lg:[direction:rtl]' : ''}`}>
      {/* floating tilting glass panel */}
      <motion.div
        className="[direction:ltr] [perspective:1400px]"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 7, ease: 'easeInOut', repeat: Infinity }}>
          <motion.div
            ref={panelRef}
            data-cursor="Case study"
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            className="relative aspect-[16/11] overflow-hidden rounded-3xl border border-white-15 bg-white-04 shadow-[0_50px_120px_-30px_rgba(0,0,0,0.9)] backdrop-blur-2xl"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_30%_10%,rgba(255,255,255,0.08),transparent_55%)]" />
            {project.name === 'Agreegain' ? <AgreegainScreens /> : <GoaScreens />}
            <div className="pointer-events-none absolute left-6 top-6 font-mono text-[0.6rem] uppercase tracking-eyebrow text-white-40">
              {project.index} / Featured
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* case study copy */}
      <div className="[direction:ltr]">
        <h3 className="mb-5 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-none tracking-tightest">
          {project.name}
        </h3>
        <div className="mb-8 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span key={t} className="rounded-full border border-white-15 px-4 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-white-70">
              {t}
            </span>
          ))}
        </div>
        <p className="max-w-md text-base leading-relaxed text-white-70">{project.copy}</p>
        <a href="#contact" data-cursor="Open" className="group mt-10 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em]">
          See case study
          <span className="transition-transform duration-500 ease-expo group-hover:translate-x-2">→</span>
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
