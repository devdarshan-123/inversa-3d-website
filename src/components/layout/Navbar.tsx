import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { nav } from '../../data/content'
import { scrollTo } from '../../lib/SmoothScroll'
import { MagneticButton } from '../ui/MagneticButton'
import { cx } from '../../lib/utils'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    scrollTo(href)
  }

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className={cx(
          'fixed inset-x-0 top-0 z-50 transition-colors duration-500',
          scrolled && 'glass border-b border-white-08',
        )}
      >
        <div className="container-x flex items-center justify-between py-5">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              go('#top')
            }}
            data-cursor="Top"
            className="font-display text-lg font-medium tracking-tightest"
          >
            INVERSA<span className="text-white-40">°</span>
          </a>

          <nav className="hidden items-center gap-9 lg:flex">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(n.href)
                }}
                className="group relative font-mono text-[0.7rem] uppercase tracking-[0.12em] text-white-70 transition-colors hover:text-paper"
              >
                {n.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-paper transition-all duration-500 ease-expo group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <MagneticButton href="#contact" variant="ghost">
              Business Enquiry
            </MagneticButton>
          </div>

          <button
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          >
            <span
              className={cx(
                'h-px w-6 bg-paper transition-transform duration-300',
                open && 'translate-y-[3.5px] rotate-45',
              )}
            />
            <span
              className={cx(
                'h-px w-6 bg-paper transition-transform duration-300',
                open && '-translate-y-[3.5px] -rotate-45',
              )}
            />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-ink lg:hidden"
          >
            {nav.map((n, i) => (
              <motion.a
                key={n.href}
                href={n.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(n.href)
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.06 }}
                className="font-display text-3xl"
              >
                {n.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
