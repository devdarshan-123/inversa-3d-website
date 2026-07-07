import { useRef, useEffect, type ElementType } from 'react'
import { gsap, registerGsap } from '../../lib/gsap'
import { prefersReducedMotion, cx } from '../../lib/utils'

type Props = {
  children: string
  as?: ElementType
  className?: string
  /** stagger unit: split into words (default) or characters */
  split?: 'words' | 'chars'
  delay?: number
}

/**
 * Scroll-triggered staggered reveal. Each unit rises from behind a mask.
 * Pure DOM splitting (no external SplitText dependency).
 */
export function RevealText({
  children,
  as,
  className,
  split = 'words',
  delay = 0,
}: Props) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Tag = (as || 'span') as any
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    registerGsap()
    const el = ref.current
    if (!el) return

    const units = Array.from(el.querySelectorAll<HTMLElement>('[data-unit]'))
    if (prefersReducedMotion()) {
      gsap.set(units, { yPercent: 0, opacity: 1 })
      return
    }

    gsap.set(units, { yPercent: 115, opacity: 0 })
    const tween = gsap.to(units, {
      yPercent: 0,
      opacity: 1,
      duration: 1,
      ease: 'expo.out',
      stagger: 0.055,
      delay,
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
      },
    })

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [children, delay])

  const tokens =
    split === 'chars' ? Array.from(children) : children.split(' ')

  return (
    <Tag ref={ref} className={cx('inline-block', className)}>
      {tokens.map((tok, i) => (
        <span key={i} className="reveal-line-mask inline-block align-bottom">
          <span data-unit className="inline-block will-change-transform">
            {tok === ' ' ? ' ' : tok}
          </span>
          {split === 'words' && i < tokens.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  )
}
