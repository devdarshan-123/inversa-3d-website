import { useEffect, useRef, useState } from 'react'
import { gsap } from '../../lib/gsap'

/**
 * Large soft circular cursor with interactive states.
 * Grows + labels on elements marked with [data-cursor].
 */
export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    setEnabled(true)

    const xDot = gsap.quickTo(dot.current, 'x', { duration: 0.15, ease: 'power3.out' })
    const yDot = gsap.quickTo(dot.current, 'y', { duration: 0.15, ease: 'power3.out' })
    const xRing = gsap.quickTo(ring.current, 'x', { duration: 0.5, ease: 'power3.out' })
    const yRing = gsap.quickTo(ring.current, 'y', { duration: 0.5, ease: 'power3.out' })

    const onMove = (e: MouseEvent) => {
      xDot(e.clientX)
      yDot(e.clientY)
      xRing(e.clientX)
      yRing(e.clientY)
    }

    const grow = (text: string) => {
      setLabel(text)
      gsap.to(ring.current, { scale: text ? 2.6 : 2, duration: 0.4, ease: 'power3.out' })
    }
    const shrink = () => {
      setLabel('')
      gsap.to(ring.current, { scale: 1, duration: 0.4, ease: 'power3.out' })
    }

    const onOver = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest('[data-cursor]') as HTMLElement | null
      if (el) grow(el.dataset.cursor || '')
    }
    const onOut = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest('[data-cursor]')
      if (el) shrink()
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
    }
  }, [])

  if (!enabled) return null

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]">
      <div
        ref={ring}
        className="absolute -left-5 -top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white-40 mix-blend-difference"
      >
        {label && (
          <span className="font-mono text-[0.5rem] uppercase tracking-[0.15em] text-paper">
            {label}
          </span>
        )}
      </div>
      <div
        ref={dot}
        className="absolute -left-[3px] -top-[3px] h-1.5 w-1.5 rounded-full bg-paper mix-blend-difference"
      />
    </div>
  )
}
