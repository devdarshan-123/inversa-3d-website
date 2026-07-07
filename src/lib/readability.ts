// Readability engine driver.
//
// The 3D world must never fight the type. This runs one cheap rAF loop that
// measures scroll velocity and lifts a global dimming veil (--world-dim) as the
// page settles, then lowers it while the user scrolls fast so the world reveals
// itself in the gaps between reading. It also publishes the smoothed velocity to
// worldState so the 3D layer can react (extra fog / DOF during travel).

import { useEffect } from 'react'
import { worldState } from './worldState'

const DIM_READING = 0.72 // veil opacity when text is settled in view
const DIM_TRAVEL = 0.26 // veil opacity at full scroll speed
const VEL_FULL = 2600 // px/s that counts as "full speed"

export function useReadabilityEngine() {
  useEffect(() => {
    if (typeof window === 'undefined') return

    const root = document.documentElement
    let raf = 0
    let lastY = window.scrollY
    let lastT = performance.now()
    let smoothVel = 0
    let dim = DIM_READING

    const tick = (t: number) => {
      const y = window.scrollY
      const dt = Math.max(t - lastT, 1) / 1000
      const inst = Math.abs(y - lastY) / dt // px/s
      lastY = y
      lastT = t

      // asymmetric smoothing: snap up with speed, ease back down to reveal text
      const k = inst > smoothVel ? 0.35 : 0.08
      smoothVel += (inst - smoothVel) * k
      worldState.vel = smoothVel

      const speed = Math.min(smoothVel / VEL_FULL, 1)
      const target = DIM_READING - (DIM_READING - DIM_TRAVEL) * speed
      dim += (target - dim) * 0.12
      root.style.setProperty('--world-dim', dim.toFixed(3))

      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])
}
