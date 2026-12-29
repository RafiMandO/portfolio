import { useEffect, useRef } from 'react'

// A word that stays under the menu while its section scrolls by. Its letters
// travel one after another from the left edge to the right edge.
export default function SpreadWord({ children: word }) {
  const box = useRef(null)
  useEffect(() => {
    const bar = box.current
    const letters = [...bar.children]
    const section = bar.closest('section')
    let asked = 0
    let widths = []
    let free = 0
    const draw = () => {
      asked = 0
      const r = section.getBoundingClientRect()
      bar.parentElement.dataset.stuck = r.top < 0
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)))
      letters.forEach((el, i) => {
        const wait = (letters.length - 1 - i) / (letters.length - 1)
        const t = Math.min(1, Math.max(0, p * 1.9 - wait * 0.9))
        el.style.transform = `translateX(${(t * t * (3 - 2 * t) * free).toFixed(1)}px)`
      })
    }
    const ask = () => { asked ||= requestAnimationFrame(draw) }
    const measure = () => {
      widths = letters.map((el) => el.offsetWidth)
      free = bar.clientWidth - widths.reduce((a, b) => a + b, 0)
      ask()
    }
    const size = new ResizeObserver(measure)
    size.observe(bar)
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) addEventListener('scroll', ask, { passive: true })
    return () => {
      cancelAnimationFrame(asked)
      size.disconnect()
      removeEventListener('scroll', ask)
    }
  }, [])
  return <div className="spread" aria-hidden="true"><div ref={box}>{[...word].map((c, i) => <span key={i}>{c}</span>)}</div></div>
}
