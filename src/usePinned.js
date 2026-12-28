import { useEffect, useRef } from 'react'

// For a section that stays pinned while it scrolls by.
// Sets --z on it: 1 when it arrives, 0 when it has been scrolled through.
export function usePinned() {
  const ref = useRef(null)
  useEffect(() => {
    let asked = 0
    const draw = () => {
      asked = 0
      const r = ref.current.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, (r.height - innerHeight) * 0.85)))
      ref.current.style.setProperty('--z', ((1 - p) ** 2 * (1 + 2 * p)).toFixed(4))
    }
    const ask = () => { asked ||= requestAnimationFrame(draw) }
    draw()
    addEventListener('scroll', ask, { passive: true })
    addEventListener('resize', ask)
    return () => {
      cancelAnimationFrame(asked)
      removeEventListener('scroll', ask)
      removeEventListener('resize', ask)
    }
  }, [])
  return ref
}
