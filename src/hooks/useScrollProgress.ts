import { useEffect, type RefObject } from 'react'

/**
 * Writes an element's progress through the viewport (0 to 1) to the CSS
 * variable --p on that element. CSS falls back to 1, so content is complete
 * without JavaScript and when reduced motion is requested.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const update = () => {
      frame = 0
      const { top, height } = el.getBoundingClientRect()
      const start = innerHeight * 0.9
      const end = innerHeight * 0.75 - height
      const p = Math.min(1, Math.max(0, (start - top) / (start - end)))
      el.style.setProperty('--p', p.toFixed(4))
    }
    const request = () => {
      frame ||= requestAnimationFrame(update)
    }
    update()
    addEventListener('scroll', request, { passive: true })
    addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', request)
      removeEventListener('resize', request)
    }
  }, [ref])
}
