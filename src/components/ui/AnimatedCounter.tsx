import { useRef, useEffect, useState } from 'react'
import { gsap, registerGsap } from '../../lib/gsap'
import { prefersReducedMotion } from '../../lib/utils'

export function AnimatedCounter({
  value,
  suffix = '',
  duration = 2,
}: {
  value: number
  suffix?: string
  duration?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    registerGsap()
    const el = ref.current
    if (!el) return

    if (prefersReducedMotion()) {
      setDisplay(value)
      return
    }

    const obj = { n: 0 }
    const tween = gsap.to(obj, {
      n: value,
      duration,
      ease: 'power3.out',
      onUpdate: () => setDisplay(Math.round(obj.n)),
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    })
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [value, duration])

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  )
}
