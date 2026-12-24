import { useEffect, useRef } from 'react'

// Sets --p on the element: 0 when its top enters at `start` of the screen height,
// 1 when its bottom reaches `end`. CSS does the rest.
export function useProgress(start = 1, end = 1) {
  const ref = useRef(null)
  useEffect(() => {
    let asked = 0
    const update = () => {
      asked = 0
      const r = ref.current.getBoundingClientRect()
      const from = innerHeight * start
      const p = (from - r.top) / Math.max(1, r.height + from - innerHeight * end)
      ref.current.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4))
    }
    const ask = () => { asked ||= requestAnimationFrame(update) }
    update()
    addEventListener('scroll', ask, { passive: true })
    addEventListener('resize', ask)
    return () => {
      cancelAnimationFrame(asked)
      removeEventListener('scroll', ask)
      removeEventListener('resize', ask)
    }
  }, [start, end])
  return ref
}
