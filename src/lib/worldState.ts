// Shared mutable state that couples DOM scroll + pointer to the persistent
// 3D world. Read every frame inside the R3F render loop (cheap, no React
// re-renders). One source of truth so the background reacts to the page.

export const worldState = {
  progress: 0, // 0..1 total page scroll
  targetAct: 0, // integer section index the viewer is currently in
  smoothAct: 0, // eased toward targetAct inside the render loop
  mx: 0, // pointer x, normalized -1..1
  my: 0, // pointer y, normalized -1..1
  vel: 0, // smoothed scroll velocity px/s (readability engine → 3D)
}

// Section ids in scroll order → act index. Drives which "world" is active.
export const SECTION_IDS = [
  'top', // 0 hero
  'about', // 1 architecture
  'services', // 2 node network
  'industries', // 3 orbital system
  'portfolio', // 4 (recede — content leads)
  'why', // 5 command grid
  'process', // 6 grid path
  'testimonials', // 7 grid depth
  'contact', // 8 terminal floor
] as const

let mouseBound = false
export function bindMouse() {
  if (mouseBound || typeof window === 'undefined') return
  mouseBound = true
  window.addEventListener(
    'pointermove',
    (e) => {
      worldState.mx = (e.clientX / window.innerWidth) * 2 - 1
      worldState.my = -((e.clientY / window.innerHeight) * 2 - 1)
    },
    { passive: true },
  )
}

/** Observe the section elements and keep worldState.targetAct in sync. */
export function bindActObserver(): () => void {
  if (typeof window === 'undefined') return () => {}
  const ratios = new Map<number, number>()

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const idx = Number((e.target as HTMLElement).dataset.actIndex)
        ratios.set(idx, e.isIntersecting ? e.intersectionRatio : 0)
      }
      let best = worldState.targetAct
      let bestR = -1
      ratios.forEach((r, i) => {
        if (r > bestR) {
          bestR = r
          best = i
        }
      })
      worldState.targetAct = best
    },
    { threshold: [0.1, 0.3, 0.5, 0.7, 0.9], rootMargin: '-8% 0px -8% 0px' },
  )

  SECTION_IDS.forEach((id, i) => {
    const el = document.getElementById(id)
    if (el) {
      el.dataset.actIndex = String(i)
      io.observe(el)
    }
  })

  return () => io.disconnect()
}
