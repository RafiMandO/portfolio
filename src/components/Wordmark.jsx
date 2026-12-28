import { useEffect, useRef } from 'react'

const [MIN, REST, MAX] = [62, 72, 125]

// Letters as wide as the page. They swell near the mouse, and the others make room,
// so the line always keeps its width. Without a mouse a slow wave runs through them.
export default function Wordmark({ children: text }) {
  const box = useRef(null)
  useEffect(() => {
    const el = box.current
    const letters = [...el.children].filter((s) => s.textContent.trim())
    const gaps = (el.children.length - letters.length) * 0.2
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    let narrow = []
    let wide = []
    let mouse = null
    let raf = 0
    let last = 0
    let now = letters.map(() => REST)

    const total = (w) => letters.reduce((sum, _, i) => sum + narrow[i] + ((w[i] - MIN) / (MAX - MIN)) * (wide[i] - narrow[i]), 0)
    const paint = () => letters.forEach((s, i) => { s.style.fontStretch = `${now[i].toFixed(1)}%` })
    const widths = (stretch) => {
      letters.forEach((s) => { s.style.fontStretch = `${stretch}%` })
      return letters.map((s) => s.getBoundingClientRect().width / 100)
    }
    function measure() {
      el.style.fontSize = '100px'
      narrow = widths(MIN)
      wide = widths(MAX)
      el.style.fontSize = `${(el.clientWidth / (total(letters.map(() => REST)) + gaps)) * 0.995}px`
      paint()
    }
    function frame(t) {
      raf = requestAnimationFrame(frame)
      if (t - last < 30) return
      last = t
      const r = el.getBoundingClientRect()
      const at = mouse ? (mouse - r.left) / r.width : 0.5 + 0.62 * Math.sin(t / 2600)
      const force = mouse ? 1 : 0.5
      const near = letters.map((_, i) => Math.exp(-((((i + 0.5) / letters.length - at) * 5.2) ** 2)) * force)
      // Pick the width of the calm letters that keeps the line as long as before.
      const goal = total(letters.map(() => REST))
      const swell = near.map((n) => MIN + (MAX - MIN) * n)
      const over = total(swell) - goal
      const slack = letters.reduce((sum, _, i) => sum + (1 - near[i]) * (wide[i] - narrow[i]), 0)
      const share = -over / slack
      now = now.map((w, i) => {
        const to = Math.max(MIN, swell[i] + share * (1 - near[i]) * (MAX - MIN))
        return w + (to - w) * 0.2
      })
      paint()
    }
    const move = (e) => {
      if (e.pointerType !== 'mouse') return
      const r = el.getBoundingClientRect()
      mouse = e.clientY > r.top - 60 && e.clientY < r.bottom + 60 ? e.clientX : null
    }
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      if (e.isIntersecting && !calm) raf = requestAnimationFrame(frame)
    })
    let size
    let gone = false
    document.fonts.load('900 100px "Archivo Variable"').catch(() => {}).then(() => {
      if (gone) return
      measure()
      let before = el.clientWidth
      size = new ResizeObserver(() => {
        if (el.clientWidth === before) return
        before = el.clientWidth
        measure()
      })
      size.observe(el)
      seen.observe(el)
    })
    addEventListener('pointermove', move, { passive: true })
    return () => {
      gone = true
      cancelAnimationFrame(raf)
      size?.disconnect()
      seen.disconnect()
      removeEventListener('pointermove', move)
    }
  }, [text])

  return (
    <span className="wordmark" ref={box} aria-hidden="true">
      {[...text].map((c, i) => <span key={i} style={{ '--i': i }}>{c === ' ' ? '\u00a0' : c}</span>)}
    </span>
  )
}
