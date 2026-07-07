import { useEffect, useRef } from 'react'
import { worldState } from '../../lib/worldState'

// Narrative name per act — the HUD reads like a heads-up viewfinder tracking
// which "sector" of the Inversa OS you're flying through.
const SECTORS = [
  'CORE',
  'DIGITAL CITY',
  'ECOSYSTEM',
  'INDUSTRY GALAXY',
  'PORTFOLIO',
  'TRUST CHAMBER',
  'PROCESS',
  'MEMORY',
  'COMMAND DECK',
] as const

const Tick = ({ className }: { className: string }) => (
  <span className={`hud-tick ${className}`} aria-hidden />
)

/**
 * Persistent spatial-OS viewfinder: corner ticks + live telemetry. Text is
 * written via rAF into refs (no per-frame React renders) so it stays cheap.
 */
export function Hud() {
  const sector = useRef<HTMLSpanElement>(null)
  const idx = useRef<HTMLSpanElement>(null)
  const scroll = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    let raf = 0
    let last = ''
    const tick = () => {
      const a = Math.round(worldState.smoothAct)
      const clamped = Math.min(Math.max(a, 0), SECTORS.length - 1)
      const doc = document.documentElement
      const pct = Math.round(
        (window.scrollY / Math.max(doc.scrollHeight - window.innerHeight, 1)) * 100,
      )
      const key = `${clamped}:${pct}`
      if (key !== last) {
        last = key
        if (sector.current) sector.current.textContent = SECTORS[clamped]
        if (idx.current) idx.current.textContent = String(clamped + 1).padStart(2, '0')
        if (scroll.current) scroll.current.textContent = `${pct}%`
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-[70] hidden md:block" aria-hidden>
      {/* viewfinder corner ticks */}
      <Tick className="left-5 top-5 border-b-0 border-r-0" />
      <Tick className="right-5 top-5 border-b-0 border-l-0" />
      <Tick className="bottom-5 left-5 border-r-0 border-t-0" />
      <Tick className="bottom-5 right-5 border-l-0 border-t-0" />

      {/* top telemetry bar */}
      <div className="absolute left-10 top-[1.15rem] font-mono text-[0.6rem] tracking-[0.28em] text-white-40">
        INVERSA<span className="text-white-70"> // </span>OS
      </div>
      <div className="absolute right-10 top-[1.15rem] flex items-center gap-2 font-mono text-[0.6rem] tracking-[0.28em] text-white-40">
        <span className="h-1.5 w-1.5 rounded-full bg-paper animate-blink glow-white" />
        SYSTEM NOMINAL
      </div>

      {/* bottom telemetry bar */}
      <div className="absolute bottom-[1.05rem] left-10 flex items-center gap-3 font-mono text-[0.6rem] tracking-[0.28em] text-white-40">
        <span className="text-paper" ref={idx}>
          01
        </span>
        <span className="h-px w-6 bg-white-15" />
        <span ref={sector} className="text-white-70">
          CORE
        </span>
      </div>
      <div className="absolute bottom-[1.05rem] right-10 font-mono text-[0.6rem] tracking-[0.28em] text-white-40">
        SCROLL <span ref={scroll} className="text-white-70">0%</span>
      </div>
    </div>
  )
}
