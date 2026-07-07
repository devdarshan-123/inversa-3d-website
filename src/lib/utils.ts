import { useEffect, useState } from 'react'

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Reactive breakpoint hook. Simplifies 3D scenes on small / touch devices. */
export function useIsMobile(query = '(max-width: 768px)'): boolean {
  const [is, setIs] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setIs(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return is
}

/** True when the device likely can't render heavy 3D comfortably. */
export function useLowPower(): boolean {
  const mobile = useIsMobile()
  const [reduced, setReduced] = useState(false)
  useEffect(() => setReduced(prefersReducedMotion()), [])
  return mobile || reduced
}

export const cx = (...classes: (string | false | null | undefined)[]) =>
  classes.filter(Boolean).join(' ')
