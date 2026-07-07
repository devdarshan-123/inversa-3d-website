import { Suspense, lazy, useEffect, useState } from 'react'
import { bindMouse, bindActObserver } from '../../lib/worldState'
import { prefersReducedMotion } from '../../lib/utils'
import { useReadabilityEngine } from '../../lib/readability'

const WorldCanvas = lazy(() => import('./WorldCanvas'))

/**
 * The single persistent 3D backdrop. Fixed behind all content; every section
 * scrolls over it while it morphs between worlds. Pointer-events off so the
 * DOM stays fully interactive.
 */
export function WorldMount() {
  const [ready, setReady] = useState(false)
  useReadabilityEngine()

  useEffect(() => {
    bindMouse()
    // wait a frame so section ids exist before observing
    const raf = requestAnimationFrame(() => setReady(true))
    const off = bindActObserver()
    return () => {
      cancelAnimationFrame(raf)
      off()
    }
  }, [])

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
        {/* base fill — guarantees the void even before the canvas paints */}
        <div className="absolute inset-0 bg-void" />
        {ready && !prefersReducedMotion() && (
          <Suspense fallback={null}>
            <WorldCanvas />
          </Suspense>
        )}
      </div>
      {/* adaptive readability veil — opacity driven by scroll velocity so the
          world reveals on travel and dims to let type win when settled */}
      <div className="world-veil" aria-hidden />
    </>
  )
}
