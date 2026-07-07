import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { portfolio } from '../../data/content'
import { Section, Eyebrow } from '../ui/Section'
import { RevealText } from '../ui/RevealText'

/* ------------------------------------------------------------------ *
 * Case-study device mockups. Monochrome chrome (Apple pattern) framing
 * REAL self-hosted assets: Agreegain's own logo + brand facts, and real
 * Goa travel photography. Assets live in /public/portfolio.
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

/* --- Agreegain: farming-investment platform (real logo + real facts) --- */
function AgreegainScreens() {
  const holdings = [
    { name: 'Mango Orchard · Ratnagiri', apy: '22.0%' },
    { name: 'Teak Plantation · Kolar', apy: '18.5%' },
    { name: 'Sugarcane · Belgaum', apy: '14.25%' },
  ]
  return (
    <div className="absolute inset-0 flex items-end gap-4 p-5">
      <div className="flex-1">
        <BrowserChrome url="agreegain.in/dashboard">
          <div className="flex h-full flex-col gap-3 p-4">
            <div className="flex items-center justify-between">
              <img src="/portfolio/agreegain-logo.png" alt="Agreegain" className="h-4 w-auto object-contain" draggable={false} />
              <div className="flex gap-2">
                {['Own', 'Manage', 'Earn'].map((t) => (
                  <span key={t} className="rounded-full border border-white-15 px-2 py-0.5 font-mono text-[0.5rem] text-white-40">{t}</span>
                ))}
              </div>
            </div>
            {/* portfolio value + growth chart */}
            <div className="relative flex-1 rounded-lg border border-white-08 bg-white-04 p-3">
              <div className="mb-1 flex items-end justify-between">
                <div>
                  <div className="font-mono text-[0.5rem] uppercase tracking-widest text-white-40">Portfolio value</div>
                  <div className="font-display text-lg leading-none text-paper">₹ 48,20,640</div>
                </div>
                <span className="rounded-full bg-paper px-2 py-0.5 font-mono text-[0.5rem] text-ink">+18.9% APY</span>
              </div>
              <svg viewBox="0 0 300 70" preserveAspectRatio="none" className="h-[52%] w-full">
                <polyline points="0,60 40,52 80,54 120,36 160,42 200,22 240,28 300,8" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="1.5" />
                <polyline points="0,66 40,62 80,63 120,54 160,58 200,50 240,52 300,44" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
              </svg>
            </div>
            {/* real holdings with real return band */}
            <div className="space-y-1.5">
              {holdings.map((h) => (
                <div key={h.name} className="flex items-center gap-2 rounded-md border border-white-08 bg-white-04 px-2 py-1.5">
                  <img src="/portfolio/agreegain-invest.png" alt="" className="h-3.5 w-3.5 object-contain opacity-80" draggable={false} />
                  <span className="flex-1 truncate font-mono text-[0.55rem] text-white-70">{h.name}</span>
                  <span className="font-mono text-[0.55rem] text-paper">{h.apy}</span>
                </div>
              ))}
            </div>
          </div>
        </BrowserChrome>
      </div>
      <Phone>
        <div className="flex h-full flex-col gap-2 p-2.5 pt-5">
          <img src="/portfolio/agreegain-logo.png" alt="Agreegain" className="h-3 w-auto self-start object-contain" draggable={false} />
          <div className="rounded-md border border-white-08 bg-white-04 p-2">
            <div className="font-mono text-[0.5rem] uppercase tracking-widest text-white-40">Total earnings</div>
            <div className="font-display text-sm text-paper">₹ 3,64,120</div>
            <svg viewBox="0 0 120 34" className="mt-1 h-7 w-full"><polyline points="0,28 20,20 40,24 60,10 80,16 100,5 120,8" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="1.5" /></svg>
          </div>
          {holdings.map((h) => (
            <div key={h.name} className="flex items-center gap-2 rounded-md bg-white-04 p-1.5">
              <img src="/portfolio/agreegain-money.png" alt="" className="h-4 w-4 object-contain opacity-80" draggable={false} />
              <div className="flex-1 space-y-1"><Line w="w-full" h="h-1" /><Line w="w-2/3" h="h-1" /></div>
              <span className="font-mono text-[0.5rem] text-paper">{h.apy}</span>
            </div>
          ))}
          <div className="mt-auto flex items-center gap-2 rounded-md border border-white-08 bg-white-04 p-1.5">
            <img src="/portfolio/agreegain-inv1.jpeg" alt="Investor" className="h-6 w-6 rounded-full object-cover" draggable={false} />
            <div className="flex-1 space-y-1"><Line w="w-2/3" h="h-1" /><Line w="w-1/3" h="h-1" /></div>
          </div>
        </div>
      </Phone>
    </div>
  )
}

/* --- Goa247: travel booking platform (real Goa photography) --- */
function GoaScreens() {
  const stays = [
    { img: '/portfolio/goa2.jpg', name: 'Palolem Beach Villa', price: '₹ 6,400' },
    { img: '/portfolio/goa3.jpg', name: 'Anjuna Cliff Suite', price: '₹ 4,900' },
    { img: '/portfolio/goa4.jpg', name: 'Fort Aguada Retreat', price: '₹ 8,200' },
  ]
  return (
    <div className="absolute inset-0 flex items-end gap-4 p-5">
      <div className="flex-1">
        <BrowserChrome url="goa247.com">
          <div className="flex h-full flex-col gap-3 p-4">
            {/* hero — real Goa photograph */}
            <div className="relative h-1/2 overflow-hidden rounded-lg border border-white-08">
              <img src="/portfolio/goa1.jpg" alt="Goa coastline" className="h-full w-full object-cover" loading="lazy" draggable={false} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-3 left-3">
                <div className="font-display text-sm font-medium text-white">Goa, all in one place</div>
                <div className="font-mono text-[0.5rem] text-white/70">Stays · Experiences · Transfers</div>
              </div>
              <div className="absolute bottom-3 right-3 rounded-full bg-paper px-3 py-1 font-mono text-[0.5rem] text-ink">Book now</div>
            </div>
            {/* search bar */}
            <div className="flex items-center gap-2 rounded-full border border-white-15 bg-white-04 px-3 py-2 font-mono text-[0.5rem] text-white-40">
              <span>North Goa</span><span className="h-3 w-px bg-white-15" />
              <span>Fri — Sun</span><span className="h-3 w-px bg-white-15" />
              <span>2 guests</span>
              <span className="ml-auto h-4 w-4 rounded-full bg-paper" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {stays.map((s) => (
                <div key={s.name} className="overflow-hidden rounded-md border border-white-08 bg-white-04">
                  <img src={s.img} alt={s.name} className="h-9 w-full object-cover" loading="lazy" draggable={false} />
                  <div className="flex items-center justify-between p-1.5">
                    <span className="truncate font-mono text-[0.45rem] text-white-70">{s.name.split(' ')[0]}</span>
                    <span className="font-mono text-[0.45rem] text-paper">{s.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </BrowserChrome>
      </div>
      <Phone>
        <div className="flex h-full flex-col gap-2 p-2.5 pt-5">
          <div className="relative h-16 overflow-hidden rounded-md border border-white-08">
            <img src="/portfolio/goa4.jpg" alt="Goa" className="h-full w-full object-cover" loading="lazy" draggable={false} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <span className="absolute bottom-1.5 left-2 font-display text-[0.65rem] text-white">Explore Goa</span>
          </div>
          {stays.map((s) => (
            <div key={s.name} className="flex items-center gap-2 rounded-md bg-white-04 p-1.5">
              <img src={s.img} alt="" className="h-6 w-6 rounded object-cover" loading="lazy" draggable={false} />
              <div className="flex-1 space-y-1"><Line w="w-full" h="h-1" /><Line w="w-1/2" h="h-1" /></div>
              <span className="font-mono text-[0.5rem] text-paper">{s.price}</span>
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
