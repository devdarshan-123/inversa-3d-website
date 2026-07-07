import { type ReactNode } from 'react'
import { cx } from '../../lib/utils'

/** Consistent section shell: id anchor, vertical rhythm, container. */
export function Section({
  id,
  children,
  className,
  full = false,
}: {
  id?: string
  children: ReactNode
  className?: string
  full?: boolean
}) {
  return (
    <section
      id={id}
      className={cx('relative py-24 md:py-36 lg:py-44', className)}
    >
      {full ? children : <div className="container-x">{children}</div>}
    </section>
  )
}

/** Small mono eyebrow with an index marker. */
export function Eyebrow({ index, children }: { index?: string; children: ReactNode }) {
  return (
    <div className="mb-8 flex items-center gap-4">
      {index && <span className="font-mono text-[0.7rem] text-white-40">{index}</span>}
      <span className="h-px w-8 bg-white-15" />
      <span className="eyebrow">{children}</span>
    </div>
  )
}
