import { Suspense, lazy, useEffect, useState } from 'react'
import { bindMouse, bindActObserver } from '../../lib/worldState'
import { prefersReducedMotion } from '../../lib/utils'

const WorldCanvas = lazy(() => import('./WorldCanvas'))

/**
 * The single persistent 3D backdrop. Fixed behind all content; every section
 * scrolls over it while it morphs between worlds. Pointer-events off so the
 * DOM stays fully interactive.
 */
export function WorldMount() {
  const [ready, setReady] = useState(false)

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
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
      {/* base fill — guarantees pure black even before the canvas paints */}
      <div className="absolute inset-0 bg-ink" />
      {ready && !prefersReducedMotion() && (
        <Suspense fallback={null}>
          <WorldCanvas />
        </Suspense>
      )}
      {/* readability veil so type stays crisp over the moving 3D */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(130%_100%_at_50%_50%,transparent_30%,rgba(0,0,0,0.55)_100%)]" />
    </div>
  )
}
