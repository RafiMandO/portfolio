import { useEffect, useRef } from 'react'
import { me } from '../content.js'
import color from '../assets/me-color.webp'
import print from '../assets/me-print.webp'

// The photo is printed in dots. A round lens shows it in color: it follows the
// mouse, and wanders over the picture by itself when there is no mouse on it.
export default function Portrait() {
  const box = useRef(null)
  useEffect(() => {
    const el = box.current
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const now = { x: 0.76, y: 0.22, r: 0 }
    let mouse = null
    let raf = 0
    let last = performance.now()
    const move = (e) => {
      if (e.pointerType !== 'mouse') return
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width
      const y = (e.clientY - r.top) / r.height
      mouse = x > -0.05 && x < 1 && y > -0.05 && y < 1 ? [x, y] : null
    }
    const frame = (t) => {
      const ease = 1 - Math.exp(-Math.min(0.05, (t - last) / 1000) * (mouse ? 11 : 2.5))
      last = t
      const goal = mouse || [0.7 + Math.sin(t / 2100) * 0.14, 0.27 + Math.sin(t / 1500) * 0.11]
      now.x += (goal[0] - now.x) * ease
      now.y += (goal[1] - now.y) * ease
      now.r += ((mouse ? 0.25 : 0.2) - now.r) * ease
      const w = el.clientWidth
      el.style.setProperty('--lx', `${now.x * w}px`)
      el.style.setProperty('--ly', `${now.y * el.clientHeight}px`)
      el.style.setProperty('--lr', `${now.r * w}px`)
      raf = requestAnimationFrame(frame)
    }
    el.dataset.lens = ''
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      if (e.isIntersecting) raf = requestAnimationFrame(frame)
    })
    seen.observe(el)
    addEventListener('pointermove', move, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      seen.disconnect()
      removeEventListener('pointermove', move)
    }
  }, [])

  return (
    <div className="portrait" ref={box}>
      <img src={print} width="1056" height="1227" alt="" />
      <img className="color" src={color} width="1056" height="1227" alt={`${me.name} holding a game controller`} />
      <i />
    </div>
  )
}
