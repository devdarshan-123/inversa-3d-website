import { type ReactNode } from 'react'
import { useMagnetic } from '../../lib/useMagnetic'
import { cx } from '../../lib/utils'

type Props = {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'solid' | 'ghost'
  className?: string
}

/**
 * Magnetic, glowing CTA. `solid` = white fill, `ghost` = hairline outline.
 * Inner label counter-moves slightly for depth.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'solid',
  className,
}: Props) {
  const ref = useMagnetic<HTMLAnchorElement>(0.4)
  const labelRef = useMagnetic<HTMLSpanElement>(0.15)

  const base =
    'group relative inline-flex items-center justify-center overflow-hidden rounded-full px-8 py-4 font-mono text-[0.72rem] uppercase tracking-[0.14em] transition-colors duration-500 ease-expo will-change-transform'
  const styles =
    variant === 'solid'
      ? 'bg-paper text-ink'
      : 'border border-white-15 text-paper hover:border-white-40'

  const content = (
    <>
      {/* glow sweep */}
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white-15 to-transparent transition-transform duration-700 ease-expo group-hover:translate-x-full" />
      <span ref={labelRef} className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </>
  )

  return (
    <a
      ref={ref}
      href={href}
      onClick={onClick}
      data-cursor={variant === 'solid' ? 'Go' : 'Explore'}
      className={cx(base, styles, className)}
    >
      {content}
    </a>
  )
}
