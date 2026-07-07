import { Suspense, lazy, useEffect, useRef, useState, type ComponentType } from 'react'

const scenes = {
  hero: lazy(() => import('./HeroScene')),
  galaxy: lazy(() => import('./ServiceGalaxy')),
} satisfies Record<string, ComponentType>

/**
 * Mounts a heavy 3D scene only once it scrolls near the viewport,
 * then keeps it alive. Keeps initial load light and hits perf targets.
 */
export function Deferred3D({ scene }: { scene: keyof typeof scenes }) {
  const ref = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)
  const Scene = scenes[scene]

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true)
          io.disconnect()
        }
      },
      { rootMargin: '300px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className="absolute inset-0">
      {show && (
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      )}
    </div>
  )
}
