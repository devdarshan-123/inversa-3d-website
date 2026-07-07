import { useEffect, useRef, useState } from 'react'
import { gsap } from '../../lib/gsap'

/**
 * Morphing spatial cursor.
 *
 *  default      floating white/cyan orb + soft glow + trailing ring
 *  hover link   ring expands, orb shrinks, contextual label ("Open" / "Explore")
 *  interactive  reads [data-cursor] value for the verb; falls back per element type
 *
 * Everything is GPU transform + gsap.quickTo (never touches layout), so it stays
 * smooth under the 3D load. Hidden entirely on touch / coarse pointers.
 */
export function CustomCursor() {
  const orb = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const labelEl = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    setEnabled(true)

    // orb tracks tight; ring + label trail for depth/parallax
    const q = (el: HTMLElement | null, prop: string, dur: number) =>
      gsap.quickTo(el, prop, { duration: dur, ease: 'power3.out' })
    const ox = q(orb.current, 'x', 0.12)
    const oy = q(orb.current, 'y', 0.12)
    const rx = q(ring.current, 'x', 0.42)
    const ry = q(ring.current, 'y', 0.42)
    gsap.set(labelEl.current, { xPercent: -50, yPercent: -50 })
    const lx = q(labelEl.current, 'x', 0.42)
    const ly = q(labelEl.current, 'y', 0.42)

    let hovering = false

    const onMove = (e: MouseEvent) => {
      ox(e.clientX)
      oy(e.clientY)
      rx(e.clientX)
      ry(e.clientY)
      lx(e.clientX)
      ly(e.clientY)
    }

    const enter = (verb: string) => {
      if (hovering) return
      hovering = true
      setLabel(verb)
      gsap.to(ring.current, { scale: verb ? 2.9 : 2.2, borderColor: 'rgba(255,255,255,0.9)', duration: 0.45, ease: 'power3.out' })
      gsap.to(orb.current, { scale: 0.2, opacity: 0.5, duration: 0.4, ease: 'power3.out' })
      gsap.to(labelEl.current, { opacity: 1, duration: 0.3, delay: 0.05 })
    }
    const leave = () => {
      if (!hovering) return
      hovering = false
      setLabel('')
      gsap.to(ring.current, { scale: 1, borderColor: 'rgba(234,240,255,0.5)', duration: 0.45, ease: 'power3.out' })
      gsap.to(orb.current, { scale: 1, opacity: 1, duration: 0.4, ease: 'power3.out' })
      gsap.to(labelEl.current, { opacity: 0, duration: 0.2 })
    }

    // resolve the verb for whatever the pointer is over
    const verbFor = (el: HTMLElement): string | null => {
      const tagged = el.closest('[data-cursor]') as HTMLElement | null
      if (tagged) return tagged.dataset.cursor || ''
      const act = el.closest('a, button')
      if (act) return 'Open'
      return null
    }

    const onOver = (e: MouseEvent) => {
      const verb = verbFor(e.target as HTMLElement)
      if (verb !== null) enter(verb)
    }
    const onOut = (e: MouseEvent) => {
      // only leave when moving to something that isn't itself interactive
      const to = (e.relatedTarget as HTMLElement | null)
      if (!to || verbFor(to) === null) leave()
    }
    // press feedback — orb pulses
    const onDown = () => gsap.to(ring.current, { scale: hovering ? 2.4 : 0.8, duration: 0.18, ease: 'power2.out' })
    const onUp = () => gsap.to(ring.current, { scale: hovering ? 2.9 : 1, duration: 0.3, ease: 'power3.out' })

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
    }
  }, [])

  if (!enabled) return null

  return (
    <div aria-hidden>
      <div ref={ring} className="cursor-ring" style={{ width: 34, height: 34, marginLeft: -17, marginTop: -17 }} />
      <div ref={orb} className="cursor-orb" style={{ width: 10, height: 10, marginLeft: -5, marginTop: -5 }} />
      <div
        ref={labelEl}
        className="cursor-label text-[0.55rem] uppercase text-ice"
        style={{ opacity: 0 }}
      >
        {label}
      </div>
    </div>
  )
}
