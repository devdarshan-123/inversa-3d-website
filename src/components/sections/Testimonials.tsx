import { useRef, useEffect } from 'react'
import { gsap, registerGsap } from '../../lib/gsap'
import { prefersReducedMotion } from '../../lib/utils'
import { testimonials } from '../../data/content'
import { Eyebrow } from '../ui/Section'

/**
 * Cinematic horizontal slider. Native sticky pins the viewport while the
 * section's extra height is mapped onto a horizontal translate of the track,
 * so vertical scroll reads as a horizontal journey through the quotes.
 * Falls back to a stacked layout when motion is reduced.
 */
export function Testimonials() {
  const trigger = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    registerGsap()
    if (prefersReducedMotion()) return
    const section = trigger.current
    const el = track.current
    if (!section || !el) return

    const ctx = gsap.context(() => {
      const distance = () => el.scrollWidth - window.innerWidth
      gsap.to(el, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => '+=' + distance(),
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })
    }, section)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="testimonials"
      ref={trigger}
      className="relative border-t border-white-08 md:h-[320vh]"
    >
      <div className="md:sticky md:top-0 md:flex md:h-screen md:flex-col md:justify-center md:overflow-hidden">
        <div className="container-x pt-24 md:pt-0">
          <Eyebrow index="07">In their words</Eyebrow>
        </div>

        <div
          ref={track}
          className="flex flex-col gap-16 px-6 pb-24 md:flex-row md:gap-0 md:px-0 md:pb-0"
        >
          {testimonials.map((t, i) => (
            <figure
              key={i}
              className="group flex shrink-0 flex-col justify-center md:h-full md:w-screen md:px-[8vw] lg:px-[12vw]"
            >
              <div className="mb-8 flex items-baseline gap-5">
                <span className="font-mono text-xs text-white-40">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="h-px w-12 bg-white-15" />
                <span className="font-mono text-[0.65rem] uppercase tracking-eyebrow text-white-40">
                  {t.company}
                </span>
              </div>

              <blockquote className="max-w-[20ch] font-display text-[clamp(1.9rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-tightest md:max-w-[16ch]">
                <span className="text-white-40">“</span>
                {t.quote}
                <span className="text-white-40">”</span>
              </blockquote>

              <figcaption className="mt-10 font-mono text-xs uppercase tracking-[0.14em] text-white-70">
                {t.author}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
