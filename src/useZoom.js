import { useEffect, useRef } from 'react'

// For a section that is pinned while it scrolls. Sets on it:
// --z: 1 when it arrives, 0 once it has been scrolled through.
// --cover: how much .lid must grow to fill the whole screen.
export function useZoom() {
  const ref = useRef(null)
  useEffect(() => {
    const section = ref.current
    const stage = section.firstElementChild
    const lid = section.querySelector('.lid')
    let asked = 0
    const draw = () => {
      asked = 0
      const r = section.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)))
      section.style.setProperty('--z', ((1 - p) ** 2 * (1 + 2 * p)).toFixed(4))
    }
    const ask = () => { asked ||= requestAnimationFrame(draw) }
    const measure = () => {
      let top = 0
      for (let el = lid; el && el !== stage; el = el.offsetParent) top += el.offsetTop
      const middle = top + lid.offsetHeight / 2
      const tall = (2 * Math.max(middle, stage.offsetHeight - middle)) / lid.offsetHeight
      section.style.setProperty('--cover', (Math.max(tall, stage.offsetWidth / lid.offsetWidth) * 1.02).toFixed(3))
      ask()
    }
    const size = new ResizeObserver(measure)
    size.observe(stage)
    addEventListener('scroll', ask, { passive: true })
    return () => {
      cancelAnimationFrame(asked)
      size.disconnect()
      removeEventListener('scroll', ask)
    }
  }, [])
  return ref
}
