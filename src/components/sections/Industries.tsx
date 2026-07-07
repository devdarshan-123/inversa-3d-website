import { useRef, useEffect } from 'react'
import { gsap, registerGsap } from '../../lib/gsap'
import { prefersReducedMotion } from '../../lib/utils'
import { industries } from '../../data/content'
import { Eyebrow } from '../ui/Section'

export function Industries() {
  const section = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    registerGsap()
    if (prefersReducedMotion()) return
    if (window.matchMedia('(max-width: 768px)').matches) return

    const ctx = gsap.context(() => {
      const el = track.current!
      const distance = el.scrollWidth - window.innerWidth
      gsap.to(el, {
        x: -distance,
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: () => `+=${distance}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })
    }, section)
    return () => ctx.revert()
  }, [])

  return (
    <section id="industries" ref={section} className="relative overflow-hidden py-24 md:py-0 md:h-screen md:min-h-[700px]">
      <div className="container-x pt-8 md:absolute md:left-0 md:right-0 md:top-16 md:z-10">
        <Eyebrow index="03">Industries we shape</Eyebrow>
      </div>

      <div className="flex h-full items-center">
        <div
          ref={track}
          className="flex flex-col gap-6 px-6 md:flex-row md:gap-0 md:px-0 md:pl-[16vw]"
        >
          {industries.map((name, i) => (
            <div
              key={name}
              className="group relative flex shrink-0 items-center md:h-[60vh] md:w-[38vw] md:border-r md:border-white-08"
            >
              <div className="flex items-baseline gap-6 md:px-14">
                <span className="font-mono text-sm text-white-40">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-[clamp(2.5rem,7vw,6rem)] font-medium leading-none tracking-tightest text-white-70 transition-colors duration-500 group-hover:text-paper">
                  {name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
